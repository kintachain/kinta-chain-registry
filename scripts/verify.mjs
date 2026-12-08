#!/usr/bin/env node
// Checks the registry against the live networks. Read-only JSON-RPC calls, no keys.
// Usage: node scripts/verify.mjs [mainnet|testnet]
import { readFileSync } from 'node:fs'

const read = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'))
const wanted = process.argv[2]
const networks = [['mainnet', 71778], ['testnet', 71777]].filter(([key]) => !wanted || key === wanted)
if (networks.length === 0) {
  console.error('Use: node scripts/verify.mjs [mainnet|testnet]')
  process.exit(2)
}

async function rpc(url, method, params = []) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status} from ${url}`)
  const body = await response.json()
  if (body.error) throw new Error(body.error.message)
  return body.result
}

const call = (url, to, data) => rpc(url, 'eth_call', [{ to, data }, 'latest'])

function decodeString(hex) {
  const bytes = Buffer.from(hex.slice(2), 'hex')
  const length = Number(BigInt(`0x${bytes.subarray(32, 64).toString('hex')}`))
  return bytes.subarray(64, 64 + length).toString('utf8')
}

const tokenList = read('tokens/kinta.tokenlist.json')
let failures = 0
const check = (ok, label) => {
  if (!ok) failures += 1
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`)
}

for (const [key, chainId] of networks) {
  const chain = read(`chains/eip155-${chainId}.json`)
  const deployment = read(`deployments/${chainId}.json`)
  console.log(`\n== ${chain.name} (${chainId})`)

  for (const url of chain.rpc) {
    try {
      check(Number(await rpc(url, 'eth_chainId')) === chainId, `${url} reports chain ID ${chainId}`)
    } catch (error) {
      check(false, `${url}: ${error.message}`)
    }
  }

  const url = chain.rpc[0]
  const contracts = Object.values(deployment.protocols).flatMap((group) => Object.entries(group))
  for (const [name, address] of [...contracts, ...Object.entries(deployment.tokens)]) {
    try {
      const code = await rpc(url, 'eth_getCode', [address, 'latest'])
      check(code.length > 2, `${name} has code at ${address}`)
    } catch (error) {
      check(false, `${name}: ${error.message}`)
    }
  }

  for (const token of tokenList.tokens.filter((item) => item.chainId === chainId)) {
    try {
      const symbol = decodeString(await call(url, token.address, '0x95d89b41'))
      const name = decodeString(await call(url, token.address, '0x06fdde03'))
      const decimals = Number(await call(url, token.address, '0x313ce567'))
      check(
        symbol === token.symbol && name === token.name && decimals === token.decimals,
        `${token.symbol} on ${key}: name "${name}", decimals ${decimals}`,
      )
    } catch (error) {
      check(false, `${token.symbol}: ${error.message}`)
    }
  }
}

console.log(failures === 0 ? '\nEverything matches.' : `\n${failures} check(s) failed.`)
process.exitCode = failures === 0 ? 0 : 1

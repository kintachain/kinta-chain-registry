// Offline consistency checks between the data files.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'))
const ADDRESS = /^0x[0-9a-fA-F]{40}$/
const tokenList = read('tokens/kinta.tokenlist.json')

for (const [key, chainId] of [['mainnet', 71778], ['testnet', 71777]]) {
  const chain = read(`chains/eip155-${chainId}.json`)
  const wallet = read(`wallet/${key}.json`)
  const deployment = read(`deployments/${chainId}.json`)

  test(`${key}: chain and wallet files agree`, () => {
    assert.equal(chain.chainId, chainId)
    assert.equal(Number(wallet.chainId), chainId)
    assert.equal(wallet.chainName, chain.name)
    assert.deepEqual(wallet.rpcUrls, chain.rpc)
    assert.deepEqual(wallet.nativeCurrency, chain.nativeCurrency)
  })

  test(`${key}: addresses are well formed and unique`, () => {
    const addresses = [
      ...Object.values(deployment.protocols).flatMap((group) => Object.values(group)),
      ...Object.values(deployment.tokens),
    ]
    addresses.forEach((address) => assert.match(address, ADDRESS))
    assert.equal(new Set(addresses.map((a) => a.toLowerCase())).size, addresses.length)
  })

  test(`${key}: token list matches the deployment file`, () => {
    const listed = tokenList.tokens.filter((token) => token.chainId === chainId)
    assert.deepEqual(Object.fromEntries(listed.map((t) => [t.symbol, t.address])), deployment.tokens)
    assert.equal(deployment.wrappedNative, deployment.tokens.WKNTA)
  })
}

test('every token except WKNTA carries a warning tag', () => {
  for (const token of tokenList.tokens) {
    const expected = token.symbol === 'WKNTA' ? ['wrapped'] : ['mirror', 'reference']
    assert.ok(token.tags.every((tag) => expected.includes(tag)), token.symbol)
  }
})

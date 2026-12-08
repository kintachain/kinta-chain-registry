# KintaChain registry

Network settings, contract addresses and the token list for KintaChain, as data files you can import into wallets, apps and scripts.

| | Mainnet | Testnet |
|---|---|---|
| Chain ID | `71778` (`0x11862`) | `71777` (`0x11861`) |
| RPC | `https://rpc.kinta.network` | `https://rpctest.kinta.network` |
| Backup RPC | `https://rpc2.kinta.network` | `https://rpctest2.kinta.network` |
| Explorer | [explorer.kinta.network](https://explorer.kinta.network) | [kinta.network/explorer/testnet](https://kinta.network/explorer/testnet) |
| Faucet | none | [kinta.network/faucet](https://kinta.network/faucet) |
| Currency | KINTA, 18 decimals | KINTA, 18 decimals |

The two RPC URLs of a network currently share the same infrastructure, so treat the backup as a second address, not an independent provider.

## What is in here

| Path | Contents |
|---|---|
| [`CONTRACTS.md`](CONTRACTS.md) | Every deployed address, with the notes you need before using the tokens |
| [`deployments/`](deployments) | Addresses per chain ID |
| [`tokens/kinta.tokenlist.json`](tokens/kinta.tokenlist.json) | [Token list](https://tokenlists.org) format |
| [`chains/`](chains) | Chain metadata in the `ethereum-lists/chains` format |
| [`wallet/`](wallet) | Parameters for `wallet_addEthereumChain` |
| [`logos/`](logos) | KINTA and WKNTA logos |

## Check it yourself

You need Node 20 or newer. There are no dependencies to install.

```bash
npm test          # files agree with each other (offline)
npm run verify    # chain IDs, bytecode, token names and decimals on both live networks
```

`verify` only reads. It never asks for a key.

## KINTA on Solana

KINTA also exists as a token on Solana: `4LLC1vUXkZdqTGmoW8eh6eLvkM99PHaXTRKAeXxkinta`. Treat any other address as unofficial. See the [bridge notes](https://github.com/kintachain/kinta-docs/blob/main/bridge.md).

## License

MIT

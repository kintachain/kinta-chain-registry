# Contract addresses

Deployed on KintaChain Mainnet (71778) and Testnet (71777). The addresses are the same on both because one deployer used the same transaction sequence. Each network keeps its own, separate state.

Machine-readable copies: [`deployments/`](deployments) and [`tokens/kinta.tokenlist.json`](tokens/kinta.tokenlist.json).

## Tokens

| Symbol | Name | Decimals | Address |
|---|---|---|---|
| WKNTA | Wrapped Kinta | 18 | `0xA284d9A8836f146ed83c09C9084c7aE68d0FafdA` |
| DAI | Dai Stablecoin | 18 | `0x48B885969977Dd9B6bf6EE5AA9Bbc6ea078f3e31` |
| FRAX | Frax | 18 | `0x1428bC07cf0977fF16d8Bb9aA03fc3b948ee297a` |
| USDC | USD Coin | 6 | `0xEF75636E2853C85fD53D5e6BB58dCe19Fe102430` |
| USDG | Global Dollar | 18 | `0x7d3024A3351F276291692aa6C3EeCc04142F77Fb` |
| USDT | Tether USD | 6 | `0xd1406608e334563E9698039c036692a98C39F608` |
| WBTC | Wrapped Bitcoin | 8 | `0x894B8aB7E608b5E99E42bF6490ed32bbEAcA72a4` |
| xAAPL | Apple Inc. | 18 | `0x995495C84e04C0097564944F977E8D29d85055Cd` |
| xAMZN | Amazon.com Inc. | 18 | `0x05798E1C7Ee0bb6bEAD9c5b7af6aEd4034Da3781` |
| xBRENT | Brent Crude Oil | 18 | `0x02AB65f520Ec99E37113488E328aEC3701CBF1dA` |
| xCOIN | Coinbase Global Inc. | 18 | `0x5508Fc178b90a51d6a02dE0264172a32Ab95bCeA` |
| xCOPPER | Copper | 18 | `0x2383a5EdE81d38f678a8Cc8fbFE0aEd9Bb3e7d71` |
| xCORN | Corn | 18 | `0x3a798b4959936F4d285B43f84C8230653572eBa8` |
| xGOOGL | Alphabet Inc. | 18 | `0xb5025279B904147DD0c4980a97D58984F994d739` |
| xMETA | Meta Platforms Inc. | 18 | `0x6e9967cDB4A7AF5560D32cF4f8f963E15c3B1bE5` |
| xMSFT | Microsoft Corporation | 18 | `0xa11b9ab7a6b026D87Ce1A2F52ACd9bBda449ECED` |
| xNDX | Nasdaq 100 | 18 | `0x7a8D50599c9594D1fA98fC52242B1b9c11370Cf2` |
| xNG | Natural Gas | 18 | `0x56EAf7643D96BE44E99e0AD7a77363130Cbf1414` |
| xNVDA | NVIDIA Corporation | 18 | `0x1B680cD7b1C0bA9e948c85446456F51eB13c3A98` |
| xSPX | S&P 500 | 18 | `0xE8c1BdEf3d40Cd24d51eF2eD5609442327f664a8` |
| xTSLA | Tesla Inc. | 18 | `0x4599Caf10A8bFDfa996C0b22bc4E9a4608656b99` |
| xWHEAT | Wheat | 18 | `0x6c0EFD58B6d6444465C409045fD28F3F5B8872C7` |
| xWTI | WTI Crude Oil | 18 | `0xD7A2808b92162F0174c8754674b0f9f16aFd0bd5` |
| xXAG | Silver | 18 | `0x4B66a3F453bb322DA703336aB83B4688a5753170` |
| xXAU | Gold | 18 | `0xD030f25E7be1Dd4DAF7053dcE0AB872e9bA3B50B` |

**Read this before using any token above.** Apart from WKNTA, these are contracts deployed and managed on KintaChain itself:

- DAI, FRAX, USDC, USDG, USDT and WBTC are **not** the tokens issued on other chains by their namesakes. They are not issued, backed or redeemable by those issuers.
- The `x` tokens (xAAPL, xXAU and so on) are reference tokens. They are not shares or commodities, have no backing and no oracle price feed.

## Uniswap V2

| Contract | Address |
|---|---|
| UniswapV2Factory | `0xA1b63FcB27F2f677d1A0C0F819552cD61ec1F23B` |
| UniswapV2Router02 | `0xc4772131D79C6e968a95Ac136Af528F39482A854` |

## Uniswap V3

| Contract | Address |
|---|---|
| UniswapV3Factory | `0x6A56703b08463a36633Fe870139ee477d3915DaF` |
| NonfungibleTokenPositionDescriptor | `0xAfb4E214412110b112596cA03d7539FBdD3fD923` |
| NonfungiblePositionManager | `0x74953D366D3546866407068BaA09CD8304b46210` |
| SwapRouter | `0x4Ee0027c79563F1caBB9A65722bEd47949aA759A` |
| QuoterV2 | `0x4A41b6b7cd8fCdeC19163636867ea00F6e6E7E99` |
| TickLens | `0x1319b2bBAd1d5a185ec1E0960dEbb329e458e2b4` |

## Uniswap V4

| Contract | Address |
|---|---|
| PoolManager | `0x0bD0d37219930591c4bDEE45a82E1f9aDf10cAd8` |
| PositionDescriptor | `0xaD916935c5216d676eEE2bAE9d06FB4d72396b5a` |
| PositionManager | `0x52BE8A7DDC874B5cEcAB0ad4EbCe55AeB62388AF` |
| StateView | `0x8e2c11A12578AAa11D58727986A2277793F592d0` |
| V4Quoter | `0x4aC875BF733eE26228D2d6494418F0cF0ef79c0B` |
| DeployableV4Router | `0x200a41A90314f2ebD0788E8Cd4c879034C1F5384` |

## Permit2

| Contract | Address |
|---|---|
| Permit2 | `0xBbFcb043E6Eb32F0A03cD7BB624625950355D575` |

## Liquidity

No liquidity has been added yet. Pool addresses will be listed once pools exist.

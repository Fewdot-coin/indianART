import { createConfig, http } from 'wagmi'
import { mainnet, sepolia } from 'wagmi/chains'
import { injected, walletConnect, coinbaseWallet } from 'wagmi/connectors'

export const config = createConfig({
  chains: [mainnet, sepolia], // Add chains you need
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
  connectors: [
    injected(), // MetaMask, Rabby, etc.
    walletConnect({ projectId: 'b5d98bd12bd5e579729cd2e2e317ef4b' }), // Get from WalletConnect Cloud
    coinbaseWallet({ appName: 'Wallet Connect Demo' }),
  ],
})
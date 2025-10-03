# 🇮🇳 INRCoin Frontend

Beautiful, modern frontend for the INRCoin decentralized stablecoin protocol.

## Features

- 💰 **Deposit & Mint**: Deposit WETH/WBTC and mint INRC
- 💸 **Burn & Redeem**: Burn INRC and redeem your collateral
- ⚡ **Liquidation Interface**: Liquidate unhealthy positions and earn 10% bonus
- 📊 **Real-time Dashboard**: View your collateral, INRC balance, and health factor
- 🎨 **Beautiful UI**: Modern, responsive design with India-inspired colors
- 🔗 **Web3 Integration**: Connect with MetaMask, WalletConnect, and more

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first CSS
- **Wagmi** - React hooks for Ethereum
- **Viem** - TypeScript Ethereum library
- **RainbowKit** - Wallet connection UI
- **React Hot Toast** - Beautiful notifications

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Contracts

Update contract addresses in `lib/contracts.ts` after deploying:

```typescript
export const CONTRACT_ADDRESSES = {
  31337: { // Localhost
    inrcoin: '0x...', // Your deployed INRCoin address
    inrcEngine: '0x...', // Your deployed INRCEngine address
    weth: '0x...',
    wbtc: '0x...',
  },
};
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploying Contracts First

Before using the frontend, deploy the smart contracts:

```bash
# In the root directory
cd ..

# Start local Anvil node
anvil

# Deploy contracts (in another terminal)
forge script script/DeployINRC.s.sol:DeployINRC --rpc-url http://localhost:8545 --private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80 --broadcast

# Copy the deployed addresses to frontend/lib/contracts.ts
```

## Usage

1. **Connect Wallet**: Click "Connect Wallet" in the header
2. **Get Test Tokens**: Mint test WETH/WBTC (if on local network)
3. **Deposit Collateral**: Choose WETH or WBTC, enter amount, approve, then deposit
4. **Mint INRC**: Mint up to 50% of your collateral value
5. **Monitor Health**: Keep your health factor above 1.0
6. **Redeem**: Burn INRC to get your collateral back
7. **Liquidate**: Find unhealthy positions and earn 10% bonus

## Key Concepts

### Health Factor
- **Above 2.0**: Excellent ✅
- **1.5 - 2.0**: Healthy 💚
- **1.0 - 1.5**: At Risk ⚠️
- **Below 1.0**: Liquidatable ❌

### Collateralization
- Minimum: **200%** (you can mint up to 50% of collateral value)
- Example: Deposit ₹2,00,000 worth of ETH → Mint up to ₹1,00,000 INRC

### Liquidation
- Liquidate positions with health factor < 1.0
- Pay off their debt
- Receive their collateral + **10% bonus**

## Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_project_id_here
```

## Building for Production

```bash
npm run build
npm start
```

## Troubleshooting

### "Network not supported"
- Ensure you're connected to localhost (Anvil) or Sepolia
- Update contract addresses in `lib/contracts.ts`

### "Transaction failed"
- Check you have enough collateral
- Ensure health factor stays above 1.0
- Verify token approvals

### "Cannot read properties"
- Make sure contracts are deployed
- Check contract addresses are correct
- Verify you're on the right network

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

---

**Made with ❤️ for India's DeFi Future 🇮🇳**


# 🇮🇳 INRCoin - Decentralized Indian Rupee Stablecoin

**1 INRC = ₹1 Indian Rupee**

A fully decentralized, algorithmic stablecoin pegged to the Indian Rupee (INR), backed by cryptocurrency collateral (WETH & WBTC).

---

## 🎯 **What is INRCoin?**

INRCoin is India's answer to decentralized finance! It's a stablecoin protocol that maintains a **1:1 peg with the Indian Rupee (₹1)** through algorithmic mechanisms and crypto-collateralization. Think of it as DAI, but for India 🚀

### **Key Features:**
- ✅ **₹1 Pegged** - Each INRC token equals one Indian Rupee
- 🔒 **Over-collateralized** - Requires 200% collateral ratio for safety
- 🌐 **Decentralized** - No central authority or governance
- 💎 **Crypto-backed** - Collateralized by WETH and WBTC
- 📊 **Algorithmic** - Price stability through smart contracts
- 🔍 **Transparent** - All operations on-chain and verifiable

---

## 🏗️ **Architecture**

### **Core Contracts:**

#### 1. **INRCoin.sol** - The Stablecoin Token
```solidity
Symbol: INRC
Name: INRCoin
Type: ERC20 (Burnable)
Peg: 1 INRC = ₹1 INR
```

#### 2. **INRCEngine.sol** - The Protocol Engine
- Manages collateral deposits/withdrawals
- Handles minting/burning of INRC
- Enforces collateralization ratios
- Enables liquidations
- Integrates with Chainlink price oracles

#### 3. **OracleLib.sol** - Price Feed Safety
- Validates Chainlink oracle data
- 3-hour staleness check
- Prevents manipulation

---

## 💰 **How It Works**

### **Minting INRC (Creating Stablecoins)**

1. **Deposit Collateral**: Users deposit WETH or WBTC
2. **System Calculates**: Converts crypto value to INR using Chainlink oracles
3. **Mint INRC**: Users can mint up to 50% of their collateral value in INRC
4. **Maintain Health**: Must keep collateralization ratio above 200%

**Example:**
```
Deposit: 1 WETH (worth ₹2,00,000)
Can Mint: Up to ₹1,00,000 INRC
Health Factor: Must stay > 1.0
```

### **Burning INRC (Redeeming Collateral)**

1. **Burn INRC**: Return INRC tokens to the protocol
2. **Withdraw Collateral**: Get back WETH/WBTC proportionally

### **Liquidation (Keeping System Healthy)**

If someone's position becomes unhealthy (< 200% collateralization):
- Liquidators can pay off their debt
- Receive collateral + 10% bonus
- Keeps the entire system solvent

---

## 📊 **Economic Parameters**

| Parameter | Value | Description |
|-----------|-------|-------------|
| **Liquidation Threshold** | 50% | Minimum collateral ratio |
| **Liquidation Bonus** | 10% | Reward for liquidators |
| **Minimum Health Factor** | 1.0 | Below this = liquidatable |
| **Collateral Types** | WETH, WBTC | Accepted collateral |
| **Price Feeds** | Chainlink | Oracle source |

---

## 🚀 **Getting Started**

### **Prerequisites**
```bash
- Foundry (Forge, Cast, Anvil)
- Git
- Node.js (for frontend integration)
```

### **Installation**

```bash
# Clone the repository
git clone <your-repo-url>
cd "STABLECOIN INR"

# Install dependencies
forge install

# Build the project
forge build

# Run tests
forge test

# Run tests with verbosity
forge test -vvv
```

### **Deployment**

#### **Local (Anvil)**
```bash
# Start local blockchain
anvil

# Deploy (in another terminal)
forge script script/DeployINRC.s.sol:DeployINRC --rpc-url http://localhost:8545 --private-key <YOUR_PRIVATE_KEY> --broadcast
```

#### **Sepolia Testnet**
```bash
# Set environment variables
export SEPOLIA_RPC_URL=<your_alchemy_or_infura_url>
export PRIVATE_KEY=<your_private_key>
export ETHERSCAN_API_KEY=<your_etherscan_api_key>

# Deploy
forge script script/DeployINRC.s.sol:DeployINRC --rpc-url $SEPOLIA_RPC_URL --private-key $PRIVATE_KEY --broadcast --verify
```

---

## 🧪 **Testing**

The protocol has **51 comprehensive tests** with **100% passing**:

```bash
# Run all tests
forge test

# Run specific test file
forge test --match-path test/unit/DSCEngineTest.t.sol

# Run with gas reporting
forge test --gas-report

# Run fuzz tests
forge test --match-contract Invariants

# Coverage
forge coverage
```

### **Test Categories:**
- ✅ Unit Tests (47 tests)
- ✅ Invariant/Fuzz Tests (4 tests)
- ✅ Integration Tests
- ✅ Oracle Tests

---

## 💡 **Usage Examples**

### **Deposit Collateral and Mint INRC**
```solidity
// Approve WETH
IERC20(weth).approve(address(inrcEngine), amountCollateral);

// Deposit and mint in one transaction
inrcEngine.depositCollateralAndMintInrc(
    weth,                    // collateral token
    10 ether,               // 10 WETH
    100000 ether            // mint ₹1,00,000 INRC
);
```

### **Burn INRC and Redeem Collateral**
```solidity
// Approve INRC
IERC20(inrc).approve(address(inrcEngine), amountToRedeem);

// Burn and redeem in one transaction
inrcEngine.redeemCollateralForInrc(
    weth,                    // collateral to redeem
    5 ether,                // amount to redeem
    50000 ether             // INRC to burn
);
```

### **Check Your Health Factor**
```solidity
uint256 healthFactor = inrcEngine.getHealthFactor(userAddress);
// If < 1e18 (1.0), you can be liquidated!
```

---

## 🔒 **Security Features**

1. **Reentrancy Guards**: All external functions protected
2. **Oracle Safety**: Stale price detection with 3-hour timeout
3. **Collateralization Enforcement**: Always > 200%
4. **Liquidation Mechanism**: Automatic bad debt clearing
5. **Comprehensive Testing**: 51 tests covering edge cases
6. **Audited Patterns**: Based on battle-tested MakerDAO design

---

## 🌐 **Price Oracle Setup**

### **Chainlink Price Feeds Required:**

#### **For Mainnet/Sepolia:**
You'll need to configure these price feeds in `HelperConfig.s.sol`:

```solidity
// Option 1: Direct INR Pairs (if available)
ETH/INR Price Feed
BTC/INR Price Feed

// Option 2: Conversion (if direct pairs unavailable)
ETH/USD + USD/INR = ETH/INR
BTC/USD + USD/INR = BTC/INR
```

**Current Setup (for testing):**
- 1 ETH = ₹2,00,000
- 1 BTC = ₹60,00,000

---

## 📈 **Business Model & Startup Potential**

### **Target Market:**
- 🇮🇳 **India's $3.5T economy**
- 👥 **500M+ crypto-aware population**
- 💱 **Growing DeFi adoption**
- 🏦 **Banking the unbanked**

### **Use Cases:**
1. **Remittances**: Send INR globally without banks
2. **DeFi Integration**: Use INRC across protocols
3. **Hedge Against Volatility**: Stable INR exposure in crypto
4. **Cross-border Trade**: Settle in INR on-chain
5. **Savings**: Earn yield on stable INR

### **Revenue Streams (Future):**
- Liquidation fees
- Interest on collateral
- Premium features
- B2B integrations

---

## 🛣️ **Roadmap**

### **Phase 1: MVP** ✅ (Current)
- [x] Core smart contracts
- [x] Comprehensive testing
- [x] Local deployment

### **Phase 2: Testnet**
- [ ] Deploy to Sepolia
- [ ] Frontend DApp
- [ ] Documentation site
- [ ] Community testing

### **Phase 3: Mainnet Prep**
- [ ] Professional audit
- [ ] Bug bounty program
- [ ] Liquidity partnerships
- [ ] Marketing campaign

### **Phase 4: Launch**
- [ ] Mainnet deployment
- [ ] CEX/DEX listings
- [ ] Mobile app
- [ ] Institutional partnerships

---

## 🤝 **Contributing**

We welcome contributions! Here's how:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## ⚠️ **Important Disclaimers**

1. **Not Financial Advice**: This is experimental software
2. **Use at Own Risk**: Smart contracts can have bugs
3. **No Guarantee**: The ₹1 peg is algorithmic, not guaranteed
4. **Regulatory Compliance**: Ensure compliance in your jurisdiction
5. **Audit Needed**: Get professional audit before mainnet

---

## 📚 **Additional Resources**

- **Foundry Documentation**: https://book.getfoundry.sh/
- **Chainlink Docs**: https://docs.chain.link/
- **OpenZeppelin**: https://docs.openzeppelin.com/
- **MakerDAO (DAI)**: https://makerdao.com/

---

## 📞 **Contact & Support**

- **Developer**: Mohammed Muzammil
- **Project**: INRCoin - India's Decentralized Stablecoin
- **Built with**: Solidity, Foundry, Chainlink, OpenZeppelin

---

## 📄 **License**

This project uses multiple licenses:
- Smart Contracts: MIT License
- Dependencies: See respective licenses (OpenZeppelin: MIT, Chainlink: MIT)

---

## 🙏 **Acknowledgments**

- Patrick Collins for the original DSC tutorial
- OpenZeppelin for secure contract libraries
- Chainlink for reliable price feeds
- Foundry team for amazing dev tools

---

**Made with ❤️ for India's DeFi Future 🇮🇳**


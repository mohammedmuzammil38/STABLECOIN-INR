// Contract ABIs and Addresses for INRCoin Protocol

// For local Anvil testing - update these with your deployed contract addresses
export const CONTRACT_ADDRESSES = {
  // Anvil local addresses (deployed)
  31337: {
    inrcoin: '0x5FC8d32690cc91D4c39d9d3abcBD16989F875707', // INRCoin contract
    inrcEngine: '0x0165878A594ca255338adfa4d48449f69242Eb8F', // INRCEngine contract
    weth: '0x9fe46736679d2d9a65f0992f2272de9f3c7fa6e0', // Mock WETH
    wbtc: '0xdc64a140aa3e981100a9beca4e685f962f0cf6c9', // Mock WBTC
  },
  // Sepolia testnet addresses (update after deployment)
  11155111: {
    inrcoin: '0x...', // Deploy to Sepolia
    inrcEngine: '0x...',
    weth: '0xdd13E55209Fd76AfE204dBda4007C227904f0a81',
    wbtc: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063',
  },
};

// Simplified INRCoin ABI - only functions we need
export const INRCOIN_ABI = [
  'function balanceOf(address) view returns (uint256)',
  'function totalSupply() view returns (uint256)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)',
  'function name() view returns (string)',
] as const;

// Simplified INRCEngine ABI - only functions we need
export const INRCENGINE_ABI = [
  // Read functions
  'function getAccountInformation(address user) view returns (uint256 totalInrcMinted, uint256 collateralValueInInr)',
  'function getHealthFactor(address user) view returns (uint256)',
  'function getCollateralBalanceOfUser(address user, address token) view returns (uint256)',
  'function getAccountCollateralValue(address user) view returns (uint256)',
  'function getInrValue(address token, uint256 amount) view returns (uint256)',
  'function getTokenAmountFromInr(address token, uint256 inrAmount) view returns (uint256)',
  'function getCollateralTokens() view returns (address[])',
  'function getLiquidationThreshold() pure returns (uint256)',
  'function getLiquidationBonus() pure returns (uint256)',
  'function getMinHealthFactor() pure returns (uint256)',
  
  // Write functions
  'function depositCollateral(address tokenCollateralAddress, uint256 amountCollateral)',
  'function mintInrc(uint256 amountInrcToMint)',
  'function depositCollateralAndMintInrc(address tokenCollateralAddress, uint256 amountCollateral, uint256 amountInrcToMint)',
  'function burnInrc(uint256 amount)',
  'function redeemCollateral(address tokenCollateralAddress, uint256 amountCollateral)',
  'function redeemCollateralForInrc(address tokenCollateralAddress, uint256 amountCollateral, uint256 amountInrcToBurn)',
  'function liquidate(address collateral, address user, uint256 debtToCover)',
  
  // Events
  'event CollateralDeposited(address indexed user, address indexed token, uint256 indexed amount)',
  'event CollateralRedeemed(address indexed redeemFrom, address indexed redeemTo, address token, uint256 amount)',
] as const;

// ERC20 ABI for WETH/WBTC
export const ERC20_ABI = [
  'function balanceOf(address) view returns (uint256)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)',
  'function name() view returns (string)',
] as const;

// Helper functions
export function formatInr(value: bigint): string {
  const formatted = Number(value) / 1e18;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(formatted);
}

export function formatToken(value: bigint, decimals: number = 18): string {
  return (Number(value) / 10 ** decimals).toFixed(4);
}

export function parseToken(value: string, decimals: number = 18): bigint {
  const [whole, fraction = ''] = value.split('.');
  const paddedFraction = fraction.padEnd(decimals, '0').slice(0, decimals);
  return BigInt(whole + paddedFraction);
}


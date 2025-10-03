// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;        

import { MockV3Aggregator } from "../test/mocks/MockV3Aggregator.sol";
import { Script } from "forge-std/Script.sol";
import { ERC20Mock } from "../test/mocks/ERC20Mock.sol";

contract HelperConfig is Script {
    NetworkConfig public activeNetworkConfig;

    uint8 public constant DECIMALS = 8;
    // Price of 1 ETH in INR (₹): Assuming 1 ETH = ₹2,00,000 INR
    int256 public constant ETH_INR_PRICE = 200000e8;
    // Price of 1 BTC in INR (₹): Assuming 1 BTC = ₹60,00,000 INR
    int256 public constant BTC_INR_PRICE = 6000000e8;

    struct NetworkConfig {
        address wethInrPriceFeed;
        address wbtcInrPriceFeed;
        address weth;
        address wbtc;
        uint256 deployerKey;
    }

    uint256 public DEFAULT_ANVIL_PRIVATE_KEY = 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80;

    constructor() {
        if (block.chainid == 11_155_111) {
            activeNetworkConfig = getSepoliaEthConfig();
        } else {
            activeNetworkConfig = getOrCreateAnvilEthConfig();
        }
    }

    function getSepoliaEthConfig() public view returns (NetworkConfig memory sepoliaNetworkConfig) {
        // Note: These are placeholder addresses - you'll need to find actual ETH/INR and BTC/INR price feeds
        // Chainlink may not have direct INR pairs, so you might need to use:
        // 1. ETH/USD * USD/INR OR
        // 2. Custom oracle solution OR
        // 3. Wrapped conversion contracts
        sepoliaNetworkConfig = NetworkConfig({
            wethInrPriceFeed: 0x694AA1769357215DE4FAC081bf1f309aDC325306, // PLACEHOLDER - Replace with actual ETH/INR feed
            wbtcInrPriceFeed: 0x1b44F3514812d835EB1BDB0acB33d3fA3351Ee43, // PLACEHOLDER - Replace with actual BTC/INR feed
            weth: 0xdd13E55209Fd76AfE204dBda4007C227904f0a81,
            wbtc: 0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063,
            deployerKey: vm.envUint("PRIVATE_KEY")
        });
    }

    function getOrCreateAnvilEthConfig() public returns (NetworkConfig memory anvilNetworkConfig) {
        // Check to see if we set an active network config
        if (activeNetworkConfig.wethInrPriceFeed != address(0)) {
            return activeNetworkConfig;
        }

        vm.startBroadcast();
        MockV3Aggregator ethInrPriceFeed = new MockV3Aggregator(DECIMALS, ETH_INR_PRICE);
        ERC20Mock wethMock = new ERC20Mock("WETH", "WETH", msg.sender, 1000e8);

        MockV3Aggregator btcInrPriceFeed = new MockV3Aggregator(DECIMALS, BTC_INR_PRICE);
        ERC20Mock wbtcMock = new ERC20Mock("WBTC", "WBTC", msg.sender, 1000e8);
        vm.stopBroadcast();

        anvilNetworkConfig = NetworkConfig({
            wethInrPriceFeed: address(ethInrPriceFeed), // ETH / INR
            wbtcInrPriceFeed: address(btcInrPriceFeed), // BTC / INR
            weth: address(wethMock),
            wbtc: address(wbtcMock),
            deployerKey: DEFAULT_ANVIL_PRIVATE_KEY
        });
    }
}

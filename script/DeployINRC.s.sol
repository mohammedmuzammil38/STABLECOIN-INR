// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.22;

import { Script } from "forge-std/Script.sol";
import { HelperConfig } from "./HelperConfig.s.sol";
import { INRCoin } from "../src/INRCoin.sol";
import { INRCEngine } from "../src/INRCEngine.sol";

contract DeployINRC is Script {
    address[] public tokenAddresses;
    address[] public priceFeedAddresses;

    function run() external returns (INRCoin, INRCEngine, HelperConfig) {
        HelperConfig helperConfig = new HelperConfig(); // This comes with our mocks!

        (address wethInrPriceFeed, address wbtcInrPriceFeed, address weth, address wbtc, uint256 deployerKey) =
            helperConfig.activeNetworkConfig();
        tokenAddresses = [weth, wbtc];
        priceFeedAddresses = [wethInrPriceFeed, wbtcInrPriceFeed];

        vm.startBroadcast(deployerKey);
        INRCoin inrc = new INRCoin();
        INRCEngine inrcEngine = new INRCEngine(tokenAddresses, priceFeedAddresses, address(inrc));
        inrc.transferOwnership(address(inrcEngine));
        vm.stopBroadcast();
        return (inrc, inrcEngine, helperConfig);
    }
}

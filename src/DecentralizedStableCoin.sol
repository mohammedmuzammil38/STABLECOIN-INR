// SPDX-License-Identifier: MIT

// This is considered an Exogenous, Decentralized, Anchored (pegged), Crypto Collateralized low volatility coin

// Layout of Contract:
// version
// imports
// interfaces, libraries, contracts
// errors
// Type declarations
// State variables
// Events
// Modifiers
// Functions

// Layout of Functions:
// constructor
// receive function (if exists)
// fallback function (if exists)
// external
// public
// internal
// private
// view & pure functions

pragma solidity ^0.8.22;

import { ERC20Burnable, ERC20 } from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import { Ownable } from "@openzeppelin/contracts/access/Ownable.sol";

/*
 * @title INRCoin - Decentralized Indian Rupee Stablecoin
 * @author Mohammed Muzammil (Based on Patrick Collins' DSC)
 * Collateral: Exogenous (WETH, WBTC)
 * Minting (Stability Mechanism): Decentralized (Algorithmic)
 * Value (Relative Stability): Anchored (Pegged to INR - Indian Rupee)
 * Collateral Type: Crypto
 *
 * This is the contract meant to be owned by INRCEngine. It is an ERC20 token that can be minted and burned by the
 * INRCEngine smart contract. 1 INRC = 1 Indian Rupee (₹1)
 */
contract INRCoin is ERC20Burnable, Ownable {
    error INRCoin__AmountMustBeMoreThanZero();
    error INRCoin__BurnAmountExceedsBalance();
    error INRCoin__NotZeroAddress();

    /*
    In future versions of OpenZeppelin contracts package, Ownable must be declared with an address of the contract owner
    as a parameter.
    For example:
    constructor() ERC20("INRCoin", "INRC") Ownable(0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266) {}
    Related code changes can be viewed in this commit:
    https://github.com/OpenZeppelin/openzeppelin-contracts/commit/13d5e0466a9855e9305119ed383e54fc913fdc60
    */
    constructor() ERC20("INRCoin", "INRC") Ownable(msg.sender) { }

    function burn(uint256 _amount) public override onlyOwner {
        uint256 balance = balanceOf(msg.sender);
        if (_amount <= 0) {
            revert INRCoin__AmountMustBeMoreThanZero();
        }
        if (balance < _amount) {
            revert INRCoin__BurnAmountExceedsBalance();
        }
        super.burn(_amount);
    }

    function mint(address _to, uint256 _amount) external onlyOwner returns (bool) {
        if (_to == address(0)) {
            revert INRCoin__NotZeroAddress();
        }
        if (_amount <= 0) {
            revert INRCoin__AmountMustBeMoreThanZero();
        }
        _mint(_to, _amount);
        return true;
    }
}
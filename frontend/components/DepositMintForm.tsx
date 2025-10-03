'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract, useChainId } from 'wagmi';
import { CONTRACT_ADDRESSES, INRCENGINE_ABI, ERC20_ABI, parseToken } from '@/lib/contracts';
import { ArrowDown, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export function DepositMintForm() {
  const { address } = useAccount();
  const chainId = useChainId();
  const [collateralAmount, setCollateralAmount] = useState('');
  const [mintAmount, setMintAmount] = useState('');
  const [selectedToken, setSelectedToken] = useState<'weth' | 'wbtc'>('weth');

  const contractAddresses = CONTRACT_ADDRESSES[chainId as keyof typeof CONTRACT_ADDRESSES] || CONTRACT_ADDRESSES[31337];
  const tokenAddress = contractAddresses[selectedToken];

  // Write contracts
  const { writeContract: approve, data: approveHash } = useWriteContract();
  const { writeContract: deposit, data: depositHash } = useWriteContract();
  
  // Wait for transactions
  const { isLoading: isApproving } = useWaitForTransactionReceipt({ hash: approveHash });
  const { isLoading: isDepositing } = useWaitForTransactionReceipt({ hash: depositHash });

  // Read allowance
  const { data: allowance } = useReadContract({
    address: tokenAddress as `0x${string}`,
    abi: ERC20_ABI,
    functionName: 'allowance',
    args: address ? [address, contractAddresses.inrcEngine as `0x${string}`] : undefined,
  });

  const handleApprove = async () => {
    if (!collateralAmount || parseFloat(collateralAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    try {
      const amount = parseToken(collateralAmount, 18);
      approve({
        address: tokenAddress as `0x${string}`,
        abi: ERC20_ABI,
        functionName: 'approve',
        args: [contractAddresses.inrcEngine, amount],
      });
      toast.success('Approval submitted!');
    } catch (error) {
      toast.error('Approval failed');
      console.error(error);
    }
  };

  const handleDeposit = async () => {
    if (!collateralAmount || parseFloat(collateralAmount) <= 0) {
      toast.error('Please enter collateral amount');
      return;
    }

    if (!mintAmount || parseFloat(mintAmount) <= 0) {
      toast.error('Please enter mint amount');
      return;
    }

    try {
      const collateral = parseToken(collateralAmount, 18);
      const mint = parseToken(mintAmount, 18);
      
      deposit({
        address: contractAddresses.inrcEngine as `0x${string}`,
        abi: INRCENGINE_ABI,
        functionName: 'depositCollateralAndMintInrc',
        args: [tokenAddress, collateral, mint],
      });
      toast.success('Transaction submitted!');
    } catch (error) {
      toast.error('Transaction failed');
      console.error(error);
    }
  };

  const needsApproval = !allowance || BigInt(allowance.toString()) < parseToken(collateralAmount || '0', 18);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <span className="mr-2">💰</span>
        Deposit & Mint
      </h2>

      {/* Token Selection */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Collateral Token
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setSelectedToken('weth')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedToken === 'weth'
                ? 'border-orange-500 bg-orange-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="font-bold">WETH</div>
            <div className="text-xs text-gray-500">Wrapped Ether</div>
          </button>
          <button
            onClick={() => setSelectedToken('wbtc')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedToken === 'wbtc'
                ? 'border-orange-500 bg-orange-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="font-bold">WBTC</div>
            <div className="text-xs text-gray-500">Wrapped Bitcoin</div>
          </button>
        </div>
      </div>

      {/* Collateral Amount */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Collateral Amount ({selectedToken.toUpperCase()})
        </label>
        <input
          type="number"
          step="0.01"
          value={collateralAmount}
          onChange={(e) => setCollateralAmount(e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
          placeholder="0.00"
        />
      </div>

      <div className="flex justify-center my-4">
        <ArrowDown className="text-gray-400" size={24} />
      </div>

      {/* Mint Amount */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          INRC to Mint
        </label>
        <input
          type="number"
          step="0.01"
          value={mintAmount}
          onChange={(e) => setMintAmount(e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
          placeholder="0.00"
        />
        <p className="text-xs text-gray-500 mt-2">
          💡 Max 50% of collateral value (200% collateralization required)
        </p>
      </div>

      {/* Action Buttons */}
      {needsApproval ? (
        <button
          onClick={handleApprove}
          disabled={isApproving || !collateralAmount}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white font-semibold py-4 rounded-lg transition-colors flex items-center justify-center"
        >
          {isApproving ? (
            <>
              <Loader2 className="animate-spin mr-2" size={20} />
              Approving...
            </>
          ) : (
            `Approve ${selectedToken.toUpperCase()}`
          )}
        </button>
      ) : (
        <button
          onClick={handleDeposit}
          disabled={isDepositing || !collateralAmount || !mintAmount}
          className="w-full bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600 disabled:from-gray-300 disabled:to-gray-300 text-white font-semibold py-4 rounded-lg transition-all flex items-center justify-center shadow-lg"
        >
          {isDepositing ? (
            <>
              <Loader2 className="animate-spin mr-2" size={20} />
              Processing...
            </>
          ) : (
            'Deposit & Mint INRC'
          )}
        </button>
      )}
    </div>
  );
}


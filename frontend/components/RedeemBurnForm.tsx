'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract, useChainId } from 'wagmi';
import { CONTRACT_ADDRESSES, INRCENGINE_ABI, INRCOIN_ABI, parseToken } from '@/lib/contracts';
import { ArrowUp, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export function RedeemBurnForm() {
  const { address } = useAccount();
  const chainId = useChainId();
  const [redeemAmount, setRedeemAmount] = useState('');
  const [burnAmount, setBurnAmount] = useState('');
  const [selectedToken, setSelectedToken] = useState<'weth' | 'wbtc'>('weth');

  const contractAddresses = CONTRACT_ADDRESSES[chainId as keyof typeof CONTRACT_ADDRESSES] || CONTRACT_ADDRESSES[31337];
  const tokenAddress = contractAddresses[selectedToken];

  // Write contracts
  const { writeContract: approve, data: approveHash } = useWriteContract();
  const { writeContract: redeem, data: redeemHash } = useWriteContract();
  
  // Wait for transactions
  const { isLoading: isApproving } = useWaitForTransactionReceipt({ hash: approveHash });
  const { isLoading: isRedeeming } = useWaitForTransactionReceipt({ hash: redeemHash });

  // Read INRC allowance
  const { data: inrcAllowance } = useReadContract({
    address: contractAddresses.inrcoin as `0x${string}`,
    abi: INRCOIN_ABI,
    functionName: 'allowance',
    args: address ? [address, contractAddresses.inrcEngine as `0x${string}`] : undefined,
  });

  const handleApprove = async () => {
    if (!burnAmount || parseFloat(burnAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    try {
      const amount = parseToken(burnAmount, 18);
      approve({
        address: contractAddresses.inrcoin as `0x${string}`,
        abi: INRCOIN_ABI,
        functionName: 'approve',
        args: [contractAddresses.inrcEngine, amount],
      });
      toast.success('Approval submitted!');
    } catch (error) {
      toast.error('Approval failed');
      console.error(error);
    }
  };

  const handleRedeem = async () => {
    if (!redeemAmount || parseFloat(redeemAmount) <= 0) {
      toast.error('Please enter redeem amount');
      return;
    }

    if (!burnAmount || parseFloat(burnAmount) <= 0) {
      toast.error('Please enter burn amount');
      return;
    }

    try {
      const redeem = parseToken(redeemAmount, 18);
      const burn = parseToken(burnAmount, 18);
      
      redeem({
        address: contractAddresses.inrcEngine as `0x${string}`,
        abi: INRCENGINE_ABI,
        functionName: 'redeemCollateralForInrc',
        args: [tokenAddress, redeem, burn],
      });
      toast.success('Transaction submitted!');
    } catch (error) {
      toast.error('Transaction failed');
      console.error(error);
    }
  };

  const needsApproval = !inrcAllowance || BigInt(inrcAllowance.toString()) < parseToken(burnAmount || '0', 18);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <span className="mr-2">💸</span>
        Burn & Redeem
      </h2>

      {/* Token Selection */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Collateral to Redeem
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setSelectedToken('weth')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedToken === 'weth'
                ? 'border-green-500 bg-green-50'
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
                ? 'border-green-500 bg-green-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="font-bold">WBTC</div>
            <div className="text-xs text-gray-500">Wrapped Bitcoin</div>
          </button>
        </div>
      </div>

      {/* Burn Amount */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          INRC to Burn
        </label>
        <input
          type="number"
          step="0.01"
          value={burnAmount}
          onChange={(e) => setBurnAmount(e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none transition-colors"
          placeholder="0.00"
        />
      </div>

      <div className="flex justify-center my-4">
        <ArrowUp className="text-gray-400" size={24} />
      </div>

      {/* Redeem Amount */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {selectedToken.toUpperCase()} to Receive
        </label>
        <input
          type="number"
          step="0.01"
          value={redeemAmount}
          onChange={(e) => setRedeemAmount(e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
          placeholder="0.00"
        />
        <p className="text-xs text-gray-500 mt-2">
          ⚠️ Ensure your health factor stays above 1.0
        </p>
      </div>

      {/* Action Buttons */}
      {needsApproval ? (
        <button
          onClick={handleApprove}
          disabled={isApproving || !burnAmount}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white font-semibold py-4 rounded-lg transition-colors flex items-center justify-center"
        >
          {isApproving ? (
            <>
              <Loader2 className="animate-spin mr-2" size={20} />
              Approving...
            </>
          ) : (
            'Approve INRC'
          )}
        </button>
      ) : (
        <button
          onClick={handleRedeem}
          disabled={isRedeeming || !redeemAmount || !burnAmount}
          className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 disabled:from-gray-300 disabled:to-gray-300 text-white font-semibold py-4 rounded-lg transition-all flex items-center justify-center shadow-lg"
        >
          {isRedeeming ? (
            <>
              <Loader2 className="animate-spin mr-2" size={20} />
              Processing...
            </>
          ) : (
            'Burn & Redeem Collateral'
          )}
        </button>
      )}
    </div>
  );
}


'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract, useChainId } from 'wagmi';
import { CONTRACT_ADDRESSES, INRCENGINE_ABI, INRCOIN_ABI, parseToken, formatToken } from '@/lib/contracts';
import { Zap, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export function LiquidateForm() {
  const { address } = useAccount();
  const chainId = useChainId();
  const [userToLiquidate, setUserToLiquidate] = useState('');
  const [debtToCover, setDebtToCover] = useState('');
  const [selectedToken, setSelectedToken] = useState<'weth' | 'wbtc'>('weth');
  const [isExpanded, setIsExpanded] = useState(false);

  const contractAddresses = CONTRACT_ADDRESSES[chainId as keyof typeof CONTRACT_ADDRESSES] || CONTRACT_ADDRESSES[31337];
  const tokenAddress = contractAddresses[selectedToken];

  // Write contracts
  const { writeContract: approve, data: approveHash } = useWriteContract();
  const { writeContract: liquidate, data: liquidateHash } = useWriteContract();
  
  // Wait for transactions
  const { isLoading: isApproving } = useWaitForTransactionReceipt({ hash: approveHash });
  const { isLoading: isLiquidating } = useWaitForTransactionReceipt({ hash: liquidateHash });

  // Read user health factor
  const { data: userHealthFactor } = useReadContract({
    address: contractAddresses.inrcEngine as `0x${string}`,
    abi: INRCENGINE_ABI,
    functionName: 'getHealthFactor',
    args: userToLiquidate && userToLiquidate.startsWith('0x') ? [userToLiquidate as `0x${string}`] : undefined,
  });

  // Read INRC allowance
  const { data: inrcAllowance } = useReadContract({
    address: contractAddresses.inrcoin as `0x${string}`,
    abi: INRCOIN_ABI,
    functionName: 'allowance',
    args: address ? [address, contractAddresses.inrcEngine as `0x${string}`] : undefined,
  });

  const healthFactorValue = userHealthFactor ? Number(BigInt(userHealthFactor.toString())) / 1e18 : 0;
  const isLiquidatable = healthFactorValue > 0 && healthFactorValue < 1;

  const handleApprove = async () => {
    if (!debtToCover || parseFloat(debtToCover) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    try {
      const amount = parseToken(debtToCover, 18);
      approve({
        address: contractAddresses.inrcoin as `0x${string}`,
        abi: INRCOIN_ABI,
        functionName: 'approve',
        args: [contractAddresses.inrcEngine, amount],
      });
      toast.success(`Approval submitted! Hash: ${approveHash?.slice(0, 10)}...`);
    } catch (error) {
      toast.error('Approval failed');
      console.error(error);
    }
  };

  const handleLiquidate = async () => {
    if (!userToLiquidate || !userToLiquidate.startsWith('0x')) {
      toast.error('Please enter a valid address');
      return;
    }

    if (!debtToCover || parseFloat(debtToCover) <= 0) {
      toast.error('Please enter debt amount');
      return;
    }

    if (!isLiquidatable) {
      toast.error('User is not liquidatable (health factor >= 1.0)');
      return;
    }

    try {
      const debt = parseToken(debtToCover, 18);
      
      liquidate({
        address: contractAddresses.inrcEngine as `0x${string}`,
        abi: INRCENGINE_ABI,
        functionName: 'liquidate',
        args: [tokenAddress, userToLiquidate as `0x${string}`, debt],
      });
      toast.success(`Liquidation submitted! Hash: ${liquidateHash?.slice(0, 10)}... You will earn 10% bonus 🎉`);
    } catch (error) {
      toast.error('Liquidation failed');
      console.error(error);
    }
  };

  const needsApproval = !inrcAllowance || BigInt(inrcAllowance.toString()) < parseToken(debtToCover || '0', 18);

  return (
    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 shadow-lg border-2 border-purple-200">
      <div 
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h2 className="text-2xl font-bold flex items-center">
          <Zap className="mr-2 text-purple-600" size={28} />
          Liquidation (Earn 10% Bonus)
        </h2>
        <span className="text-2xl">{isExpanded ? '▼' : '▶'}</span>
      </div>

      {isExpanded && (
        <div className="mt-6">
          <div className="bg-purple-100 border border-purple-300 rounded-lg p-4 mb-6">
            <p className="text-sm text-purple-900">
              💡 <strong>How it works:</strong> Liquidate unhealthy positions (health factor &lt; 1.0) and earn a 10% bonus on the collateral!
              You pay off their debt and receive their collateral + bonus.
            </p>
          </div>

          {/* User Address */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              User Address to Liquidate
            </label>
            <input
              type="text"
              value={userToLiquidate}
              onChange={(e) => setUserToLiquidate(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors font-mono text-sm"
              placeholder="0x..."
            />
            {userHealthFactor !== undefined && (
              <div className="mt-2">
                <p className={`text-sm font-semibold ${isLiquidatable ? 'text-red-600' : 'text-green-600'}`}>
                  Health Factor: {healthFactorValue.toFixed(3)} {isLiquidatable ? '❌ Liquidatable!' : '✅ Healthy'}
                </p>
              </div>
            )}
          </div>

          {/* Collateral Type */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Collateral Type
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setSelectedToken('weth')}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedToken === 'weth'
                    ? 'border-purple-500 bg-purple-100'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-bold">WETH</div>
              </button>
              <button
                onClick={() => setSelectedToken('wbtc')}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedToken === 'wbtc'
                    ? 'border-purple-500 bg-purple-100'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-bold">WBTC</div>
              </button>
            </div>
          </div>

          {/* Debt to Cover */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Debt to Cover (INRC)
            </label>
            <input
              type="number"
              step="0.01"
              value={debtToCover}
              onChange={(e) => setDebtToCover(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="0.00"
            />
          </div>

          {/* Transaction Status */}
          {(approveHash || liquidateHash) && (
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Transaction Status</h4>
              {approveHash && (
                <p className="text-sm text-blue-700">
                  ✅ Approval: <span className="font-mono">{approveHash}</span>
                </p>
              )}
              {liquidateHash && (
                <p className="text-sm text-blue-700">
                  ⚡ Liquidation: <span className="font-mono">{liquidateHash}</span>
                </p>
              )}
            </div>
          )}

          {/* Action Buttons */}
          {needsApproval ? (
            <button
              onClick={handleApprove}
              disabled={isApproving || !debtToCover}
              className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white font-semibold py-4 rounded-lg transition-colors flex items-center justify-center"
            >
              {isApproving ? (
                <>
                  <Loader2 className="animate-spin mr-2" size={20} />
                  Approving...
                </>
              ) : (
                `Approve INRC`
              )}
            </button>
          ) : (
            <button
              onClick={handleLiquidate}
              disabled={isLiquidating || !userToLiquidate || !debtToCover || !isLiquidatable}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-300 text-white font-semibold py-4 rounded-lg transition-all flex items-center justify-center shadow-lg"
            >
              {isLiquidating ? (
                <>
                  <Loader2 className="animate-spin mr-2" size={20} />
                  Liquidating...
                </>
              ) : (
                '⚡ Liquidate & Earn 10% Bonus'
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}


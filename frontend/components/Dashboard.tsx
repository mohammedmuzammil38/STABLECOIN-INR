'use client';

import { useAccount, useReadContract, useChainId } from 'wagmi';
import { CONTRACT_ADDRESSES, INRCENGINE_ABI, INRCOIN_ABI, formatInr, formatToken } from '@/lib/contracts';
import { TrendingUp, Shield, Coins, AlertTriangle } from 'lucide-react';

export function Dashboard() {
  const { address } = useAccount();
  const chainId = useChainId();

  const contractAddresses = CONTRACT_ADDRESSES[chainId as keyof typeof CONTRACT_ADDRESSES] || CONTRACT_ADDRESSES[31337];

  // Read user data
  const { data: accountInfo } = useReadContract({
    address: contractAddresses.inrcEngine as `0x${string}`,
    abi: INRCENGINE_ABI,
    functionName: 'getAccountInformation',
    args: address ? [address] : undefined,
  });

  const { data: healthFactor } = useReadContract({
    address: contractAddresses.inrcEngine as `0x${string}`,
    abi: INRCENGINE_ABI,
    functionName: 'getHealthFactor',
    args: address ? [address] : undefined,
  });

  const { data: inrcBalance } = useReadContract({
    address: contractAddresses.inrcoin as `0x${string}`,
    abi: INRCOIN_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
  });

  const totalInrcMinted = accountInfo ? BigInt(accountInfo[0].toString()) : 0n;
  const collateralValue = accountInfo ? BigInt(accountInfo[1].toString()) : 0n;
  const healthFactorValue = healthFactor ? Number(BigInt(healthFactor.toString())) / 1e18 : 0;
  const inrcBalanceValue = inrcBalance ? BigInt(inrcBalance.toString()) : 0n;

  // Calculate health status
  const getHealthStatus = () => {
    if (healthFactorValue === 0 || healthFactorValue > 10) return { color: 'green', text: 'Excellent', emoji: '💚' };
    if (healthFactorValue >= 2) return { color: 'green', text: 'Healthy', emoji: '✅' };
    if (healthFactorValue >= 1.5) return { color: 'yellow', text: 'Moderate', emoji: '⚠️' };
    if (healthFactorValue >= 1) return { color: 'orange', text: 'At Risk', emoji: '🟠' };
    return { color: 'red', text: 'Liquidatable', emoji: '❌' };
  };

  const healthStatus = getHealthStatus();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* INRC Balance */}
      <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <Coins className="text-orange-500" size={32} />
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Balance</span>
        </div>
        <h3 className="text-gray-600 text-sm mb-1">INRC Balance</h3>
        <p className="text-3xl font-bold text-gray-900">
          {formatInr(inrcBalanceValue)}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {formatToken(inrcBalanceValue)} INRC
        </p>
      </div>

      {/* Collateral Value */}
      <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <Shield className="text-blue-500" size={32} />
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Collateral</span>
        </div>
        <h3 className="text-gray-600 text-sm mb-1">Total Collateral</h3>
        <p className="text-3xl font-bold text-gray-900">
          {formatInr(collateralValue)}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Backing your INRC
        </p>
      </div>

      {/* Minted INRC */}
      <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <TrendingUp className="text-green-500" size={32} />
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Debt</span>
        </div>
        <h3 className="text-gray-600 text-sm mb-1">Minted INRC</h3>
        <p className="text-3xl font-bold text-gray-900">
          {formatInr(totalInrcMinted)}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {formatToken(totalInrcMinted)} INRC debt
        </p>
      </div>

      {/* Health Factor */}
      <div className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-2 ${
        healthStatus.color === 'green' ? 'border-green-200' : 
        healthStatus.color === 'yellow' ? 'border-yellow-200' : 
        healthStatus.color === 'orange' ? 'border-orange-200' : 
        'border-red-200'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <AlertTriangle className={`${
            healthStatus.color === 'green' ? 'text-green-500' : 
            healthStatus.color === 'yellow' ? 'text-yellow-500' : 
            healthStatus.color === 'orange' ? 'text-orange-500' : 
            'text-red-500'
          }`} size={32} />
          <span className={`text-xs px-2 py-1 rounded font-semibold ${
            healthStatus.color === 'green' ? 'bg-green-100 text-green-700' : 
            healthStatus.color === 'yellow' ? 'bg-yellow-100 text-yellow-700' : 
            healthStatus.color === 'orange' ? 'bg-orange-100 text-orange-700' : 
            'bg-red-100 text-red-700'
          }`}>
            {healthStatus.text}
          </span>
        </div>
        <h3 className="text-gray-600 text-sm mb-1">Health Factor {healthStatus.emoji}</h3>
        <p className="text-3xl font-bold text-gray-900">
          {healthFactorValue === 0 || healthFactorValue > 100 ? '∞' : healthFactorValue.toFixed(2)}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {healthFactorValue < 1 && healthFactorValue > 0 ? '⚠️ Below minimum!' : 'Keep above 1.0'}
        </p>
      </div>

      {/* Warning Banner */}
      {healthFactorValue < 1.5 && healthFactorValue > 0 && totalInrcMinted > 0n && (
        <div className="col-span-full bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-start space-x-3">
          <AlertTriangle className="text-red-500 flex-shrink-0 mt-1" size={24} />
          <div>
            <h4 className="font-semibold text-red-900 mb-1">Warning: Low Health Factor!</h4>
            <p className="text-sm text-red-700">
              Your position is at risk of liquidation. Add more collateral or burn some INRC to improve your health factor.
              {healthFactorValue < 1 && <span className="font-bold"> You can be liquidated right now!</span>}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}


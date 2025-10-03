'use client';

import { useAccount, useConnect, useDisconnect, useChainId } from 'wagmi';
import { Wallet, LogOut, AlertCircle } from 'lucide-react';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();

  const getNetworkName = () => {
    switch (chainId) {
      case 31337: return 'Localhost';
      case 11155111: return 'Sepolia';
      case 1: return 'Mainnet';
      default: return 'Unknown';
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="text-3xl">🇮🇳</div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">INRCoin</h1>
              <p className="text-xs text-gray-500">Decentralized INR Stablecoin</p>
            </div>
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-4">
            {isConnected && chainId && (
              <div className="hidden md:flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${chainId === 31337 ? 'bg-yellow-500' : 'bg-green-500'} animate-pulse`}></div>
                <span className="text-sm font-medium">{getNetworkName()}</span>
              </div>
            )}

            {isConnected && address ? (
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-orange-500 to-green-500 text-white px-6 py-2 rounded-lg font-medium">
                  {`${address.slice(0, 6)}...${address.slice(-4)}`}
                </div>
                <button
                  onClick={() => disconnect()}
                  className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                  title="Disconnect"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => connect({ connector: connectors[0] })}
                className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl"
              >
                <Wallet size={20} />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>
        </div>

        {/* Warning for non-localhost */}
        {isConnected && chainId && chainId !== 31337 && (
          <div className="mt-4 flex items-center space-x-2 bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-2 rounded-lg">
            <AlertCircle size={18} />
            <p className="text-sm">
              <strong>Note:</strong> Update contract addresses in <code>lib/contracts.ts</code> for this network
            </p>
          </div>
        )}
      </div>
    </header>
  );
}


'use client';

import { Header } from '@/components/Header';
import { Dashboard } from '@/components/Dashboard';
import { DepositMintForm } from '@/components/DepositMintForm';
import { RedeemBurnForm } from '@/components/RedeemBurnForm';
import { LiquidateForm } from '@/components/LiquidateForm';
import { useAccount } from 'wagmi';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-float">
          <div className="inline-block mb-4">
            <span className="text-6xl">🇮🇳</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
            INRCoin Protocol
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-2">
            India's Decentralized Stablecoin
          </p>
          <p className="text-lg text-gray-600">
            <span className="font-semibold text-orange-600">1 INRC</span> = 
            <span className="font-semibold text-green-600"> ₹1 Indian Rupee</span>
          </p>
        </div>

        {isConnected ? (
          <>
            {/* Dashboard */}
            <Dashboard />

            {/* Action Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
              <DepositMintForm />
              <RedeemBurnForm />
            </div>

            {/* Liquidation Form */}
            <div className="mt-8">
              <LiquidateForm />
            </div>
          </>
        ) : (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="text-6xl mb-6">🔗</div>
            <h2 className="text-3xl font-bold mb-4">Connect Your Wallet</h2>
            <p className="text-gray-600 mb-6">
              Connect your wallet to start minting INRC, depositing collateral, and participating in the protocol.
            </p>
            <div className="bg-gradient-to-r from-orange-100 to-green-100 rounded-xl p-6">
              <h3 className="font-semibold mb-3">How It Works:</h3>
              <ol className="text-left space-y-2">
                <li className="flex items-start">
                  <span className="text-orange-600 font-bold mr-2">1.</span>
                  <span>Deposit WETH or WBTC as collateral</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 font-bold mr-2">2.</span>
                  <span>Mint INRC (up to 50% of your collateral value)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 font-bold mr-2">3.</span>
                  <span>Maintain health factor above 1.0 to avoid liquidation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold mr-2">4.</span>
                  <span>Earn 10% bonus by liquidating unhealthy positions</span>
                </li>
              </ol>
            </div>
          </div>
        )}

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-3">🔒</div>
            <h3 className="text-xl font-bold mb-2">200% Collateralized</h3>
            <p className="text-gray-600">
              Every INRC is backed by at least 200% worth of crypto collateral for maximum security.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="text-xl font-bold mb-2">Algorithmic Stability</h3>
            <p className="text-gray-600">
              Smart contract-enforced collateralization ensures the ₹1 peg is maintained.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-3">🌐</div>
            <h3 className="text-xl font-bold mb-2">Fully Decentralized</h3>
            <p className="text-gray-600">
              No central authority. All operations are trustless and on-chain.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p className="mb-2">
            Built with ❤️ for India's DeFi Future 🇮🇳
          </p>
          <p className="text-sm">
            ⚠️ This is experimental software. Use at your own risk. Always maintain healthy collateralization ratios.
          </p>
        </div>
      </footer>
    </div>
  );
}


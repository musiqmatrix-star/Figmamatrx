import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { Music, Wallet } from 'lucide-react';

const Layout = ({ children }) => {
  const location = useLocation();
  const { connected } = useWallet();

  return (
    <div className="relative z-10 min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group" data-testid="logo-link">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-heading font-bold text-gradient">SonicVault</span>
          </Link>

          <div className="flex items-center gap-8">
            <Link
              to="/marketplace"
              className={`text-lg font-body transition-colors ${
                location.pathname === '/marketplace'
                  ? 'text-white'
                  : 'text-text-secondary hover:text-white'
              }`}
              data-testid="marketplace-nav-link"
            >
              Marketplace
            </Link>
            
            <div data-testid="wallet-button-container">
              <WalletMultiButton
                style={{
                  background: connected ? 'linear-gradient(135deg, #D900FF, #FF00CC)' : 'transparent',
                  border: connected ? 'none' : '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '9999px',
                  padding: '0.75rem 1.5rem',
                  fontFamily: 'Space Grotesk',
                  fontWeight: 'bold',
                }}
              />
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {children}
      </main>

      <footer className="relative z-10 mt-32 border-t border-white/10 glass-card">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Music className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-heading font-bold text-gradient">SonicVault</span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                The premier marketplace for music NFTs and tokenized royalty assets on Solana.
              </p>
            </div>

            <div>
              <h3 className="text-white font-heading font-bold mb-4">Quick Links</h3>
              <div className="flex flex-col gap-2">
                <Link to="/marketplace" className="text-text-secondary hover:text-white transition-colors text-sm">
                  Browse Marketplace
                </Link>
                <a href="#featured" className="text-text-secondary hover:text-white transition-colors text-sm">
                  Featured Drops
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-heading font-bold mb-4">Blockchain</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Built on Solana for lightning-fast transactions and minimal gas fees.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 text-center text-text-muted text-sm">
            © 2026 SonicVault. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
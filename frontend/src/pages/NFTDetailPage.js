import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useWallet } from '@solana/wallet-adapter-react';
import axios from 'axios';
import { toast } from 'sonner';
import { ArrowLeft, Wallet, CreditCard, CheckCircle } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { AudioPlayer } from '../components/AudioPlayer';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const NFTDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { publicKey, connected } = useWallet();
  const [nft, setNft] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('crypto');
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    const fetchNFT = async () => {
      try {
        const response = await axios.get(`${API}/nfts/${id}`);
        setNft(response.data);
      } catch (error) {
        console.error('Error fetching NFT:', error);
        toast.error('Failed to load NFT');
      } finally {
        setLoading(false);
      }
    };

    fetchNFT();
  }, [id]);

  const handleCryptoPurchase = async () => {
    if (!connected) {
      toast.error('Please connect your wallet first');
      return;
    }

    setPurchasing(true);
    try {
      await axios.post(`${API}/wallet/simulate-transaction`, {
        nft_id: nft.id,
        buyer_wallet: publicKey.toBase58(),
        seller_wallet: nft.artist_id,
        amount: nft.price,
        transaction_type: 'purchase',
      });

      await axios.post(`${API}/transactions`, {
        nft_id: nft.id,
        buyer_wallet: publicKey.toBase58(),
        seller_wallet: nft.artist_id,
        amount: nft.price,
        transaction_type: 'purchase',
      });

      toast.success('NFT purchased successfully! (Mock transaction)');
      setTimeout(() => {
        navigate('/marketplace');
      }, 2000);
    } catch (error) {
      console.error('Purchase error:', error);
      toast.error('Failed to complete purchase');
    } finally {
      setPurchasing(false);
    }
  };

  const handleFiatPurchase = async () => {
    setPurchasing(true);
    try {
      const originUrl = window.location.origin;
      const response = await axios.post(`${API}/checkout/session`, {
        nft_id: nft.id,
        origin_url: originUrl,
      });

      window.location.href = response.data.url;
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to create checkout session');
      setPurchasing(false);
    }
  };

  const handlePurchase = () => {
    if (paymentMethod === 'crypto') {
      handleCryptoPurchase();
    } else {
      handleFiatPurchase();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="glass-card rounded-2xl h-96 shimmer" />
        </div>
      </div>
    );
  }

  if (!nft) {
    return (
      <div className="min-h-screen py-12 flex items-center justify-center">
        <p className="text-2xl text-text-secondary">NFT not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Link
          to="/marketplace"
          className="inline-flex items-center gap-2 text-text-secondary hover:text-white transition-colors mb-8"
          data-testid="back-to-marketplace-link"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Marketplace
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="aspect-square overflow-hidden rounded-3xl mb-6 relative border border-white/10 shadow-neon">
              <img
                src={nft.image_url}
                alt={nft.title}
                className="w-full h-full object-cover"
              />
              {nft.is_tokenized && (
                <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-accent-lime/90 text-background text-sm font-bold uppercase">
                  Tokenized Asset
                </div>
              )}
            </div>

            <AudioPlayer
              audioUrl={nft.audio_url}
              title={nft.title}
              artist={nft.artist_name}
            />
          </div>

          <div>
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl font-black font-heading tracking-tight mb-4">
                {nft.title}
              </h1>
              <Link
                to={`/artist/${nft.artist_id}`}
                className="text-xl text-text-secondary hover:text-secondary transition-colors"
                data-testid="artist-link"
              >
                by {nft.artist_name}
              </Link>
            </div>

            <GlassCard className="mb-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-sm text-text-muted uppercase tracking-wider mb-2">Price</div>
                  <div className="text-3xl font-bold text-gradient">{nft.price} SOL</div>
                  <div className="text-sm text-text-secondary mt-1">≈ ${(nft.price * 20).toFixed(2)} USD</div>
                </div>
                <div>
                  <div className="text-sm text-text-muted uppercase tracking-wider mb-2">Royalty</div>
                  <div className="text-3xl font-bold text-secondary">{nft.royalty_percentage}%</div>
                  <div className="text-sm text-text-secondary mt-1">per resale</div>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="mb-6">
              <h3 className="text-lg font-bold text-white mb-3">Description</h3>
              <p className="text-text-secondary leading-relaxed">{nft.description}</p>
            </GlassCard>

            <GlassCard className="mb-6">
              <h3 className="text-lg font-bold text-white mb-4">Payment Method</h3>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <button
                  onClick={() => setPaymentMethod('crypto')}
                  className={`p-4 rounded-xl border transition-all ${
                    paymentMethod === 'crypto'
                      ? 'border-primary bg-primary/10 text-white'
                      : 'border-white/10 bg-white/5 text-text-secondary hover:border-white/20'
                  }`}
                  data-testid="crypto-payment-button"
                >
                  <Wallet className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm font-semibold">Crypto</div>
                </button>
                <button
                  onClick={() => setPaymentMethod('fiat')}
                  className={`p-4 rounded-xl border transition-all ${
                    paymentMethod === 'fiat'
                      ? 'border-primary bg-primary/10 text-white'
                      : 'border-white/10 bg-white/5 text-text-secondary hover:border-white/20'
                  }`}
                  data-testid="fiat-payment-button"
                >
                  <CreditCard className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm font-semibold">Card</div>
                </button>
              </div>

              <button
                onClick={handlePurchase}
                disabled={purchasing || (paymentMethod === 'crypto' && !connected)}
                className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                data-testid="purchase-nft-button"
              >
                {purchasing ? (
                  'Processing...'
                ) : paymentMethod === 'crypto' && !connected ? (
                  'Connect Wallet First'
                ) : (
                  <>
                    {paymentMethod === 'crypto' ? <Wallet className="w-5 h-5" /> : <CreditCard className="w-5 h-5" />}
                    Purchase for {nft.price} SOL
                  </>
                )}
              </button>
            </GlassCard>

            <GlassCard hover={false}>
              <h3 className="text-lg font-bold text-white mb-3">Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-muted">Category</span>
                  <span className="text-white capitalize">{nft.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Type</span>
                  <span className="text-white">{nft.is_tokenized ? 'Tokenized Asset' : 'Standard NFT'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Blockchain</span>
                  <span className="text-white">Solana</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NFTDetailPage;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Sparkles, TrendingUp, Music2, ArrowRight } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [featuredNFTs, setFeaturedNFTs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNFTs = async () => {
      try {
        const response = await axios.get(`${API}/nfts`);
        setFeaturedNFTs(response.data.slice(0, 3));
      } catch (error) {
        console.error('Error fetching NFTs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNFTs();
  }, []);

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="col-span-1 lg:col-span-7 flex flex-col gap-8 z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 w-fit">
                <Sparkles className="w-4 h-4 text-secondary" />
                <span className="text-sm text-text-secondary font-mono">POWERED BY SOLANA</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-black font-heading tracking-tighter leading-none">
                Own The <span className="text-gradient">Future</span> of Music
              </h1>

              <p className="text-lg md:text-xl font-medium leading-relaxed text-text-secondary max-w-xl">
                Trade music NFTs and tokenized royalty assets on the blockchain. Low fees, instant transactions, and direct artist support.
              </p>

              <div className="flex items-center gap-4">
                <Link
                  to="/marketplace"
                  className="btn-primary inline-flex items-center gap-2"
                  data-testid="explore-marketplace-button"
                >
                  Explore Marketplace
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="#featured"
                  className="btn-secondary"
                  data-testid="view-drops-button"
                >
                  View Drops
                </a>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <div className="text-3xl font-bold text-gradient mb-1">500+</div>
                  <div className="text-sm text-text-muted uppercase tracking-wider">NFTs Listed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gradient mb-1">50+</div>
                  <div className="text-sm text-text-muted uppercase tracking-wider">Artists</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gradient mb-1">$2M+</div>
                  <div className="text-sm text-text-muted uppercase tracking-wider">Volume</div>
                </div>
              </div>
            </div>

            <div className="col-span-1 lg:col-span-5 relative h-full flex items-center justify-center">
              <div className="relative w-full aspect-square max-w-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse-glow" />
                <img
                  src="https://images.unsplash.com/photo-1531113165519-5eb0816d7e02?crop=entropy&cs=srgb&fm=jpg&q=85"
                  alt="Concert"
                  className="relative z-10 w-full h-full object-cover rounded-3xl border border-white/10 shadow-neon"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="py-24 md:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold font-heading tracking-tight mb-2">
                Featured Drops
              </h2>
              <p className="text-text-secondary text-lg">Exclusive music NFTs from top artists</p>
            </div>
            <Link
              to="/marketplace"
              className="text-secondary hover:text-secondary-hover transition-colors font-semibold flex items-center gap-2"
              data-testid="view-all-link"
            >
              View All
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass-card rounded-2xl h-96 shimmer" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredNFTs.map((nft) => (
                <Link
                  key={nft.id}
                  to={`/nft/${nft.id}`}
                  className="group"
                  data-testid={`nft-card-${nft.id}`}
                >
                  <GlassCard className="overflow-hidden">
                    <div className="aspect-square overflow-hidden rounded-xl mb-4 relative">
                      <img
                        src={nft.image_url}
                        alt={nft.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {nft.is_tokenized && (
                        <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-accent-lime/90 text-background text-xs font-bold uppercase">
                          Tokenized
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gradient transition-colors">
                      {nft.title}
                    </h3>
                    <p className="text-text-secondary text-sm mb-4">{nft.artist_name}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Price</div>
                        <div className="text-lg font-bold text-gradient">{nft.price} SOL</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Royalty</div>
                        <div className="text-sm font-semibold text-secondary">{nft.royalty_percentage}%</div>
                      </div>
                    </div>
                  </GlassCard>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-24 md:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading tracking-tight mb-4">
              Why <span className="text-gradient">SonicVault</span>?
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              The future of music ownership is here. Built on Solana for speed and affordability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard hover={false} className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Low Gas Fees</h3>
              <p className="text-text-secondary leading-relaxed">
                Built on Solana with minimal transaction costs. Keep more of your earnings.
              </p>
            </GlassCard>

            <GlassCard hover={false} className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-accent-lime flex items-center justify-center mx-auto mb-6">
                <Music2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Royalty Streams</h3>
              <p className="text-text-secondary leading-relaxed">
                Earn ongoing royalties from music you own. Tokenized assets with real value.
              </p>
            </GlassCard>

            <GlassCard hover={false} className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-violet to-primary flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Instant Trading</h3>
              <p className="text-text-secondary leading-relaxed">
                Lightning-fast transactions. Buy, sell, and trade music NFTs in seconds.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
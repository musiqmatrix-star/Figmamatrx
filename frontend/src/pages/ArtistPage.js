import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Music } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ArtistPage = () => {
  const { id } = useParams();
  const [artist, setArtist] = useState(null);
  const [nfts, setNfts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [artistRes, nftsRes] = await Promise.all([
          axios.get(`${API}/artists/${id}`),
          axios.get(`${API}/nfts`),
        ]);
        setArtist(artistRes.data);
        const artistNfts = nftsRes.data.filter((nft) => nft.artist_id === id);
        setNfts(artistNfts);
      } catch (error) {
        console.error('Error fetching artist data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="glass-card rounded-2xl h-96 shimmer" />
        </div>
      </div>
    );
  }

  if (!artist) {
    return (
      <div className="min-h-screen py-12 flex items-center justify-center">
        <p className="text-2xl text-text-secondary">Artist not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Link
          to="/marketplace"
          className="inline-flex items-center gap-2 text-text-secondary hover:text-white transition-colors mb-8"
          data-testid="back-link"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="aspect-square overflow-hidden rounded-3xl mb-6 border border-white/10 shadow-neon">
              <img
                src={artist.image_url}
                alt={artist.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h1 className="text-5xl md:text-6xl font-black font-heading tracking-tight mb-6">
              {artist.name}
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
              <GlassCard hover={false}>
                <div className="text-sm text-text-muted uppercase tracking-wider mb-1">Total NFTs</div>
                <div className="text-2xl font-bold text-gradient">{nfts.length}</div>
              </GlassCard>
              <GlassCard hover={false}>
                <div className="text-sm text-text-muted uppercase tracking-wider mb-1">Wallet</div>
                <div className="text-sm font-mono text-white truncate">
                  {artist.wallet_address ? `${artist.wallet_address.slice(0, 8)}...` : 'Not connected'}
                </div>
              </GlassCard>
            </div>

            <GlassCard hover={false} className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-4">About</h2>
              <p className="text-text-secondary leading-relaxed">{artist.bio}</p>
            </GlassCard>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold font-heading mb-8 flex items-center gap-3">
            <Music className="w-8 h-8 text-primary" />
            Collections
          </h2>

          {nfts.length === 0 ? (
            <GlassCard hover={false} className="text-center py-12">
              <p className="text-text-secondary">No NFTs available yet</p>
            </GlassCard>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {nfts.map((nft) => (
                <Link
                  key={nft.id}
                  to={`/nft/${nft.id}`}
                  className="group"
                  data-testid={`artist-nft-card-${nft.id}`}
                >
                  <GlassCard className="overflow-hidden h-full">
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
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-gradient transition-colors line-clamp-1">
                      {nft.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Price</div>
                        <div className="text-base font-bold text-gradient">{nft.price} SOL</div>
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
      </div>
    </div>
  );
};

export default ArtistPage;
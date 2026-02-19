import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, SlidersHorizontal } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const MarketplacePage = () => {
  const [nfts, setNfts] = useState([]);
  const [filteredNfts, setFilteredNfts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    const fetchNFTs = async () => {
      try {
        const response = await axios.get(`${API}/nfts`);
        setNfts(response.data);
        setFilteredNfts(response.data);
      } catch (error) {
        console.error('Error fetching NFTs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNFTs();
  }, []);

  useEffect(() => {
    let filtered = nfts;

    if (searchQuery) {
      filtered = filtered.filter(
        (nft) =>
          nft.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          nft.artist_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (categoryFilter !== 'all') {
      if (categoryFilter === 'tokenized') {
        filtered = filtered.filter((nft) => nft.is_tokenized);
      } else {
        filtered = filtered.filter((nft) => nft.category === categoryFilter);
      }
    }

    setFilteredNfts(filtered);
  }, [searchQuery, categoryFilter, nfts]);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-black font-heading tracking-tighter mb-4">
            Music <span className="text-gradient">Marketplace</span>
          </h1>
          <p className="text-lg text-text-secondary">
            Discover and collect exclusive music NFTs and tokenized royalty assets
          </p>
        </div>

        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="text"
              placeholder="Search by title or artist..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              data-testid="search-input"
            />
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal className="w-5 h-5 text-text-muted" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
              data-testid="category-filter"
            >
              <option value="all">All Categories</option>
              <option value="music">Music</option>
              <option value="tokenized">Tokenized Assets</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="glass-card rounded-2xl h-96 shimmer" />
            ))}
          </div>
        ) : filteredNfts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-text-secondary">No NFTs found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredNfts.map((nft) => (
              <Link
                key={nft.id}
                to={`/nft/${nft.id}`}
                className="group"
                data-testid={`marketplace-nft-card-${nft.id}`}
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
                  <p className="text-text-secondary text-sm mb-4 line-clamp-1">{nft.artist_name}</p>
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
  );
};

export default MarketplacePage;
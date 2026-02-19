import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SolanaProvider } from './providers/SolanaProvider';
import { Toaster } from './components/ui/sonner';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import MarketplacePage from './pages/MarketplacePage';
import NFTDetailPage from './pages/NFTDetailPage';
import ArtistPage from './pages/ArtistPage';
import SuccessPage from './pages/SuccessPage';
import './App.css';

function App() {
  return (
    <SolanaProvider>
      <BrowserRouter>
        <div className="App">
          <div className="radial-glow" />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/marketplace" element={<MarketplacePage />} />
              <Route path="/nft/:id" element={<NFTDetailPage />} />
              <Route path="/artist/:id" element={<ArtistPage />} />
              <Route path="/success" element={<SuccessPage />} />
            </Routes>
          </Layout>
          <Toaster position="top-center" />
        </div>
      </BrowserRouter>
    </SolanaProvider>
  );
}

export default App;
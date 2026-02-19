# Musiq Matrix - with Tokenized Assets Marketplace

A futuristic music tech dashboard with integrated NFT marketplace for tokenized music assets.

## Features

### Original Musiq Matrix Dashboard
- Cyberpunk-themed music tech interface
- Digital Assets management
- Light/Shadow Keys control
- Vibe Blender and Lore integration
- Video Transmissions

### NEW: Tokenized Assets Marketplace (SonicVault)
- 🎵 Browse music NFTs and tokenized royalty assets
- 🔊 Stream audio previews before purchase
- 💳 Dual payment: Crypto (Solana) + Fiat (Stripe)
- 🎨 Vibrant neon design with glass-morphism effects
- 👛 Wallet integration (Phantom, Solflare)
- 👤 Artist profiles and collections
- 🎯 Complete purchase flow with payment confirmation

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+ (for backend)
- MongoDB (running locally)

### Installation

```bash
# Install frontend dependencies
npm install

# Set up environment variables
cp .env.example .env
```

### Running the Application

#### Terminal 1 - Backend API
```bash
cd /path/to/backend
pip install -r requirements.txt
python seed_data.py  # First time only
uvicorn server:app --reload --port 8001
```

#### Terminal 2 - Frontend
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Project Structure

```
src/
├── app/
│   ├── App.tsx                  # Main app with routing
│   ├── components/              # Shared UI components
│   └── marketplace/             # NFT Marketplace module
│       ├── pages/               # Marketplace pages
│       ├── components/          # Marketplace components
│       ├── providers/           # Solana wallet provider
│       ├── types/               # TypeScript interfaces
│       └── styles/              # Marketplace styles
├── styles/                      # Global styles
└── main.tsx                     # App entry point
```

## Navigation

- **Dashboard** - Main Musiq Matrix interface
- **Archives** - (Coming soon)
- **Neural Net** - (Coming soon)
- **Tokenized Assets** - NFT Marketplace 🆕
- **System** - Settings

## Marketplace Routes

- `/marketplace` - Browse all NFTs
- `/marketplace/nft/:id` - NFT detail with audio player
- `/marketplace/artist/:id` - Artist profile page
- `/marketplace/success` - Payment confirmation

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite
- Tailwind CSS 4
- Radix UI
- Solana Wallet Adapters
- Lucide Icons

### Backend (Separate Service)
- FastAPI
- MongoDB
- Solana Web3.js
- Stripe Payments

## Configuration

Edit `.env` to configure:
- `VITE_API_BASE_URL` - Backend API endpoint
- `VITE_SOLANA_NETWORK` - Solana network (devnet/mainnet)

## Development

### Building
```bash
npm run build
```

### Backend API Documentation
Once backend is running, visit `http://localhost:8001/docs` for interactive API docs.

## Integration Guide

See [MARKETPLACE_INTEGRATION.md](./MARKETPLACE_INTEGRATION.md) for detailed integration documentation.

## License

Private - All Rights Reserved

## Credits

- Original Design: Figma export from Musiq Matrix
- NFT Marketplace: SonicVault integration
- Built with Emergent Agent Platform
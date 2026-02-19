export interface NFT {
  id: string;
  title: string;
  artist_id: string;
  artist_name: string;
  description: string;
  price: number;
  royalty_percentage: number;
  image_url: string;
  audio_url: string;
  created_at: string;
  category: string;
  is_tokenized: boolean;
}

export interface Artist {
  id: string;
  name: string;
  bio: string;
  image_url: string;
  wallet_address?: string;
  total_nfts: number;
  created_at: string;
}

export interface Transaction {
  id: string;
  nft_id: string;
  buyer_wallet: string;
  seller_wallet: string;
  amount: number;
  transaction_type: string;
  transaction_hash?: string;
  status: string;
  created_at: string;
}

export interface WalletInfo {
  address: string;
  balance: number;
  connected: boolean;
}

export interface CheckoutSession {
  url: string;
  session_id: string;
}

export interface PaymentStatus {
  status: string;
  payment_status: string;
  amount_total: number;
  currency: string;
  metadata: Record<string, any>;
}
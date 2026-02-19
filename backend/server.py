from fastapi import FastAPI, APIRouter, HTTPException, Request, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict
import uuid
from datetime import datetime, timezone
from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionResponse, CheckoutStatusResponse, CheckoutSessionRequest
import hashlib
import time

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

stripe_api_key = os.environ.get('STRIPE_API_KEY')

class NFT(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    artist_id: str
    artist_name: str
    description: str
    price: float
    royalty_percentage: float
    image_url: str
    audio_url: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    category: str = "music"
    is_tokenized: bool = False

class NFTCreate(BaseModel):
    title: str
    artist_id: str
    artist_name: str
    description: str
    price: float
    royalty_percentage: float
    image_url: str
    audio_url: str
    category: str = "music"
    is_tokenized: bool = False

class Artist(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    bio: str
    image_url: str
    wallet_address: Optional[str] = None
    total_nfts: int = 0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ArtistCreate(BaseModel):
    name: str
    bio: str
    image_url: str
    wallet_address: Optional[str] = None

class Transaction(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nft_id: str
    buyer_wallet: str
    seller_wallet: str
    amount: float
    transaction_type: str
    transaction_hash: Optional[str] = None
    status: str = "pending"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TransactionCreate(BaseModel):
    nft_id: str
    buyer_wallet: str
    seller_wallet: str
    amount: float
    transaction_type: str

class WalletConnectRequest(BaseModel):
    address: str

class WalletInfo(BaseModel):
    address: str
    balance: float
    connected: bool

class PaymentTransaction(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    nft_id: str
    amount: float
    currency: str = "usd"
    payment_status: str = "pending"
    status: str = "initiated"
    metadata: Optional[Dict] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CheckoutRequest(BaseModel):
    nft_id: str
    origin_url: str

mock_wallets = {}

@api_router.get("/")
async def root():
    return {"message": "SonicVault API"}

@api_router.get("/nfts", response_model=List[NFT])
async def get_nfts():
    nfts = await db.nfts.find({}, {"_id": 0}).to_list(1000)
    for nft in nfts:
        if isinstance(nft.get('created_at'), str):
            nft['created_at'] = datetime.fromisoformat(nft['created_at'])
    return nfts

@api_router.get("/nfts/{nft_id}", response_model=NFT)
async def get_nft(nft_id: str):
    nft = await db.nfts.find_one({"id": nft_id}, {"_id": 0})
    if not nft:
        raise HTTPException(status_code=404, detail="NFT not found")
    if isinstance(nft.get('created_at'), str):
        nft['created_at'] = datetime.fromisoformat(nft['created_at'])
    return nft

@api_router.post("/nfts", response_model=NFT)
async def create_nft(nft_input: NFTCreate):
    nft_dict = nft_input.model_dump()
    nft_obj = NFT(**nft_dict)
    doc = nft_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.nfts.insert_one(doc)
    return nft_obj

@api_router.get("/artists", response_model=List[Artist])
async def get_artists():
    artists = await db.artists.find({}, {"_id": 0}).to_list(1000)
    for artist in artists:
        if isinstance(artist.get('created_at'), str):
            artist['created_at'] = datetime.fromisoformat(artist['created_at'])
    return artists

@api_router.get("/artists/{artist_id}", response_model=Artist)
async def get_artist(artist_id: str):
    artist = await db.artists.find_one({"id": artist_id}, {"_id": 0})
    if not artist:
        raise HTTPException(status_code=404, detail="Artist not found")
    if isinstance(artist.get('created_at'), str):
        artist['created_at'] = datetime.fromisoformat(artist['created_at'])
    return artist

@api_router.post("/artists", response_model=Artist)
async def create_artist(artist_input: ArtistCreate):
    artist_dict = artist_input.model_dump()
    artist_obj = Artist(**artist_dict)
    doc = artist_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.artists.insert_one(doc)
    return artist_obj

@api_router.get("/transactions", response_model=List[Transaction])
async def get_transactions():
    transactions = await db.transactions.find({}, {"_id": 0}).to_list(1000)
    for tx in transactions:
        if isinstance(tx.get('created_at'), str):
            tx['created_at'] = datetime.fromisoformat(tx['created_at'])
    return transactions

@api_router.post("/transactions", response_model=Transaction)
async def create_transaction(tx_input: TransactionCreate):
    tx_dict = tx_input.model_dump()
    tx_obj = Transaction(**tx_dict)
    doc = tx_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.transactions.insert_one(doc)
    return tx_obj

@api_router.post("/wallet/connect")
async def connect_wallet(wallet_req: WalletConnectRequest):
    address = wallet_req.address
    if address not in mock_wallets:
        mock_wallets[address] = {
            "address": address,
            "balance": 25.5,
            "connected": True
        }
    return {"status": "connected", "wallet": mock_wallets[address]}

@api_router.get("/wallet/{address}")
async def get_wallet(address: str):
    if address in mock_wallets:
        return mock_wallets[address]
    return {"address": address, "balance": 0.0, "connected": False}

@api_router.post("/wallet/simulate-transaction")
async def simulate_transaction(tx: TransactionCreate):
    mock_sig = hashlib.sha256(
        f"{tx.buyer_wallet}{tx.seller_wallet}{time.time()}".encode()
    ).hexdigest()[:44]
    return {
        "simulation_status": "success",
        "signature": mock_sig,
        "would_succeed": True
    }

@api_router.post("/checkout/session")
async def create_checkout_session(request: Request, checkout_req: CheckoutRequest):
    nft = await db.nfts.find_one({"id": checkout_req.nft_id}, {"_id": 0})
    if not nft:
        raise HTTPException(status_code=404, detail="NFT not found")
    
    amount = float(nft['price'])
    origin_url = checkout_req.origin_url
    
    success_url = f"{origin_url}/success?session_id={{{{CHECKOUT_SESSION_ID}}}}"
    cancel_url = f"{origin_url}/marketplace"
    
    host_url = str(request.base_url).rstrip('/')
    webhook_url = f"{host_url}/api/webhook/stripe"
    
    stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url=webhook_url)
    
    checkout_request = CheckoutSessionRequest(
        amount=amount,
        currency="usd",
        success_url=success_url,
        cancel_url=cancel_url,
        metadata={
            "nft_id": checkout_req.nft_id,
            "nft_title": nft.get('title', ''),
            "source": "sonicvault"
        }
    )
    
    session = await stripe_checkout.create_checkout_session(checkout_request)
    
    payment_tx = PaymentTransaction(
        session_id=session.session_id,
        nft_id=checkout_req.nft_id,
        amount=amount,
        currency="usd",
        payment_status="pending",
        status="initiated",
        metadata=checkout_request.metadata
    )
    
    doc = payment_tx.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    await db.payment_transactions.insert_one(doc)
    
    return {"url": session.url, "session_id": session.session_id}

@api_router.get("/checkout/status/{session_id}")
async def get_checkout_status(session_id: str, request: Request):
    payment_tx = await db.payment_transactions.find_one({"session_id": session_id}, {"_id": 0})
    if not payment_tx:
        raise HTTPException(status_code=404, detail="Payment transaction not found")
    
    host_url = str(request.base_url).rstrip('/')
    webhook_url = f"{host_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url=webhook_url)
    
    status_response = await stripe_checkout.get_checkout_status(session_id)
    
    if status_response.payment_status == "paid" and payment_tx['payment_status'] != "paid":
        await db.payment_transactions.update_one(
            {"session_id": session_id},
            {"$set": {
                "payment_status": "paid",
                "status": "completed",
                "updated_at": datetime.now(timezone.utc).isoformat()
            }}
        )
    
    return {
        "status": status_response.status,
        "payment_status": status_response.payment_status,
        "amount_total": status_response.amount_total,
        "currency": status_response.currency,
        "metadata": status_response.metadata
    }

@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    body = await request.body()
    signature = request.headers.get("Stripe-Signature")
    
    host_url = str(request.base_url).rstrip('/')
    webhook_url = f"{host_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url=webhook_url)
    
    try:
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        if webhook_response.payment_status == "paid":
            await db.payment_transactions.update_one(
                {"session_id": webhook_response.session_id},
                {"$set": {
                    "payment_status": "paid",
                    "status": "completed",
                    "updated_at": datetime.now(timezone.utc).isoformat()
                }}
            )
        
        return {"status": "success", "event_type": webhook_response.event_type}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
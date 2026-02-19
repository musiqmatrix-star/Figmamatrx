import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

artists_data = [
    {
        "id": str(uuid.uuid4()),
        "name": "Neon Pulse",
        "bio": "Electronic music producer crafting immersive soundscapes with cutting-edge synthesis. Known for genre-bending tracks that merge techno, ambient, and experimental elements.",
        "image_url": "https://images.unsplash.com/photo-1721323960623-fdae1ec6c644?crop=entropy&cs=srgb&fm=jpg&q=85",
        "wallet_address": "NeonPulse7xK4v8mQ9Y2tL5wX3jN6pR1",
        "total_nfts": 0,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Luna Eclipse",
        "bio": "Indie artist and singer-songwriter creating ethereal melodies and introspective lyrics. Passionate about connecting with listeners through authentic storytelling.",
        "image_url": "https://images.pexels.com/photos/20155968/pexels-photo-20155968.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "wallet_address": "LunaEclipse3vY9mK2pT8wL6xR4jS5nM",
        "total_nfts": 0,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Volt Wave",
        "bio": "High-energy producer specializing in bass-heavy tracks and festival anthems. Creating music that moves crowds and pushes sonic boundaries.",
        "image_url": "https://images.pexels.com/photos/19964128/pexels-photo-19964128.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "wallet_address": "VoltWave8rQ4vT2mL9xK6wY5pN3jS7",
        "total_nfts": 0,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
]

async def seed_database():
    print("Clearing existing data...")
    await db.artists.delete_many({})
    await db.nfts.delete_many({})
    await db.transactions.delete_many({})
    await db.payment_transactions.delete_many({})
    
    print("Inserting artists...")
    await db.artists.insert_many(artists_data)
    
    print("Inserting NFTs...")
    nfts_data = [
        {
            "id": str(uuid.uuid4()),
            "title": "Cosmic Dreams Vol. 1",
            "artist_id": artists_data[0]['id'],
            "artist_name": artists_data[0]['name'],
            "description": "An immersive journey through space and time, featuring lush pads, arpeggiated melodies, and deep sub-bass. This NFT includes full ownership rights and 15% royalties on all future streams.",
            "price": 2.5,
            "royalty_percentage": 15.0,
            "image_url": "https://images.unsplash.com/photo-1767474256408-3db5bcc42eb9?crop=entropy&cs=srgb&fm=jpg&q=85",
            "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "category": "music",
            "is_tokenized": True
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Midnight Synthesis",
            "artist_id": artists_data[0]['id'],
            "artist_name": artists_data[0]['name'],
            "description": "Dark and moody techno track perfect for late-night drives. Features analog synths and hypnotic rhythms that build into an explosive climax.",
            "price": 3.2,
            "royalty_percentage": 12.0,
            "image_url": "https://images.unsplash.com/photo-1621238986077-29ec5bafe661?crop=entropy&cs=srgb&fm=jpg&q=85",
            "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "category": "music",
            "is_tokenized": False
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Ethereal Whispers",
            "artist_id": artists_data[1]['id'],
            "artist_name": artists_data[1]['name'],
            "description": "A hauntingly beautiful ballad featuring delicate piano and vocals. This tokenized asset grants you streaming royalties from all platforms.",
            "price": 1.8,
            "royalty_percentage": 20.0,
            "image_url": "https://images.pexels.com/photos/29390705/pexels-photo-29390705.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
            "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "category": "music",
            "is_tokenized": True
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Starlight Serenade",
            "artist_id": artists_data[1]['id'],
            "artist_name": artists_data[1]['name'],
            "description": "Uplifting indie-pop anthem with soaring melodies and heartfelt lyrics about hope and dreams. Includes acoustic and electronic versions.",
            "price": 2.0,
            "royalty_percentage": 18.0,
            "image_url": "https://images.unsplash.com/photo-1767474256408-3db5bcc42eb9?crop=entropy&cs=srgb&fm=jpg&q=85",
            "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "category": "music",
            "is_tokenized": False
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Thunder Bass Drop",
            "artist_id": artists_data[2]['id'],
            "artist_name": artists_data[2]['name'],
            "description": "Explosive festival banger with massive bass drops and crowd-hyping builds. Perfect for DJs and electronic music enthusiasts.",
            "price": 4.5,
            "royalty_percentage": 10.0,
            "image_url": "https://images.unsplash.com/photo-1621238986077-29ec5bafe661?crop=entropy&cs=srgb&fm=jpg&q=85",
            "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "category": "music",
            "is_tokenized": True
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Electric Dreams",
            "artist_id": artists_data[2]['id'],
            "artist_name": artists_data[2]['name'],
            "description": "High-energy electro track combining retro synths with modern production. This NFT comes with remix stems and exclusive behind-the-scenes content.",
            "price": 3.8,
            "royalty_percentage": 15.0,
            "image_url": "https://images.pexels.com/photos/29390705/pexels-photo-29390705.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
            "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "category": "music",
            "is_tokenized": False
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Ambient Horizons",
            "artist_id": artists_data[0]['id'],
            "artist_name": artists_data[0]['name'],
            "description": "Relaxing ambient composition perfect for meditation and focus. Features evolving textures and natural field recordings.",
            "price": 1.5,
            "royalty_percentage": 25.0,
            "image_url": "https://images.unsplash.com/photo-1767474256408-3db5bcc42eb9?crop=entropy&cs=srgb&fm=jpg&q=85",
            "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "category": "music",
            "is_tokenized": True
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Neon Nights",
            "artist_id": artists_data[1]['id'],
            "artist_name": artists_data[1]['name'],
            "description": "Synthwave-inspired track capturing the essence of 80s nostalgia with a modern twist. Includes NFT artwork and exclusive liner notes.",
            "price": 2.7,
            "royalty_percentage": 14.0,
            "image_url": "https://images.unsplash.com/photo-1621238986077-29ec5bafe661?crop=entropy&cs=srgb&fm=jpg&q=85",
            "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "category": "music",
            "is_tokenized": False
        }
    ]
    
    await db.nfts.insert_many(nfts_data)
    
    print(f"✅ Database seeded successfully!")
    print(f"   - {len(artists_data)} artists")
    print(f"   - {len(nfts_data)} NFTs")

if __name__ == "__main__":
    asyncio.run(seed_database())

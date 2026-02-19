import requests
import sys
import json
from datetime import datetime

class NFTMarketplaceAPITester:
    def __init__(self, base_url="https://beat-tokens.preview.emergentagent.com"):
        self.base_url = base_url
        self.api = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api}/{endpoint}" if not endpoint.startswith('http') else endpoint
        
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                
                # Try to parse JSON response
                try:
                    json_data = response.json()
                    if isinstance(json_data, list):
                        print(f"   Response: List with {len(json_data)} items")
                    elif isinstance(json_data, dict):
                        print(f"   Response keys: {list(json_data.keys())}")
                except:
                    print(f"   Response: {response.text[:100]}...")
            else:
                self.failed_tests.append({
                    'name': name,
                    'expected': expected_status,
                    'actual': response.status_code,
                    'url': url,
                    'error': response.text[:200]
                })
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Error: {response.text[:200]}")

            return success, response.json() if response.headers.get('content-type', '').startswith('application/json') else {}

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timeout")
            self.failed_tests.append({
                'name': name,
                'error': 'Request timeout',
                'url': url
            })
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                'name': name,
                'error': str(e),
                'url': url
            })
            return False, {}

    def test_api_root(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_get_nfts(self):
        """Test get all NFTs"""
        success, data = self.run_test("Get All NFTs", "GET", "nfts", 200)
        if success:
            print(f"   Found {len(data)} NFTs in database")
        return success, data

    def test_get_artists(self):
        """Test get all artists"""
        success, data = self.run_test("Get All Artists", "GET", "artists", 200)
        if success:
            print(f"   Found {len(data)} artists in database")
        return success, data

    def test_get_transactions(self):
        """Test get all transactions"""
        return self.run_test("Get All Transactions", "GET", "transactions", 200)

    def test_get_specific_nft(self, nft_id):
        """Test get specific NFT by ID"""
        return self.run_test(f"Get NFT {nft_id}", "GET", f"nfts/{nft_id}", 200)

    def test_get_specific_artist(self, artist_id):
        """Test get specific artist by ID"""
        return self.run_test(f"Get Artist {artist_id}", "GET", f"artists/{artist_id}", 200)

    def test_wallet_connect(self):
        """Test mock wallet connection"""
        wallet_data = {
            "address": "test_wallet_123456789"
        }
        return self.run_test("Wallet Connect", "POST", "wallet/connect", 200, wallet_data)

    def test_wallet_get(self, address):
        """Test get wallet info"""
        return self.run_test(f"Get Wallet {address}", "GET", f"wallet/{address}", 200)

    def test_simulate_transaction(self):
        """Test simulate Solana transaction"""
        tx_data = {
            "nft_id": "test-nft-1",
            "buyer_wallet": "test_buyer_wallet",
            "seller_wallet": "test_seller_wallet",
            "amount": 5.0,
            "transaction_type": "purchase"
        }
        return self.run_test("Simulate Transaction", "POST", "wallet/simulate-transaction", 200, tx_data)

    def test_create_transaction(self):
        """Test create transaction record"""
        tx_data = {
            "nft_id": "test-nft-1",
            "buyer_wallet": "test_buyer_wallet",
            "seller_wallet": "test_seller_wallet",
            "amount": 5.0,
            "transaction_type": "purchase"
        }
        return self.run_test("Create Transaction", "POST", "transactions", 200, tx_data)

    def test_checkout_session(self):
        """Test Stripe checkout session creation"""
        checkout_data = {
            "nft_id": "test-nft-1",  # We'll update this with real NFT ID
            "origin_url": "https://beat-tokens.preview.emergentagent.com"
        }
        return self.run_test("Create Checkout Session", "POST", "checkout/session", 200, checkout_data)

def main():
    print("🚀 Starting NFT Marketplace API Tests...")
    print("=" * 60)
    
    tester = NFTMarketplaceAPITester()
    
    # Test basic endpoints
    tester.test_api_root()
    
    # Test NFT endpoints
    success, nfts = tester.test_get_nfts()
    if success and nfts:
        # Test specific NFT
        first_nft_id = nfts[0].get('id')
        if first_nft_id:
            tester.test_get_specific_nft(first_nft_id)
            
            # Test checkout with real NFT ID
            checkout_data = {
                "nft_id": first_nft_id,
                "origin_url": "https://beat-tokens.preview.emergentagent.com"
            }
            tester.run_test("Create Checkout Session (Real NFT)", "POST", "checkout/session", 200, checkout_data)

    # Test artist endpoints
    success, artists = tester.test_get_artists()
    if success and artists:
        # Test specific artist
        first_artist_id = artists[0].get('id')
        if first_artist_id:
            tester.test_get_specific_artist(first_artist_id)

    # Test transaction endpoints
    tester.test_get_transactions()
    tester.test_create_transaction()

    # Test wallet endpoints
    success, wallet_data = tester.test_wallet_connect()
    if success:
        address = wallet_data.get('wallet', {}).get('address', 'test_wallet_123456789')
        tester.test_wallet_get(address)
    
    # Test Solana simulation
    tester.test_simulate_transaction()

    # Print final results
    print("\n" + "=" * 60)
    print(f"📊 API Tests completed: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print("\n❌ Failed Tests:")
        for test in tester.failed_tests:
            print(f"   - {test['name']}: {test.get('error', 'Unknown error')}")
    
    # Test success rate
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"📈 Success Rate: {success_rate:.1f}%")
    
    return 0 if success_rate >= 80 else 1

if __name__ == "__main__":
    sys.exit(main())
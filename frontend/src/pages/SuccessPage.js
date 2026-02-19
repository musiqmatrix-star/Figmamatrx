import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, Loader, XCircle } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SuccessPage = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState('checking');
  const [paymentData, setPaymentData] = useState(null);

  useEffect(() => {
    if (!sessionId) {
      setStatus('error');
      return;
    }

    let attempts = 0;
    const maxAttempts = 5;

    const pollPaymentStatus = async () => {
      try {
        const response = await axios.get(`${API}/checkout/status/${sessionId}`);
        
        if (response.data.payment_status === 'paid') {
          setStatus('success');
          setPaymentData(response.data);
          return;
        } else if (response.data.status === 'expired') {
          setStatus('expired');
          return;
        }

        attempts++;
        if (attempts < maxAttempts) {
          setTimeout(pollPaymentStatus, 2000);
        } else {
          setStatus('timeout');
        }
      } catch (error) {
        console.error('Error checking payment status:', error);
        setStatus('error');
      }
    };

    pollPaymentStatus();
  }, [sessionId]);

  return (
    <div className="min-h-screen py-12 flex items-center justify-center">
      <div className="max-w-md w-full mx-6">
        <GlassCard hover={false} className="text-center">
          {status === 'checking' && (
            <>
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Loader className="w-10 h-10 text-primary animate-spin" />
              </div>
              <h1 className="text-3xl font-bold font-heading mb-3">Processing Payment</h1>
              <p className="text-text-secondary">Please wait while we confirm your transaction...</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h1 className="text-3xl font-bold font-heading mb-3">Payment Successful!</h1>
              <p className="text-text-secondary mb-6">
                Your NFT purchase has been completed successfully.
              </p>
              {paymentData && (
                <div className="text-left mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex justify-between mb-2">
                    <span className="text-text-muted text-sm">Amount</span>
                    <span className="text-white font-semibold">
                      ${(paymentData.amount_total / 100).toFixed(2)} {paymentData.currency.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted text-sm">Status</span>
                    <span className="text-green-500 font-semibold capitalize">{paymentData.payment_status}</span>
                  </div>
                </div>
              )}
              <Link
                to="/marketplace"
                className="btn-primary w-full py-3 inline-block"
                data-testid="back-to-marketplace-button"
              >
                Back to Marketplace
              </Link>
            </>
          )}

          {(status === 'error' || status === 'expired' || status === 'timeout') && (
            <>
              <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
                <XCircle className="w-10 h-10 text-red-500" />
              </div>
              <h1 className="text-3xl font-bold font-heading mb-3">
                {status === 'expired' ? 'Payment Expired' : 'Payment Failed'}
              </h1>
              <p className="text-text-secondary mb-6">
                {status === 'expired'
                  ? 'Your payment session has expired. Please try again.'
                  : status === 'timeout'
                  ? 'Payment verification timed out. Please check your email for confirmation.'
                  : 'There was an error processing your payment. Please try again.'}
              </p>
              <Link
                to="/marketplace"
                className="btn-secondary w-full py-3 inline-block"
                data-testid="retry-button"
              >
                Return to Marketplace
              </Link>
            </>
          )}
        </GlassCard>
      </div>
    </div>
  );
};

export default SuccessPage;
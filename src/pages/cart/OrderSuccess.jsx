import React, { useState, useEffect } from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, Mail, Bell, ShieldCheck, Download } from 'lucide-react';
import '../../styles/OrderSuccess.css';

export const OrderSuccess = () => {
  const location = useLocation();

  // Defensive state extraction
  const orderData = location.state || {};
  const orderId = orderData.orderId || 'ORD-UNKNOWN';
  const email = orderData.email || 'your-email@example.com';
  const totalAmount = typeof orderData.totalAmount === 'number' ? orderData.totalAmount : 0;
  const itemsCount = orderData.itemsCount || 1;

  const mailingProgress = [
    { label: "Preparing order receipt...", progress: 30 },
    { label: "Generating confirmation details...", progress: 60 },
    { label: "Sending email to your inbox...", progress: 90 },
    { label: "Email delivered!", progress: 100 }
  ];

  // Logic to prevent animation repeating on refresh
  const isPreviouslyFinished = sessionStorage.getItem(`mail_sent_${orderId}`) === 'true';
  const [mailingStep, setMailingStep] = useState(isPreviouslyFinished ? 3 : 0);

  useEffect(() => {
    if (mailingStep < mailingProgress.length - 1) {
      const timer = setTimeout(() => {
        const nextStep = mailingStep + 1;
        setMailingStep(nextStep);
        if (nextStep === 3) {
          sessionStorage.setItem(`mail_sent_${orderId}`, 'true');
        }
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [mailingStep, orderId]);

  // Fallback if someone lands here without an order session
  const isFallback = !location.state;

  const isDelivered = mailingStep === mailingProgress.length - 1;

  return (
    <div className="success-container animate-fade-in">
      <div className="success-card">
        {/* Confetti Simulation */}
        <div className="confetti-container">
          <div className="absolute top-10 left-10 w-2 h-2 bg-red-400 rounded-full animate-ping opacity-50"></div>
          <div className="absolute top-20 right-20 w-3 h-3 bg-blue-400 rounded-full animate-ping opacity-50" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-40 left-1/4 w-2 h-2 bg-yellow-400 rounded-full animate-ping opacity-50" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="success-icon-wrapper">
          <div className="success-icon-bg"></div>
          <CheckCircle className="w-12 h-12 text-green-500 relative z-10" />
        </div>

        <h1 className="success-title">Order Confirmed!</h1>
        <p className="success-subtitle">
          Thank you for choosing our store. Your order was successfully processed.
        </p>

        {/* Simulated Mailing Functionality */}
        <div className={`mailing-status-card ${isDelivered ? 'delivered' : ''}`}>
          <div className="mailing-header">
            <div className="mail-icon-box">
              <Mail className={`w-5 h-5 ${!isDelivered ? 'animate-bounce' : ''}`} />
            </div>
            <div className="flex-1">
              <h3 className="mailing-title-small">
                {isDelivered ? "Receipt Sent Successfully" : "Sending Confirmation Email"}
              </h3>
              <p className="mailing-step-text">
                {mailingProgress[mailingStep].label}
              </p>
            </div>
          </div>

          <div className="mailing-progress-track">
            <div
              className="mailing-progress-fill"
              style={{ width: `${mailingProgress[mailingStep].progress}%` }}
            ></div>
          </div>

          <p style={{ fontSize: '0.75rem', marginTop: '1rem', color: 'var(--gray-500)' }}>
            Sent to: <span className="font-semibold text-gray-700">{email}</span>
          </p>
        </div>

        {/* Order Details Summary */}
        <div className="summary-bg-overlay">
          <div className="order-summary-mini">
            <div className="summary-item">
              <p className="summary-label">Order ID</p>
              <p className="summary-value font-mono">{orderId}</p>
            </div>
            <div className="summary-item">
              <p className="summary-label">Items</p>
              <p className="summary-value">{itemsCount} qty</p>
            </div>
            <div className="summary-item">
              <p className="summary-label">Total</p>
              <p className="summary-value text-primary">${totalAmount.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="success-actions">
          <Link
            to="/profile?tab=orders"
            className="flex-1 btn btn-secondary btn-md flex items-center justify-center gap-2"
          >
            <Package className="w-4 h-4" /> My Orders
          </Link>
          <Link
            to="/products"
            className="flex-1 btn btn-primary btn-md flex items-center justify-center gap-2"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex items-center kanna justify-center text-gray-400 w-full select-none">
          <span style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.65rem',
            fontWeight: 800,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            lineHeight: 1
          }}>
            <ShieldCheck className="w-4 h-4 text-green-500" strokeWidth={3} />
            Securely paying with Barvedude
          </span>
        </div>
      </div>
    </div>
  );
};

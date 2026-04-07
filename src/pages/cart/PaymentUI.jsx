import React, { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { CreditCard, Smartphone, Banknote, Building, Lock, CheckCircle, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/ToastNotification';
import '../../styles/Payment.css';

export const PaymentUI = () => {
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0); 
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const { addToast } = useToast();
  
  const savedCards = user?.paymentMethods || [];
  const [selectedCardId, setSelectedCardId] = useState('new');
  const [saveCard, setSaveCard] = useState(false);

  // Sync selected card when methods load
  React.useEffect(() => {
    if (savedCards.length > 0 && selectedCardId === 'new') {
      setSelectedCardId(savedCards[0].id);
    }
  }, [savedCards.length, selectedCardId]);

  const totalAmount = location.state?.totalAmount;
  const shippingAddress = location.state?.shippingAddress;

  // Protect route if no state was passed from Checkout
  if (!totalAmount) {
    return <Navigate to="/checkout" replace />;
  }

  const paymentMethods = [
    { id: 'card', name: 'Credit / Debit Card', icon: <CreditCard className="w-6 h-6" /> },
    { id: 'upi', name: 'UPI', icon: <Smartphone className="w-6 h-6" /> },
    { id: 'netbanking', name: 'Net Banking', icon: <Building className="w-6 h-6" /> },
    { id: 'cod', name: 'Cash on Delivery', icon: <Banknote className="w-6 h-6" /> }
  ];

  const steps = [
    { label: "Verifying card details...", progress: 20 },
    { label: "Authenticating with bank...", progress: 50 },
    { label: "Securing transaction...", progress: 80 },
    { label: "Finalizing order...", progress: 100 }
  ];

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setProcessingStep(0);

    // Realistic Multi-stage Simulation
    const runSteps = async () => {
      for (let i = 0; i < steps.length; i++) {
        setProcessingStep(i);
        await new Promise(resolve => setTimeout(resolve, 1200));
      }
      
      const orderId = 'ORD-' + Math.floor(Math.random() * 1000000);
      const orderData = { 
        orderId, 
        email: shippingAddress?.email,
        totalAmount,
        itemsCount: cart.reduce((acc, item) => acc + item.quantity, 0),
        items: cart.map(item => ({
          id: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity
        })),
        date: new Date().toISOString()
      };

      // Call Real Backend Checkout (Mailing & Order Creation)
      try {
        const response = await fetch('http://localhost:5000/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData)
        });

        if (!response.ok) {
          throw new Error('Failed to create order on server');
        }
        
        clearCart();
        navigate('/order-success', { state: orderData });
      } catch (error) {
        console.error("Failed to process order on backend:", error);
        setIsProcessing(false);
        addToast("Unable to reach order server, but your order was simulated.", "warning");
        
        // Even if server fails, clear cart and show success for UX continuity (optional but usually better for simple demos)
        clearCart();
        navigate('/order-success', { state: orderData });
      }
    };

    runSteps();
  };

  return (
    <div className="payment-container">
      {isProcessing && (
        <div className="payment-processing-overlay">
          <div className="processing-card">
            <div className="processing-vault-icon">
              <Lock className="w-12 h-12 text-primary animate-bounce-slow" />
            </div>
            <h2 className="processing-title">Securely Processing</h2>
            <div className="processing-progress-container">
              <div 
                className="processing-progress-bar" 
                style={{ width: `${steps[processingStep].progress}%` }}
              ></div>
            </div>
            <p className="processing-step-label">{steps[processingStep].label}</p>
            <div className="processing-security-badges">
              <span className="badge-item"><Lock className="w-3 h-3" /> PCI DSS Compliant</span>
              <span className="badge-item"><CheckCircle className="w-3 h-3" /> SSL Encrypted</span>
            </div>
          </div>
        </div>
      )}

      <div className="payment-header">
        <h1 className="payment-title">Payment</h1>
        <p className="auth-subtitle">Choose your preferred payment method</p>
      </div>

      <div className="payment-card">
        
        {/* Payment Total Highlight */}
        <div className="amount-display">
          <p className="amount-label">Amount to Pay</p>
          <p className="amount-value">${totalAmount.toFixed(2)}</p>
        </div>

        <div className="payment-form-body">
          <form onSubmit={handlePayment} className="auth-form">
            
            {/* Payment Options */}
            <div className="payment-methods-list">
              {paymentMethods.map(method => (
                <label 
                  key={method.id} 
                  className={`payment-method-option ${selectedMethod === method.id ? 'active' : ''}`}
                >
                  <div className="method-info">
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value={method.id}
                      checked={selectedMethod === method.id}
                      onChange={() => setSelectedMethod(method.id)}
                      className="auth-checkbox" 
                    />
                    <div className="method-icon">
                      {method.icon}
                    </div>
                    <span className="method-name">{method.name}</span>
                  </div>
                </label>
              ))}
            </div>

            {/* Dynamic Card Implementation if selected */}
            {selectedMethod === 'card' && (
              <div className="payment-details-form">
                {savedCards.length > 0 && (
                  <div className="saved-cards-selector mb-6">
                    <label className="form-label">Use a Saved Card</label>
                    <div className="flex flex-col gap-3 mt-2">
                      {savedCards.map(card => (
                        <label 
                          key={card.id} 
                          className={`saved-card-option ${selectedCardId === card.id ? 'active' : ''}`}
                          onClick={() => setSelectedCardId(card.id)}
                        >
                          <input 
                            type="radio" 
                            name="savedCard" 
                            checked={selectedCardId === card.id}
                            onChange={() => setSelectedCardId(card.id)}
                            className="mr-3"
                          />
                          <div className="flex-1">
                            <div className="flex justify-between items-center">
                              <span className="font-semibold">{card.type} ending in {card.last4}</span>
                              <span className="text-xs text-gray-500">{card.expiry}</span>
                            </div>
                            <p className="text-xs text-gray-400">{card.holder}</p>
                          </div>
                        </label>
                      ))}
                      <label 
                        className={`saved-card-option ${selectedCardId === 'new' ? 'active' : ''}`}
                        onClick={() => setSelectedCardId('new')}
                      >
                        <input 
                          type="radio" 
                          name="savedCard" 
                          checked={selectedCardId === 'new'}
                          onChange={() => setSelectedCardId('new')}
                          className="mr-3"
                        />
                        <span className="font-semibold">Add / Use New Card</span>
                      </label>
                    </div>
                  </div>
                )}

                {(selectedCardId === 'new' || savedCards.length === 0) && (
                  <div className="animate-fade-in">
                    <div className="form-group">
                      <label className="form-label">Card Number</label>
                      <input type="text" placeholder="0000 0000 0000 0000" required={selectedCardId === 'new'} className="checkout-input" style={{ fontFamily: 'monospace' }} />
                    </div>
                    <div className="form-grid-2">
                      <div className="form-group">
                        <label className="form-label">Expiry Date</label>
                        <input type="text" placeholder="MM/YY" required={selectedCardId === 'new'} className="checkout-input" style={{ fontFamily: 'monospace' }} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">CVV</label>
                        <input type="text" placeholder="123" required={selectedCardId === 'new'} className="checkout-input" style={{ fontFamily: 'monospace' }} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Name on Card</label>
                      <input type="text" placeholder="John Doe" required={selectedCardId === 'new'} className="checkout-input" />
                    </div>

                    {/* Premium Save Card Toggle */}
                    <div className="save-method-wrapper animate-slide-up">
                      <div className="save-method-info">
                        <span className="save-method-label">Save Card for Later</span>
                        <span className="save-method-desc">
                          <ShieldCheck className="w-3 h-3" /> 
                          Securely encrypted 
                          <span className="secure-badge-inline">AES-256</span>
                        </span>
                      </div>
                      <label className="modern-toggle">
                        <input 
                          type="checkbox" 
                          checked={saveCard} 
                          onChange={(e) => setSaveCard(e.target.checked)} 
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {/* Dummy UPI Implementation */}
            {selectedMethod === 'upi' && (
              <div className="payment-details-form">
                <div className="form-group">
                  <label className="form-label">Enter UPI ID</label>
                  <input type="text" placeholder="username@bank" required className="checkout-input" />
                </div>
              </div>
            )}

            <button 
              type="submit" 
              disabled={isProcessing}
              className="pay-btn"
            >
              <Lock className="w-5 h-5" />
              {isProcessing ? 'Processing Payment...' : `Pay $${totalAmount.toFixed(2)}`}
            </button>
            <p className="secured-footer">
              <Lock className="w-3 h-3" /> Payments are secure and encrypted
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

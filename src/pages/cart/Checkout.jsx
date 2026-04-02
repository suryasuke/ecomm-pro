import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { MapPin, ArrowRight, ShieldCheck } from 'lucide-react';
import { useToast } from '../../components/common/ToastNotification';
import '../../styles/Checkout.css';

export const Checkout = () => {
  const { cart, totalPrice } = useCart();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // If cart is empty, redirect to cart page
  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const tax = totalPrice * 0.08;
  const shipping = totalPrice > 50 ? 0 : 5.99;
  const grandTotal = totalPrice + tax + shipping;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate address validation
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/payment', { state: { shippingAddress: formData, totalAmount: grandTotal } });
    }, 1000);
  };

  return (
    <div className="checkout-container">
      <div className="checkout-layout">
        
        {/* Checkout Form */}
        <div className="checkout-form-section">
          <div className="checkout-card">
            <h2 className="checkout-header">
              <MapPin className="w-6 h-6 text-red-600" /> Shipping Details
            </h2>
            
            <form onSubmit={handleProceedToPayment} className="checkout-form">
              <div className="form-grid-2">
                <div>
                  <label className="form-label">First Name</label>
                  <input type="text" name="firstName" required value={formData.firstName} onChange={handleInputChange} className="checkout-input" />
                </div>
                <div>
                  <label className="form-label">Last Name</label>
                  <input type="text" name="lastName" required value={formData.lastName} onChange={handleInputChange} className="checkout-input" />
                </div>
              </div>

              <div>
                <label className="form-label">Email Address</label>
                <input type="email" name="email" required value={formData.email} onChange={handleInputChange} className="checkout-input" />
              </div>

              <div>
                <label className="form-label">Street Address</label>
                <input type="text" name="address" required value={formData.address} onChange={handleInputChange} placeholder="123 Main St" className="checkout-input" />
              </div>

              <div className="form-grid-3">
                <div>
                  <label className="form-label">City</label>
                  <input type="text" name="city" required value={formData.city} onChange={handleInputChange} className="checkout-input" />
                </div>
                <div>
                  <label className="form-label">State/Province</label>
                  <input type="text" name="state" required value={formData.state} onChange={handleInputChange} className="checkout-input" />
                </div>
                <div>
                  <label className="form-label">ZIP / Postal Code</label>
                  <input type="text" name="zip" required value={formData.zip} onChange={handleInputChange} className="checkout-input" />
                </div>
              </div>

              <div className="checkout-form-footer">
                <button type="button" onClick={() => navigate('/cart')} className="btn-return-cart">
                  Return to Cart
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-continue-payment"
                >
                  {isSubmitting ? 'Processing...' : 'Continue to Payment'} <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="checkout-summary-section">
          <div className="summary-sidebar">
            <h3 className="summary-sidebar-title">Order Summary</h3>
            <div className="summary-items-list">
              {cart.map((item) => (
                <div key={item.product.id} className="summary-item">
                  <div className="summary-item-image-wrapper">
                    <span className="item-quantity-badge">
                      {item.quantity}
                    </span>
                    <img src={item.product.image} alt={item.product.name} className="h-full w-full object-contain" />
                  </div>
                  <div className="summary-item-info">
                    <p className="summary-item-name">{item.product.name}</p>
                    <p className="summary-item-price">${item.product.price.toFixed(2)}</p>
                  </div>
                  <div className="summary-item-total">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="checkout-summary-totals">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span style={{ color: 'var(--gray-900)', fontWeight: 500 }}>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span style={{ color: 'var(--gray-900)', fontWeight: 500 }}>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Taxes</span>
                <span style={{ color: 'var(--gray-900)', fontWeight: 500 }}>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="checkout-total-row">
              <span className="checkout-total-label">Total</span>
              <span className="checkout-total-value">${grandTotal.toFixed(2)}</span>
            </div>
            
            <div className="secured-checkout-msg">
              <ShieldCheck className="w-4 h-4" /> Secure SSL Encrypted Checkout
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

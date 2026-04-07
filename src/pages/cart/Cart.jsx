import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowRight, ShieldCheck, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/ToastNotification';
import { CartItem } from '../../components/shop/CartItem';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import '../../styles/Cart.css';

export const Cart = () => {
  const { 
    cart, 
    totalItems, 
    totalPrice, 
    isAllSelected, 
    selectAll, 
    deselectAll,
    clearCart 
  } = useCart();
  const { isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const tax = totalPrice * 0.08; // 8% tax
  const shipping = (totalPrice > 50 || totalItems === 0) ? 0 : 5.99;
  const grandTotal = totalPrice + tax + shipping;

  const handleCheckout = () => {
    if (totalItems === 0) return;
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
    }
  };

  const handleToggleAll = () => {
    if (isAllSelected) {
      deselectAll();
    } else {
      selectAll();
    }
  };

  const handleClearCart = () => {
    clearCart();
    addToast('Shopping cart cleared', 'info');
  };

  return (
    <div className="cart-container">
      <Breadcrumb 
        items={[
          { label: 'Home', href: '/' },
          { label: 'Shopping Cart', href: '#' }
        ]} 
        className="mb-8"
      />

      <div className="cart-header animate-fade-in-up">
        <ShoppingCart className="w-8 h-8 text-red-600" />
        <h1 className="cart-title">Shopping Cart</h1>
        <span className="cart-badge">
          {totalItems} {totalItems === 1 ? 'Item' : 'Items'} Selected
        </span>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart-card animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <div className="empty-cart-icon-wrapper">
            <ShoppingCart className="empty-cart-icon text-red-600" />
          </div>
          <h2 className="empty-cart-title">Your cart is empty</h2>
          <p className="empty-cart-description">
            Looks like you haven't added anything to your cart yet. Discover something great today!
          </p>
          <Link 
            to="/products"
            className="btn-premium"
          >
            Explore Collections <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items-section animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <div className="cart-card">
              <div className="cart-card-header">
                <div className="flex items-center gap-3">
                  <label className="custom-checkbox">
                    <input 
                      type="checkbox" 
                      checked={isAllSelected}
                      onChange={handleToggleAll}
                    />
                    <span className="checkmark"></span>
                  </label>
                  <h3 className="cart-card-title">Select All ({cart.length} items)</h3>
                </div>
                <Link to="/products" className="auth-link flex items-center gap-1 group">
                  Continue Shopping <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="items-list">
                {cart.map(item => (
                  <CartItem key={item.product.id} item={item} />
                ))}
              </div>
              <div className="cart-card-footer">
                <button 
                  onClick={handleClearCart}
                  className="btn-clear-cart"
                  title="Clear Shopping Cart"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear Shopping Cart
                </button>
              </div>
            </div>
            
            <div className="cart-security-notice">
              <ShieldCheck className="security-icon" />
              <p>Items in your cart are not reserved. Checkout now to make them yours.</p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary-section animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="summary-card shadow-lg">
              <h2 className="summary-title">Order Summary</h2>
              
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Estimated Tax (8%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                {shipping === 0 ? (
                  <span className="shipping-free">Free</span>
                ) : (
                  <span>₹{shipping.toFixed(2)}</span>
                )}
              </div>

              <div className="summary-total-section">
                <div className="total-row">
                  <span className="total-label">Total Amount</span>
                  <span className="total-value">₹{grandTotal.toFixed(2)}</span>
                </div>
                <p style={{ color: 'var(--gray-500)', fontSize: '0.75rem', textAlign: 'right', marginTop: '0.25rem' }}>Including all taxes & duties</p>
              </div>

              <button 
                onClick={handleCheckout}
                className="checkout-btn"
                disabled={totalItems === 0}
                style={totalItems === 0 ? { opacity: 0.5, cursor: 'not-allowed', filter: 'grayscale(1)' } : {}}
              >
                Proceed to Checkout ({totalItems}) <ArrowRight className="w-5 h-5" />
              </button>
              
              {totalItems === 0 && (
                <p style={{ color: 'var(--primary)', fontSize: '0.75rem', textAlign: 'center', marginTop: '1rem', fontWeight: 600 }}>
                  Please select at least one item to checkout.
                </p>
              )}

              {!isAuthenticated && (
                <p style={{ color: 'var(--gray-500)', fontSize: '0.75rem', textAlign: 'center', marginTop: '1.5rem' }}>
                  You will be asked to <Link to="/login" className="auth-link font-bold text-red-600">login</Link> or register first.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, X, ShoppingCart } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../components/common/ToastNotification';
import '../../styles/Wishlist.css';

export const Wishlist = () => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    toggleWishlist(product); // Remove from wishlist
    addToast(`${product.name} moved to cart`, 'success');
  };

  return (
    <div className="wishlist-container animate-fade-in-up">
      <div className="wishlist-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
          <Heart className="w-8 h-8 text-red-600 fill-red-600" />
          <h1 className="wishlist-title">My Wishlist</h1>
          <span className="wishlist-count">
            {wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'}
          </span>
        </div>
        {wishlist.length > 0 && (
          <button 
            onClick={() => {
              if (window.confirm('Are you sure you want to clear your wishlist?')) {
                wishlist.forEach(item => toggleWishlist(item));
                addToast('Wishlist cleared', 'info');
              }
            }}
            className="btn btn-outline-primary btn-sm"
          >
            Clear All
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty-card">
          <div className="wishlist-empty-icon-box">
            <Heart className="w-12 h-12 text-red-300" />
          </div>
          <h2 className="wishlist-empty-title">Your wishlist is empty</h2>
          <p className="wishlist-empty-desc">
            You haven't added any products to your wishlist yet. Explore our collections and find something you love.
          </p>
          <Link 
            to="/products"
            className="btn btn-primary btn-lg"
            style={{ alignSelf: 'center' }}
          >
            <ShoppingBag className="w-5 h-5" /> Start Shopping
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map(product => (
            <div key={product.id} className="wishlist-card">
              <div className="wishlist-card-image">
                <button 
                  onClick={() => toggleWishlist(product)}
                  className="wishlist-remove-btn"
                  title="Remove from wishlist"
                >
                  <X className="w-4 h-4" />
                </button>
                <img src={product.image} alt={product.name} className="wishlist-card-img" />
              </div>
              <div className="wishlist-card-content">
                <Link to={`/products?category=${product.category}`} className="wishlist-card-cat">
                  {product.category}
                </Link>
                <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
                  <h3 className="wishlist-card-name">
                    {product.name}
                  </h3>
                </Link>
                <div className="wishlist-card-footer">
                  <span className="wishlist-card-price">₹{product.price.toFixed(2)}</span>
                  <button 
                    onClick={() => handleMoveToCart(product)}
                    className="btn btn-secondary btn-sm"
                  >
                    <ShoppingCart className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

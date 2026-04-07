import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../common/ToastNotification';
import { RatingStars } from '../common/RatingStars';
import { cn } from '../../utils/cn';
import '../../styles/ProductCard.css';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating if wrapped in Link
    setIsAdding(true);
    addToCart(product, 1);
    
    setTimeout(() => {
      setIsAdding(false);
      addToast(`${product.name} added to cart`, 'success');
    }, 500);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
    if (!isInWishlist(product.id)) {
      addToast(`${product.name} added to wishlist`, 'info');
    }
  };

  const inWishlist = isInWishlist(product.id);
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-image"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="product-badges">
          {discount > 0 && (
            <span className="badge-sale">
              -{discount}%
            </span>
          )}
          {product.stock < 10 && product.stock > 0 && (
            <span className="badge-hot">
              Fast Selling
            </span>
          )}
        </div>

        {/* Hover Actions */}
        <div className="product-card-actions">
          <button 
            onClick={handleToggleWishlist}
            className={cn("action-circle-btn", inWishlist && "active")}
            title="Toggle Wishlist"
          >
            <Heart className={cn("w-5 h-5", inWishlist && "fill-red-600 text-red-600")} />
          </button>
        </div>
      </Link>

      <div className="product-card-body">
        <Link to={`/products?category=${product.category}`} className="product-card-category">
          {product.category}
        </Link>
        <Link to={`/product/${product.id}`} className="product-card-title">
          <h3>
            {product.name}
          </h3>
        </Link>
        
        <div className="product-card-rating">
          <RatingStars rating={product.rating} reviews={product.reviews} />
        </div>

        <div className="product-card-footer">
          <div className="price-container">
            {product.originalPrice && (
              <span className="original-price">
                ₹{product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="current-price">
              ₹{product.price.toFixed(2)}
            </span>
          </div>
          
          <button 
            onClick={handleAddToCart}
            disabled={isAdding || product.stock === 0}
            className="add-to-cart-btn"
            title="Add to Cart"
          >
            <ShoppingCart className={cn("w-5 h-5", isAdding && "animate-bounce")} />
          </button>
        </div>
      </div>
    </div>
  );
};

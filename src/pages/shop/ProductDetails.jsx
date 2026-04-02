import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, ShieldCheck, Truck, RefreshCw, Check } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../components/common/ToastNotification';
import { RatingStars } from '../../components/common/RatingStars';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import '../../styles/ProductDetails.css';

export const ProductDetails = () => {
  const { products } = useAdmin();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();

  useEffect(() => {
    // TODO: Fetch single product API
    setIsLoading(true);
    setTimeout(() => {
      const found = products.find(p => p.id === id);
      found && setProduct(found);
      setIsLoading(false);
    }, 600);
  }, [id, products]);

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="not-found">
        <h2 className="product-title">Product Not Found</h2>
        <p className="product-description">The product you are looking for doesn't exist or has been removed.</p>
        <Link to="/products" className="btn-primary" style={{ display: 'inline-flex', padding: '0.75rem 1.5rem', textDecoration: 'none' }}>
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    addToast(`Added ${quantity} ${product.name} to cart`, 'success');
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    if (!isInWishlist(product.id)) {
      addToast('Added to wishlist', 'info');
    }
  };

  const inWishlist = isInWishlist(product.id);
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  return (
    <div className="details-container">
      <Breadcrumb 
        items={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: product.category, href: `/products?category=${product.category}` },
          { label: product.name, href: '#' }
        ]} 
        className="mb-8"
      />

      <div className="product-details-card">
        {/* Product Image Gallery */}
        <div className="product-gallery">
          {discount > 0 && (
            <span className="badge-discount">
              Save {discount}%
            </span>
          )}
          <img 
            src={product.image} 
            alt={product.name} 
            className="product-main-image"
          />
        </div>

        {/* Product Info */}
        <div className="product-info">
          <Link to={`/products?category=${product.category}`} className="product-category-link">
            {product.category}
          </Link>
          <h1 className="product-title">
            {product.name}
          </h1>
          
          <div className="product-meta">
            <RatingStars rating={product.rating} reviews={product.reviews} />
            <div className="separator"></div>
            <p className="stock-status">
              <Check className="w-4 h-4 text-green-500" />
              {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
            </p>
          </div>

          <div className="price-display">
            <span className="current-price-large">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="original-price-large">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <p className="product-description">
            {product.description}
          </p>

          <div className="product-actions-row">
            {/* Quantity Selector */}
            <div className="quantity-selector">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="qty-btn"
                disabled={quantity <= 1}
              >-</button>
              <span className="qty-value">{quantity}</span>
              <button 
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="qty-btn"
                disabled={quantity >= product.stock}
              >+</button>
            </div>

            {/* Actions */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="add-cart-btn-large"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
            
            <button
              onClick={handleWishlist}
              className={`wishlist-btn-large ${inWishlist ? 'active' : ''}`}
              title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
            >
              <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Guarantees */}
          <div className="guarantees-grid">
            <div className="guarantee-item">
              <ShieldCheck className="guarantee-icon" />
              <span className="guarantee-text">1 Year Warranty</span>
            </div>
            <div className="guarantee-item">
              <RefreshCw className="guarantee-icon" />
              <span className="guarantee-text">30-Day Returns</span>
            </div>
            <div className="guarantee-item">
              <Truck className="guarantee-icon" />
              <span className="guarantee-text">Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart, selectedIds, toggleSelection } = useCart();
  const { product, quantity } = item;
  const isSelected = selectedIds.includes(product.id);

  return (
    <div className={`cart-item ${!isSelected ? 'unselected' : ''}`}>
      <div className="cart-item-checkbox-wrapper">
        <label className="custom-checkbox">
          <input 
            type="checkbox" 
            checked={isSelected}
            onChange={() => toggleSelection(product.id)}
          />
          <span className="checkmark"></span>
        </label>
      </div>

      <Link to={`/product/${product.id}`} className="cart-item-image-link">
        <img 
          src={product.image} 
          alt={product.name} 
          className="cart-item-image" 
        />
      </Link>
      
      <div className="cart-item-info">
        <div className="cart-item-header">
          <div>
            <Link to={`/products?category=${product.category}`} className="cart-item-category">
              {product.category}
            </Link>
            <Link to={`/product/${product.id}`} className="cart-item-name">
              {product.name}
            </Link>
          </div>
          <div className="cart-item-price-trash">
            <span className="cart-item-price">${(product.price * quantity).toFixed(2)}</span>
            <button 
              onClick={() => removeFromCart(product.id)}
              className="btn-trash"
              title="Remove item"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="cart-item-actions">
          <div className="qty-control-small">
            <button 
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="qty-btn-small"
              disabled={quantity <= 1}
            >-</button>
            <span className="qty-value-small">
              {quantity}
            </span>
            <button 
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="qty-btn-small"
              disabled={quantity >= product.stock}
            >+</button>
          </div>
          <div className="unit-price">
            ${product.price.toFixed(2)} each
          </div>
        </div>
      </div>
    </div>
  );
};

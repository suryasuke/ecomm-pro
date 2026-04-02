import React, { useState } from 'react';
import { X, Save, Image as ImageIcon } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useToast } from '../common/ToastNotification';
import '../../styles/Modal.css';

export const ProductModal = ({ product, onClose }) => {
  const { addProduct, updateProduct } = useAdmin();
  const { addToast } = useToast();
  
  const [formData, setFormData] = useState(
    product || {
      name: '',
      price: '',
      originalPrice: '',
      category: 'Electronics',
      stock: '',
      image: '',
      description: ''
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Parse numeric values
    const payload = {
      ...formData,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
      stock: parseInt(formData.stock, 10),
    };

    if (product) {
      updateProduct(product.id, payload);
      addToast('Product updated successfully', 'success');
    } else {
      addProduct(payload);
      addToast('Product created successfully', 'success');
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">{product ? 'Edit Product' : 'Add New Product'}</h2>
          <button onClick={onClose} className="btn-close">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="modal-form">
            <div className="form-group">
              <label className="form-label">Product Name</label>
              <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="checkout-input" placeholder="E.g. Wireless Headphones" />
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Price ($)</label>
                <input type="number" step="0.01" required min="0" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="checkout-input" placeholder="99.99" />
              </div>
              <div className="form-group">
                <label className="form-label">Original Price ($) (Optional)</label>
                <input type="number" step="0.01" min="0" value={formData.originalPrice} onChange={e => setFormData({...formData, originalPrice: e.target.value})} className="checkout-input" placeholder="129.99" />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="checkout-input">
                  <option value="Electronics">Electronics</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Home & Living">Home & Living</option>
                  <option value="Sports">Sports</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Stock Quantity</label>
                <input type="number" required min="0" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} className="checkout-input" placeholder="100" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Product Image</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="form-grid-2">
                  <div style={{ flex: 1 }}>
                    <label className="unit-price" style={{ marginBottom: '4px', display: 'block' }}>Image URL</label>
                    <input 
                      type="url" 
                      value={formData.image} 
                      onChange={e => setFormData({...formData, image: e.target.value})} 
                      className="checkout-input" 
                      style={{ fontSize: '0.875rem' }}
                      placeholder="https://images.unsplash.com/..." 
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="unit-price" style={{ marginBottom: '4px', display: 'block' }}>Upload File</label>
                    <div className="file-upload-wrapper">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setFormData({ ...formData, image: reader.result });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="file-upload-input"
                      />
                      <div className="file-upload-placeholder">
                        <ImageIcon className="w-4 h-4" />
                        <span>Select File</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {formData.image && (
                  <div className="image-preview-container">
                    <img src={formData.image} alt="preview" className="image-preview-img" />
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, image: ''})}
                      className="btn-remove-image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea required rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="checkout-input" style={{ resize: 'none' }} placeholder="Product details..."></textarea>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-save">
              <Save className="w-4 h-4" /> Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

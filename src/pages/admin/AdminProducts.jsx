import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { ProductModal } from '../../components/admin/ProductModal';
import { useToast } from '../../components/common/ToastNotification';
import '../../styles/AdminDashboard.css';
import '../../styles/AdminTables.css';

export const AdminProducts = () => {
  const { products, deleteProduct } = useAdmin();
  const { addToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null); // { id, name }

  const handleDeleteClick = (id, name) => {
    setDeleteConfirm({ id, name });
  };

  const confirmDelete = () => {
    if (!deleteConfirm) return;
    const { id, name } = deleteConfirm;
    
    console.log('AdminProducts: Confirming deletion for product:', id);
    try {
      deleteProduct(id);
      addToast(`Product "${name}" deleted successfully`, 'success');
    } catch (err) {
      console.error('AdminProducts: Deletion error:', err);
      addToast(`Error: ${err.message}`, 'error');
    } finally {
      setDeleteConfirm(null);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  return (
    <div className="admin-page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">Manage your store's inventory and catalog.</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="btn btn-primary"
          style={{ padding: '0.75rem 1.5rem' }}
        >
          <Plus className="w-5 h-5" /> Add Product
        </button>
      </div>

      <div className="admin-table-card">
        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th className="hidden-mobile">Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-info-cell">
                      <img src={product.image} alt={product.name} className="product-thumb" />
                      <span className="product-name">{product.name}</span>
                    </div>
                  </td>
                  <td className="hidden-mobile">
                    <span className="admin-badge">
                      {product.category}
                    </span>
                  </td>
                  <td style={{ fontWeight: 700, color: 'var(--gray-900)' }}>${product.price.toFixed(2)}</td>
                  <td>
                    <span className={product.stock > 0 ? "admin-badge success" : "admin-badge error"}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(product)}
                        className="action-btn edit"
                        title="Edit Product"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(product.id, product.name)}
                        className="action-btn delete"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: 'var(--gray-500)' }}>
                    No products found. Click "Add Product" to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <ProductModal 
          product={editingProduct} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}

      {/* Custom Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3 className="modal-title">Confirm Deletion</h3>
            <p className="modal-desc">
              Are you sure you want to delete <span style={{ fontWeight: 700, color: 'var(--gray-900)' }}>"{deleteConfirm.name}"</span>? This will permanently remove the product from the store.
            </p>
            <div className="modal-actions">
              <button 
                onClick={() => setDeleteConfirm(null)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="btn-danger"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

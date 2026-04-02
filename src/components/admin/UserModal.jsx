import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useToast } from '../common/ToastNotification';
import '../../styles/Modal.css';

export const UserModal = ({ user, onClose }) => {
  const { addUser, updateUser } = useAdmin();
  const { addToast } = useToast();
  
  const [formData, setFormData] = useState(
    user || {
      name: '',
      email: '',
      role: 'Customer',
      status: 'Active'
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (user) {
      updateUser(user.id, formData);
      addToast('User updated successfully', 'success');
    } else {
      addUser(formData);
      addToast('User created successfully', 'success');
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '28rem' }}>
        <div className="modal-header">
          <h2 className="modal-title">{user ? 'Edit User' : 'Add New User'}</h2>
          <button onClick={onClose} className="btn-close">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="modal-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="form-input" placeholder="John Doe" />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="form-input" placeholder="john@example.com" />
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Role</label>
                <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="form-input">
                  <option value="Customer">Customer</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="form-input">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-outline btn-md">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary btn-md">
              <Save className="w-4 h-4" /> Save User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

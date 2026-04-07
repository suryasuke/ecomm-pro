import React, { useState } from 'react';
import { UserPlus, Edit2, Trash2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { UserModal } from '../../components/admin/UserModal';
import { useToast } from '../../components/common/ToastNotification';
import '../../styles/AdminDashboard.css';
import '../../styles/AdminTables.css';

export const AdminUsers = () => {
  const { users, deleteUser } = useAdmin();
  const { addToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null); // { id, name, role }

  const handleDeleteClick = (id, name, role) => {
    setDeleteConfirm({ id, name, role });
  };

  const confirmDelete = () => {
    if (!deleteConfirm) return;
    const { id, name, role } = deleteConfirm;
    
    console.log('AdminUsers: Confirming deletion for:', id);
    try {
      deleteUser(id);
      addToast(`User "${name}" deleted successfully`, 'success');
    } catch (err) {
      console.error('AdminUsers: Deletion error:', err);
      addToast(`Error: ${err.message}`, 'error');
    } finally {
      setDeleteConfirm(null);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  return (
    <div className="admin-page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">Manage customer and admin accounts.</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="btn btn-primary"
          style={{ padding: '0.75rem 1.5rem' }}
        >
          <UserPlus className="w-5 h-5" /> Add User
        </button>
      </div>

      <div className="admin-table-card">
        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th className="hidden-mobile">Email</th>
                <th>Role</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div className="user-avatar-sm">
                        {user.name.charAt(0)}
                      </div>
                      <span className="product-name">{user.name}</span>
                    </div>
                  </td>
                  <td className="hidden-mobile" style={{ color: 'var(--gray-500)' }}>{user.email}</td>
                  <td>
                    <span className={`admin-badge ${user.role.toLowerCase() === 'admin' ? 'purple' : ''}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span className={`admin-badge ${user.status.toLowerCase() === 'active' ? 'success' : 'error'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="action-btns-group">
                      <button 
                        onClick={() => handleEdit(user)}
                        className="action-btn edit"
                        title="Edit User"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(user.id, user.name, user.role)}
                        disabled={user?.role?.toLowerCase() === 'admin'}
                        className="action-btn delete"
                        title="Delete User"
                        style={{ opacity: user?.role?.toLowerCase() === 'admin' ? 0.3 : 1 }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <UserModal 
          user={editingUser} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}

      {/* Custom Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3 className="modal-title">Confirm Deletion</h3>
            <p className="modal-desc">
              Are you sure you want to delete user <span style={{ fontWeight: 700, color: 'var(--gray-900)' }}>"{deleteConfirm.name}"</span>? This action cannot be undone.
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
                Delete User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

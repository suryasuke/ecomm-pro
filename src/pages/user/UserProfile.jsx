import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Package, User, MapPin, CreditCard, LogOut, Plus, X, Trash2, Loader2, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import '../../styles/Profile.css';
import { useToast } from '../../components/common/ToastNotification';

export const UserProfile = () => {
  const { user, logout } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const defaultTab = searchParams.get('tab') || 'profile';
  
  const [activeTab, setActiveTab] = useState(defaultTab);
  const { updateUser } = useAuth();
  const { addToast } = useToast();

  // Address editing state
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [address, setAddress] = useState(user.address || {
    street: '123 E-Commerce St.',
    suite: 'Suite 100',
    city: 'San Francisco',
    state: 'CA',
    zip: '94107',
    country: 'United States'
  });

  // Payment method state
  const [isAddingPayment, setIsAddingPayment] = useState(false);
  const [newCard, setNewCard] = useState({
    number: '',
    expiry: '',
    cvv: '',
    holder: ''
  });

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const saveAddress = (e) => {
    e.preventDefault();
    updateUser({ address });
    setIsEditingAddress(false);
    addToast('Address updated successfully', 'success');
  };

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    setNewCard(prev => ({ ...prev, [name]: value }));
  };

  const addPaymentMethod = (e) => {
    e.preventDefault();
    if (newCard.number.length < 12) {
      addToast('Please enter a valid card number', 'error');
      return;
    }
    
    const formattedCard = {
      id: Date.now().toString(),
      type: 'Visa', // Dummy detection
      last4: newCard.number.slice(-4),
      expiry: newCard.expiry,
      holder: newCard.holder
    };

    const updatedMethods = [...(user.paymentMethods || []), formattedCard];
    updateUser({ paymentMethods: updatedMethods });
    setIsAddingPayment(false);
    setNewCard({ number: '', expiry: '', cvv: '', holder: '' });
    addToast('Payment method added', 'success');
  };

  const removePaymentMethod = (id) => {
    const updatedMethods = (user.paymentMethods || []).filter(m => m.id !== id);
    updateUser({ paymentMethods: updatedMethods });
    addToast('Payment method removed', 'info');
  };

  if (!user) return null; // Or redirect logic handled in ProtectedRoute

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs = [
    { id: 'profile', label: 'My Info', icon: <User className="w-5 h-5" /> },
    { id: 'orders', label: 'My Orders', icon: <Package className="w-5 h-5" /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin className="w-5 h-5" /> },
    { id: 'payment', label: 'Payment Methods', icon: <CreditCard className="w-5 h-5" /> },
  ];

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1 className="profile-title">My Account</h1>
        <p className="profile-subtitle">Manage your profile, orders, and preferences.</p>
      </div>

      <div className="profile-layout">
        {/* Sidebar */}
        <div className="profile-sidebar">
          <div className="sidebar-card">
            <div className="sidebar-user-info">
              <div className="user-avatar-large">
                {user.name.charAt(0)}
              </div>
              <h3 className="sidebar-name">{user.name}</h3>
              <p className="sidebar-email">{user.email}</p>
            </div>
            <nav className="sidebar-nav">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
              <hr className="sidebar-divider" />
              <button
                onClick={handleLogout}
                className="tab-btn logout-tab-btn"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="profile-content">
          <div className="content-card">
            
            {activeTab === 'profile' && (
              <div className="info-form animate-fade-in-up">
                <h2 className="section-h2">Personal Information</h2>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" defaultValue={user.name} className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input type="email" defaultValue={user.email} disabled className="form-input" style={{ backgroundColor: 'var(--gray-50)', color: 'var(--gray-500)' }} />
                  </div>
                </div>
                <button className="btn btn-primary btn-md" style={{ alignSelf: 'flex-start' }}>Save Changes</button>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="animate-fade-in-up">
                <h2 className="section-h2">Order History</h2>
                <UserOrders email={user.email} />
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="animate-fade-in-up">
                <h2 className="section-h2">Saved Addresses</h2>
                <div className="address-grid">
                  {isEditingAddress ? (
                    <form className="address-card editing" onSubmit={saveAddress} style={{ gridColumn: 'span 2' }}>
                      <div className="form-grid-2">
                        <div className="form-group">
                          <label className="form-label">Street Address</label>
                          <input type="text" name="street" value={address.street} onChange={handleAddressChange} className="form-input" required />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Suite / Apt (Optional)</label>
                          <input type="text" name="suite" value={address.suite} onChange={handleAddressChange} className="form-input" />
                        </div>
                        <div className="form-group">
                          <label className="form-label">City</label>
                          <input type="text" name="city" value={address.city} onChange={handleAddressChange} className="form-input" required />
                        </div>
                        <div className="form-group">
                          <label className="form-label">State / Province</label>
                          <input type="text" name="state" value={address.state} onChange={handleAddressChange} className="form-input" required />
                        </div>
                        <div className="form-group">
                          <label className="form-label">ZIP / Postal Code</label>
                          <input type="text" name="zip" value={address.zip} onChange={handleAddressChange} className="form-input" required />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Country</label>
                          <input type="text" name="country" value={address.country} onChange={handleAddressChange} className="form-input" required />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                        <button type="submit" className="btn btn-primary btn-sm">Save Address</button>
                        <button type="button" onClick={() => setIsEditingAddress(false)} className="btn btn-outline btn-sm">Cancel</button>
                      </div>
                    </form>
                  ) : (
                    <div className="address-card default">
                      <div className="address-badge">DEFAULT</div>
                      <h3 style={{ fontWeight: 600 }}>{user.name}</h3>
                      <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginTop: '0.5rem', lineHeight: 1.6 }}>
                        {address.street}{address.suite ? `, ${address.suite}` : ''}<br/>
                        {address.city}, {address.state} {address.zip}<br/>
                        {address.country}
                      </p>
                      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', fontSize: '0.875rem' }}>
                        <button 
                          onClick={() => setIsEditingAddress(true)}
                          style={{ color: 'var(--primary)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          Edit
                        </button>
                        <button style={{ color: 'var(--gray-500)', background: 'none', border: 'none', cursor: 'pointer' }}>Remove</button>
                      </div>
                    </div>
                  )}
                  {/* Add New Button */}
                  {!isEditingAddress && (
                    <button className="add-btn-dashed">
                      <MapPin className="w-8 h-8" style={{ marginBottom: '0.5rem' }} />
                      <span>Add New Address</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="animate-fade-in-up">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="section-h2" style={{ marginBottom: 0 }}>Payment Methods</h2>
                  {!isAddingPayment ? (
                    <button 
                      onClick={() => setIsAddingPayment(true)}
                      className="btn btn-secondary btn-sm flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" /> Add Card
                    </button>
                  ) : (
                    <button 
                      onClick={() => setIsAddingPayment(false)}
                      className="btn btn-ghost btn-sm flex items-center gap-1"
                    >
                      <X className="w-4 h-4" /> Cancel
                    </button>
                  )}
                </div>

                {isAddingPayment ? (
                  <div className="payment-form-card animate-fade-in">
                    <form onSubmit={addPaymentMethod}>
                      <div className="form-group mb-4">
                        <label className="form-label">Card Number</label>
                        <input 
                          type="text" 
                          name="number" 
                          value={newCard.number}
                          onChange={handleCardInputChange}
                          placeholder="0000 0000 0000 0000" 
                          className="form-input" 
                          required 
                        />
                      </div>
                      <div className="form-grid-2 mb-4">
                        <div className="form-group">
                          <label className="form-label">Expiry Date</label>
                          <input 
                            type="text" 
                            name="expiry" 
                            value={newCard.expiry}
                            onChange={handleCardInputChange}
                            placeholder="MM/YY" 
                            className="form-input" 
                            required 
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">CVV</label>
                          <input 
                            type="password" 
                            name="cvv" 
                            value={newCard.cvv}
                            onChange={handleCardInputChange}
                            placeholder="***" 
                            className="form-input" 
                            required 
                          />
                        </div>
                      </div>
                      <div className="form-group mb-6">
                        <label className="form-label">Cardholder Name</label>
                        <input 
                          type="text" 
                          name="holder" 
                          value={newCard.holder}
                          onChange={handleCardInputChange}
                          placeholder="John Doe" 
                          className="form-input" 
                          required 
                        />
                      </div>
                      <button type="submit" className="btn btn-primary w-full shadow-lg">Save Payment Method</button>
                    </form>
                  </div>
                ) : (
                  <div className="payment-card-grid">
                    {(user.paymentMethods || []).map(method => (
                      <div key={method.id} className="credit-card">
                        <button 
                          onClick={() => removePaymentMethod(method.id)} 
                          className="btn-remove-card"
                          title="Remove Card"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="card-top">
                          <div className="card-chip"></div>
                          <div className="card-type" style={{ fontSize: '1.25rem', fontWeight: 800, fontStyle: 'italic' }}>{method.type}</div>
                        </div>
                        <div className="card-number">{method.number}</div>
                        <div className="card-footer">
                          <div className="card-holder">
                            <div className="card-holder-label">Card Holder</div>
                            <div className="card-holder-name">{method.holder}</div>
                          </div>
                          <div className="card-expiry">
                            <div className="card-expiry-label">Expires</div>
                            <div className="card-expiry-value">{method.expiry}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <button 
                      onClick={() => setIsAddingPayment(true)}
                      className="add-btn-dashed"
                    >
                      <Plus className="w-8 h-8 mb-2" />
                      <span>Add New Card</span>
                    </button>
                  </div>
                )}
                
                {(user.paymentMethods || []).length === 0 && !isAddingPayment && (
                  <div className="empty-state mt-4">
                    <p style={{ color: 'var(--gray-500)' }}>No payment methods saved yet.</p>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

const UserOrders = ({ email }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/orders?email=${encodeURIComponent(email)}`);
        if (response.ok) {
          const data = await response.json();
          setOrders(data.sort((a, b) => new Date(b.date) - new Date(a.date)));
        }
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [email]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-gray-400">
        <Loader2 className="w-8 h-8 animate-spin mb-2" />
        <p>Syncing orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <Package className="empty-icon" />
        <p style={{ fontWeight: 600, color: 'var(--gray-600)' }}>No orders found</p>
        <p style={{ fontSize: '0.875rem', color: 'var(--gray-400)', marginTop: '0.25rem' }}>
          Looks like you haven't made any purchases yet.
        </p>
      </div>
    );
  }

  return (
    <div className="orders-list">
      {orders.map((order) => (
        <div key={order.id} className="order-item-card">
          <div className="order-item-header">
            <div className="order-meta">
              <span className="order-label">Order ID: <span className="font-mono text-gray-900">{order.id}</span></span>
              <div className="order-date-group flex items-center gap-1 text-xs text-gray-400 mt-1">
                <Calendar className="w-3 h-3" />
                <span>{new Date(order.date).toLocaleDateString()}</span>
              </div>
            </div>
            <div className={`order-status-badge ${order.status?.toLowerCase() === 'completed' ? 'status-completed' : 'status-pending'}`}>
              <CheckCircle2 className="w-3 h-3" />
              {order.status || 'Completed'}
            </div>
          </div>
          <div className="order-item-footer">
            <div className="order-stats">
              <div className="stat-group">
                <span className="stat-label text-xs uppercase tracking-wider text-gray-400">Total Paid</span>
                <span className="stat-value text-lg font-bold text-primary">${order.totalAmount?.toFixed(2) || '0.00'}</span>
              </div>
            </div>
            <button className="btn-view-details flex items-center gap-1">
              Receipt <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

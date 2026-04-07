import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Package, User, MapPin, CreditCard, LogOut, Plus, X, Trash2, Loader2, 
  ExternalLink, Calendar, CheckCircle2, Phone, Camera, Edit2, ShieldCheck, 
  MessageCircle, Smartphone, MapPinIcon, ChevronRight, Download
} from 'lucide-react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import '../../styles/Profile.css';
import { useToast } from '../../components/common/ToastNotification';

export const UserProfile = () => {
  const { user, logout, updateProfile, setUser } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const defaultTab = searchParams.get('tab') || 'profile';
  
  const [activeTab, setActiveTab] = useState(defaultTab);
  const { addToast } = useToast();

  // Profile Edit State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    dob: user?.dob || '',
    gender: user?.gender || '',
    bio: user?.bio || '',
    alternateEmail: user?.alternateEmail || ''
  });

  // OTP State
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpType, setOtpType] = useState('sms'); // 'sms' or 'whatsapp'
  const [otpCode, setOtpCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  // Address editing state
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [currentAddress, setCurrentAddress] = useState({
    label: 'Home',
    street: '',
    suite: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
    isDefault: false
  });

  // Image Upload State
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(profileData);
      setIsEditingProfile(false);
      addToast('Profile updated successfully', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);
    formData.append('email', user.email);

    setIsUploadingImage(true);
    try {
      const resp = await fetch('http://localhost:5000/api/profile/upload-image', {
        method: 'POST',
        body: formData
      });
      if (resp.ok) {
        const data = await resp.json();
        setUser(data.user);
        localStorage.setItem('ecommerce_user', JSON.stringify(data.user)); // PERSISTENCE FIX
        addToast('Profile picture updated', 'success');
      }
    } catch (err) {
      addToast('Failed to upload image', 'error');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const sendOtp = async (type) => {
    if (!profileData.phone) {
      addToast('Please enter a phone number first', 'info');
      setIsEditingProfile(true);
      return;
    }
    setOtpType(type);
    try {
      const resp = await fetch('http://localhost:5000/api/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: profileData.phone, type })
      });
      if (resp.ok) {
        setShowOtpModal(true);
        addToast(`OTP sent via ${type === 'sms' ? 'SMS' : 'WhatsApp'}`, 'success');
      } else {
        const data = await resp.json();
        addToast(data.message, 'error');
      }
    } catch (err) {
      addToast('Error sending OTP', 'error');
    }
  };

  const verifyOtp = async () => {
    setIsVerifying(true);
    try {
      const resp = await fetch('http://localhost:5000/api/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: profileData.phone, code: otpCode, email: user.email })
      });
      if (resp.ok) {
        const data = await resp.json();
        setUser(data.user);
        setShowOtpModal(false);
        setOtpCode('');
        addToast('Phone number verified!', 'success');
      } else {
        const data = await resp.json();
        addToast(data.message, 'error');
      }
    } catch (err) {
      addToast('Verification failed', 'error');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleAddressAction = (e) => {
    e.preventDefault();
    const updatedAddresses = editingAddressId 
      ? user.addresses.map(a => a.id === editingAddressId ? { ...currentAddress, id: a.id } : a)
      : [...(user.addresses || []), { ...currentAddress, id: Date.now() }];
    
    updateProfile({ addresses: updatedAddresses });
    setIsEditingAddress(false);
    setEditingAddressId(null);
    setCurrentAddress({ label: 'Home', street: '', suite: '', city: '', state: '', zip: '', country: 'United States', isDefault: false });
    addToast(editingAddressId ? 'Address updated' : 'Address added', 'success');
  };

  const deleteAddress = (id) => {
    const updatedAddresses = user.addresses.filter(a => a.id !== id);
    updateProfile({ addresses: updatedAddresses });
    addToast('Address deleted', 'info');
  };

  const tabs = [
    { id: 'profile', label: 'My Info', icon: <User className="w-5 h-5" /> },
    { id: 'orders', label: 'My Orders', icon: <Package className="w-5 h-5" /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin className="w-5 h-5" /> },
    { id: 'payment', label: 'Payment Methods', icon: <CreditCard className="w-5 h-5" /> },
  ];

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1 className="profile-title">Manage Account</h1>
        <p className="profile-subtitle">Update your details, track orders, and secure your account.</p>
      </div>

      <div className="profile-layout">
        {/* Sidebar */}
        <div className="profile-sidebar">
          <div className="sidebar-card">
            <div className="sidebar-user-info">
              <div className="user-avatar-container">
                {user.profileImage ? (
                  <img src={user.profileImage} alt="Profile" className="user-avatar-img" />
                ) : (
                  <div className="user-avatar-large">{user.name.charAt(0)}</div>
                )}
                <label className="avatar-upload-label">
                  <Camera className="w-4 h-4" />
                  <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
                  {isUploadingImage && <Loader2 className="upload-loader animate-spin" />}
                </label>
              </div>
              <h3 className="sidebar-name">{user.name}</h3>
              <p className="sidebar-email">{user.email}</p>
              {user.isPhoneVerified && (
                <div className="verification-badge-sm">
                  <ShieldCheck className="w-3 h-3" /> Verified
                </div>
              )}
            </div>
            <nav className="sidebar-nav">
              {tabs.map((tab) => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}>
                  {tab.icon} {tab.label}
                </button>
              ))}
              <hr className="sidebar-divider" />
              <button onClick={handleLogout} className="tab-btn logout-tab-btn"><LogOut className="w-5 h-5" /> Sign Out</button>
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="profile-content">
          <div className="content-card">
            
            {activeTab === 'profile' && (
              <div className="animate-fade-in">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="section-h2">Personal Details</h2>
                  <button onClick={() => setIsEditingProfile(!isEditingProfile)} className="btn btn-ghost btn-sm flex items-center gap-2">
                    {isEditingProfile ? <X className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
                    {isEditingProfile ? 'Cancel' : 'Edit Profile'}
                  </button>
                </div>

                {isEditingProfile ? (
                  <form onSubmit={saveProfile} className="profile-edit-form">
                    <div className="form-grid-2">
                      <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input type="text" name="name" value={profileData.name} onChange={handleProfileChange} className="form-input" required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input type="tel" name="phone" value={profileData.phone} onChange={handleProfileChange} placeholder="+91 00000 00000" className="form-input" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Date of Birth</label>
                        <input type="date" name="dob" value={profileData.dob} onChange={handleProfileChange} className="form-input" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Gender</label>
                        <select name="gender" value={profileData.gender} onChange={handleProfileChange} className="form-input">
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div className="form-group span-2">
                        <label className="form-label">Alternate Email</label>
                        <input type="email" name="alternateEmail" value={profileData.alternateEmail} onChange={handleProfileChange} className="form-input" />
                      </div>
                      <div className="form-group span-2">
                        <label className="form-label">Bio / About</label>
                        <textarea name="bio" value={profileData.bio} onChange={handleProfileChange} className="form-input" rows="3" placeholder="Tell us something about yourself..."></textarea>
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary mt-4">Save Profile Changes</button>
                  </form>
                ) : (
                  <div className="profile-display-grid">
                    <div className="display-item">
                      <span className="display-label">Full Name</span>
                      <p className="display-value">{user.name}</p>
                    </div>
                    <div className="display-item">
                      <span className="display-label">Email</span>
                      <p className="display-value">{user.email}</p>
                    </div>
                    <div className="display-item">
                      <span className="display-label">Mobile Number</span>
                      <div className="flex items-center gap-2">
                        <p className="display-value">{user.phone || 'Not provided'}</p>
                        {user.phone && (
                          user.isPhoneVerified ? (
                            <span className="verified-pill"><ShieldCheck className="w-3.5 h-3.5" /> Verified</span>
                          ) : (
                            <div className="otp-actions">
                              <button onClick={() => sendOtp('sms')} className="otp-btn sms">Verify via SMS</button>
                              <button onClick={() => sendOtp('whatsapp')} className="otp-btn wa">Verify via WhatsApp</button>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                    <div className="display-item">
                      <span className="display-label">Date of Birth</span>
                      <p className="display-value">{user.dob || '—'}</p>
                    </div>
                    {user.bio && (
                      <div className="display-item span-2">
                        <span className="display-label">Bio</span>
                        <p className="display-value">{user.bio}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="animate-fade-in">
                <h2 className="section-h2">Order History</h2>
                <UserOrders email={user.email} />
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="animate-fade-in">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="section-h2" style={{ marginBottom: 0 }}>Saved Addresses</h2>
                  {!isEditingAddress && (
                    <button onClick={() => setIsEditingAddress(true)} className="btn btn-secondary btn-sm flex items-center gap-2">
                      <Plus className="w-4 h-4" /> Add Address
                    </button>
                  )}
                </div>

                {isEditingAddress ? (
                  <form onSubmit={handleAddressAction} className="address-edit-form animate-fade-in">
                    <div className="form-grid-2">
                      <div className="form-group span-2">
                        <label className="form-label">Address Label (Home, Office, etc.)</label>
                        <input type="text" value={currentAddress.label} onChange={(e) => setCurrentAddress({...currentAddress, label: e.target.value})} className="form-input" required />
                      </div>
                      <div className="form-group span-2">
                        <label className="form-label">Street Address</label>
                        <input type="text" value={currentAddress.street} onChange={(e) => setCurrentAddress({...currentAddress, street: e.target.value})} className="form-input" required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">City</label>
                        <input type="text" value={currentAddress.city} onChange={(e) => setCurrentAddress({...currentAddress, city: e.target.value})} className="form-input" required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">State</label>
                        <input type="text" value={currentAddress.state} onChange={(e) => setCurrentAddress({...currentAddress, state: e.target.value})} className="form-input" required />
                      </div>
                    </div>
                    <div className="flex gap-3 mt-6">
                      <button type="submit" className="btn btn-primary">Save Address</button>
                      <button type="button" onClick={() => setIsEditingAddress(false)} className="btn btn-outline">Cancel</button>
                    </div>
                  </form>
                ) : (
                  <div className="address-row-list">
                    {(user.addresses || []).length === 0 ? (
                      <div className="empty-state">
                        <MapPinIcon className="empty-icon" />
                        <p>No addresses saved yet.</p>
                      </div>
                    ) : (
                      user.addresses.map(addr => (
                        <div key={addr.id} className="address-row-card">
                          <div className="addr-icon"><MapPin className="w-5 h-5" /></div>
                          <div className="addr-info">
                            <span className="addr-label">{addr.label}</span>
                            <p className="addr-text">{addr.street}, {addr.city}, {addr.state}</p>
                          </div>
                          <div className="addr-actions">
                            <button onClick={() => { setEditingAddressId(addr.id); setCurrentAddress(addr); setIsEditingAddress(true); }} className="addr-btn edit"><Edit2 className="w-4 h-4" /></button>
                            <button onClick={() => deleteAddress(addr.id)} className="addr-btn delete"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="animate-fade-in">
                <h2 className="section-h2">Payment Methods</h2>
                <div className="payment-card-grid">
                  {(user.paymentMethods || []).map(method => (
                    <div key={method.id} className="credit-card">
                      <div className="card-top">
                        <div className="card-chip"></div>
                        <div className="card-type">{method.type}</div>
                      </div>
                      <div className="card-number">**** **** **** {method.last4 || '0000'}</div>
                      <div className="card-footer">
                        <div className="card-holder">
                          <div className="card-holder-label">Holder</div>
                          <div className="card-holder-name">{method.holder}</div>
                        </div>
                        <div className="card-expiry">
                          <div className="card-expiry-label">Expires</div>
                          <div className="card-expiry-value">{method.expiry}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button className="add-btn-dashed">
                    <Plus className="w-8 h-8 mb-2" />
                    <span>Add New Mode</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* OTP Verification Modal */}
      {showOtpModal && (
        <div className="otp-modal-overlay">
          <div className="otp-modal animate-scale-in">
            <button className="close-modal" onClick={() => setShowOtpModal(false)}><X /></button>
            <div className="otp-icon-circle">
              {otpType === 'sms' ? <Smartphone className="w-8 h-8" /> : <MessageCircle className="w-8 h-8" />}
            </div>
            <h2>Verify Mobile Number</h2>
            <p>Enter the 6-digit code sent to <strong>{profileData.phone}</strong> via {otpType === 'sms' ? 'SMS' : 'WhatsApp'}.</p>
            
            <div className="otp-input-container">
              <input 
                type="text" 
                maxLength="6" 
                value={otpCode} 
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                className="otp-main-input"
              />
            </div>

            <button 
              onClick={verifyOtp} 
              disabled={isVerifying || otpCode.length < 6 || !otpCode}
              className="btn btn-primary w-full shadow-xl py-4 text-lg"
            >
              {isVerifying ? <Loader2 className="animate-spin" /> : 'Confirm & Verify'}
            </button>
            <p className="resend-text">Didn't receive code? <button onClick={() => sendOtp(otpType)}>Resend</button></p>
          </div>
        </div>
      )}
    </div>
  );
};

const UserOrders = ({ email }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const downloadReceipt = (order) => {
    const itemsHtml = (order.items || []).map(item => `
      <tr>
        <td style="padding: 10px 8px; border-bottom: 1px solid #f1f5f9; color: #1e293b;">${item.name || 'Product'}</td>
        <td style="padding: 10px 8px; border-bottom: 1px solid #f1f5f9; text-align: center; color: #64748b;">${item.quantity || 1}</td>
        <td style="padding: 10px 8px; border-bottom: 1px solid #f1f5f9; text-align: right; font-weight: 600; color: #0f172a;">&#8377;${parseFloat(item.price || 0).toFixed(2)}</td>
      </tr>
    `).join('');

    const receiptHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8" />
        <title>Receipt - ${order.orderId}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Arial', sans-serif; background: #fff; color: #1e293b; }
          .receipt { max-width: 600px; margin: 0 auto; padding: 40px 30px; }
          .header { background: #1e293b; color: white; padding: 28px 30px; text-align: center; border-radius: 12px 12px 0 0; }
          .header h1 { font-size: 28px; letter-spacing: 4px; margin-bottom: 4px; }
          .header p { opacity: 0.7; font-size: 13px; }
          .body { background: #fff; border: 1px solid #e2e8f0; border-top: none; padding: 32px; }
          .meta-row { display: flex; justify-content: space-between; margin-bottom: 24px; flex-wrap: wrap; gap: 12px; }
          .meta-item label { font-size: 11px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; display: block; margin-bottom: 4px; }
          .meta-item span { font-weight: 700; font-size: 15px; color: #0f172a; }
          .badge { display: inline-block; background: #dcfce7; color: #16a34a; padding: 3px 10px; border-radius: 99px; font-size: 12px; font-weight: 600; }
          table { width: 100%; border-collapse: collapse; margin: 24px 0; }
          thead th { background: #f8fafc; padding: 10px 8px; text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b; }
          thead th:last-child { text-align: right; }
          thead th:nth-child(2) { text-align: center; }
          .totals { border-top: 2px solid #e2e8f0; padding-top: 16px; }
          .total-row { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px; color: #64748b; }
          .total-row.grand { font-size: 18px; font-weight: 800; color: #0f172a; margin-top: 12px; padding-top: 12px; border-top: 1px solid #e2e8f0; }
          .footer { text-align: center; padding: 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px; font-size: 12px; color: #94a3b8; }
          @media print { body { -webkit-print-color-adjust: exact; } }
        </style>
      </head>
      <body>
        <div class="receipt">
          <div class="header">
            <h1>STORE.</h1>
            <p>Official Order Receipt</p>
          </div>
          <div class="body">
            <div class="meta-row">
              <div class="meta-item"><label>Order ID</label><span>#${order.orderId}</span></div>
              <div class="meta-item"><label>Date</label><span>${new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
              <div class="meta-item"><label>Status</label><span class="badge">${order.status || 'Completed'}</span></div>
            </div>
            <table>
              <thead><tr><th>Item</th><th>Qty</th><th style="text-align:right">Price</th></tr></thead>
              <tbody>${itemsHtml || '<tr><td colspan="3" style="padding:16px;text-align:center;color:#94a3b8">No item details available</td></tr>'}</tbody>
            </table>
            <div class="totals">
              <div class="total-row grand"><span>Total Amount</span><span>&#8377;${parseFloat(order.totalAmount || 0).toFixed(2)}</span></div>
            </div>
          </div>
          <div class="footer">&copy; ${new Date().getFullYear()} STORE. &mdash; Thank you for shopping with us!</div>
        </div>
      </body>
      </html>
    `;

    const blob = new Blob([receiptHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Receipt-${order.orderId}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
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

  if (loading) return <div className="flex flex-col items-center p-12"><Loader2 className="animate-spin w-8 h-8" /></div>;

  if (orders.length === 0) return <div className="empty-state"><Package className="empty-icon" /><p>No orders yet!</p></div>;

  return (
    <div className="premium-order-list">
      {orders.map((order) => (
        <div key={order.orderId} className="order-row-card">
          <div className="order-row-main">
            <div className="order-badge-container">
              <div className="order-row-id">#{order.orderId.slice(-6)}</div>
              <div className={`status-pill ${order.status?.toLowerCase() || 'completed'}`}>
                {order.status || 'Delivered'}
              </div>
            </div>

            <div className="order-row-content">
              <div className="order-row-info">
                <span className="label">Date Ordered</span>
                <span className="value">{new Date(order.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="order-row-info">
                <span className="label">Total Amount</span>
                <span className="value font-bold text-primary">₹{order.totalAmount.toFixed(2)}</span>
              </div>
              <div className="order-row-items-preview">
                <span className="label">Items Purchased</span>
                <div className="items-row">
                  {order.items ? order.items.map((item, idx) => (
                    <div key={item.id + idx} className="item-mini-thumb" title={item.name}>
                      <img src={item.image} alt="" />
                    </div>
                  )) : (
                    <div className="item-mini-thumb"><Package className="w-6 h-6 text-gray-300" /></div>
                  )}
                </div>
              </div>
            </div>

            <div className="order-row-actions">
              <button
                className="btn-icon-secondary"
                title="Download Receipt"
                onClick={() => downloadReceipt(order)}
              >
                <Download className="w-4 h-4" />
              </button>
              <button className="btn-row-details">
                Details <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Package, Users, DollarSign, TrendingUp } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useToast } from '../../components/common/ToastNotification';
import '../../styles/AdminDashboard.css';

const revenueData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 2000 },
  { name: 'Apr', revenue: 2780 },
  { name: 'May', revenue: 1890 },
  { name: 'Jun', revenue: 2390 },
  { name: 'Jul', revenue: 3490 },
];

const categoryData = [
  { name: 'Electronics', sales: 400 },
  { name: 'Fashion', sales: 300 },
  { name: 'Home', sales: 300 },
  { name: 'Sports', sales: 200 },
];

export const AdminDashboard = () => {
  const { products, users, resetData } = useAdmin();
  const { addToast } = useToast();

  const handleReset = () => {
    if (window.confirm('This will delete ALL custom products, users, cart, and wishlist. Are you sure?')) {
      addToast('System data is being reset... please wait.', 'info');
      resetData();
    }
  };

  const totalProducts = products.length;
  const activeUsers = users.filter(u => u.status === 'Active').length;
  const outOfStock = products.filter(p => p.stock === 0).length;

  return (
    <div className="admin-page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">Welcome back, Admin. Here's what's happening today.</p>
        </div>
        <button 
          onClick={handleReset}
          className="btn-reset-danger"
        >
          Reset System Data
        </button>
      </div>

      {/* Quick Stats Grid */}
      <div className="stats-grid">
        <div className="stats-card">
          <div className="stat-icon-wrapper blue">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="stat-label">Total Revenue</p>
            <h3 className="stat-value">$24,500</h3>
          </div>
        </div>

        <div className="stats-card">
          <div className="stat-icon-wrapper green">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="stat-label">Total Products</p>
            <h3 className="stat-value">{totalProducts}</h3>
          </div>
        </div>

        <div className="stats-card">
          <div className="stat-icon-wrapper purple">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="stat-label">Active Users</p>
            <h3 className="stat-value">{activeUsers}</h3>
          </div>
        </div>

        <div className="stats-card">
          <div className="stat-icon-wrapper red">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="stat-label">Out of Stock</p>
            <h3 className="stat-value">{outOfStock}</h3>
          </div>
        </div>
      </div>

      {/* Charts Area */}
      <div className="charts-grid">
        {/* Revenue Line Chart */}
        <div className="chart-card">
          <h3 className="chart-title">Revenue Overview (7 Months)</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <Line type="monotone" dataKey="revenue" stroke="#dc2626" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <CartesianGrid stroke="#f3f4f6" strokeDasharray="5 5" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" tick={{ fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" tick={{ fill: '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: 'transparent', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Bar Chart */}
        <div className="chart-card">
          <h3 className="chart-title">Sales by Category</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid stroke="#f3f4f6" strokeDasharray="5 5" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" tick={{ fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" tick={{ fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f3f4f6' }}
                  contentStyle={{ backgroundColor: '#111827', borderColor: 'transparent', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="sales" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

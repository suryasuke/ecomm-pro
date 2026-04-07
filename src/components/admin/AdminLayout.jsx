import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Users, LogOut, Store, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/cn';
import '../../styles/AdminLayout.css';

export const AdminLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Products', path: '/admin/products', icon: Package },
    { label: 'Users', path: '/admin/users', icon: Users },
  ];

  return (
    <div className={cn("admin-layout", isSidebarOpen && "sidebar-open")}>
      {/* Mobile Top Header */}
      <header className="mobile-admin-header">
        <button 
          className="admin-sidebar-toggle"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <span className="mobile-admin-title">STORE. Admin</span>
        <div className="w-6" /> {/* Spacer */}
      </header>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="admin-sidebar-overlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn("admin-sidebar", isSidebarOpen && "show")}>
        <div className="sidebar-header">
          <Store className="sidebar-logo-icon" />
          <span className="sidebar-title">STORE Admin</span>
        </div>
        
        <div className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              onClick={() => setIsSidebarOpen(false)} // Close on click for mobile
              className={({ isActive }) => cn(
                "admin-nav-item",
                isActive ? "active" : "inactive"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="sidebar-footer">
          <button 
            onClick={() => navigate('/')}
            className="sidebar-footer-btn store"
          >
            <Store className="w-5 h-5" /> Return to Store
          </button>
          <button 
            onClick={handleLogout}
            className="sidebar-footer-btn logout"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
};

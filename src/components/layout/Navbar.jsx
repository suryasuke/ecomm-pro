import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, Menu, X, LogOut } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { SearchBar } from './SearchBar';
import '../../styles/Navbar.css';

export const Navbar = () => {
  const { totalItems } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const { wishlist } = useWishlist();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          
          {/* Logo */}
          <div className="logo-section">
            <Link to="/" className="logo">
              STORE.
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/products" className="nav-link">Shop</Link>
            <Link to="/products?category=Electronics" className="nav-link">Electronics</Link>
            <Link to="/products?category=Fashion" className="nav-link">Fashion</Link>
            <Link to="/admin" className="nav-link nav-admin-badge">Admin</Link>
          </div>

          {/* Search Bar - Desktop */}
          <SearchBar />

          {/* Icons Context */}
          <div className="nav-actions">
            <Link to="/wishlist" className="icon-link">
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="badge">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="icon-link">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="badge">
                  {totalItems}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="user-profile">
                <Link to="/profile" className="icon-link flex items-center gap-2">
                  <User className="w-5 h-5" />
                </Link>
                {/* Simple dropdown */}
                <div className="user-dropdown">
                  <div className="dropdown-header">
                    <p className="dropdown-user-name">{user?.name}</p>
                    <p className="dropdown-user-email">{user?.email}</p>
                  </div>
                  <Link to="/profile" className="dropdown-item">My Profile</Link>
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="dropdown-item admin">Admin Panel</Link>
                  )}
                  <Link to="/profile?tab=orders" className="dropdown-item">Orders</Link>
                  <button 
                    onClick={handleLogout}
                    className="dropdown-item logout-btn"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-ghost-white">
                <User className="w-4 h-4" />
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="mobile-controls">
            <Link to="/cart" className="icon-link">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="badge">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="mobile-menu-btn"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-content">
            <SearchBar mobile />
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="mobile-nav-link">Home</Link>
            <Link to="/products" onClick={() => setIsMenuOpen(false)} className="mobile-nav-link">All Products</Link>
            <Link to="/wishlist" onClick={() => setIsMenuOpen(false)} className="mobile-nav-link flex justify-between">
              Wishlist <Heart className="w-4 h-4" />
            </Link>
            
            <div className="mobile-menu-user-divider">
              {isAuthenticated ? (
                <>
                  <div className="mobile-menu-user-info">
                    <div className="user-avatar-mobile">
                      {user?.name?.charAt(0)}
                    </div>
                    <div>
                      <p className="mobile-user-name">{user?.name}</p>
                      <p className="mobile-user-email">{user?.email}</p>
                    </div>
                  </div>
                  <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="mobile-nav-link">My Profile</Link>
                  {user?.role === 'admin' && (
                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="mobile-nav-link mobile-admin-btn">
                      Admin Panel
                    </Link>
                  )}
                  <button onClick={handleLogout} className="mobile-nav-link logout-btn-mobile">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="mobile-nav-link">
                    Login / Register
                  </Link>
                  <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="mobile-nav-link mobile-admin-btn">
                    Admin Portal
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

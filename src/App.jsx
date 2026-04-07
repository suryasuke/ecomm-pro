import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './components/common/ToastNotification';
import { ScrollToTop } from './components/common/ScrollToTop';

// Layout Components
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Routing
import { ProtectedRoute } from './routes/ProtectedRoute';

// Pages
import { Home } from './pages/shop/Home';
import { ProductListing } from './pages/shop/ProductListing';
import { ProductDetails } from './pages/shop/ProductDetails';
import { Wishlist } from './pages/shop/Wishlist';
import { Contact } from './pages/info/Contact';
import { PrivacyPolicy } from './pages/info/PrivacyPolicy';
import { FAQ } from './pages/info/FAQ';
import { Shipping } from './pages/info/Shipping';
import { Terms } from './pages/info/Terms';
import { Returns } from './pages/info/Returns';

import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminProducts } from './pages/admin/AdminProducts';
import { AdminUsers } from './pages/admin/AdminUsers';

// Auth Pages
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { UserProfile } from './pages/user/UserProfile';

// Cart & Checkout
import { Cart } from './pages/cart/Cart';
import { Checkout } from './pages/cart/Checkout';
import { PaymentUI } from './pages/cart/PaymentUI';
import { OrderSuccess } from './pages/cart/OrderSuccess';
import { AIChatBot } from './components/common/AIChatBot';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <main key={location.pathname} className="main-content animate-fade-in-up">
      <Routes location={location}>
        {/* Public Shop Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductListing />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/returns" element={<Returns />} />
        
        {/* Public Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Context/Cart basic routes (public viewable, require auth for checkout) */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />

        {/* Protected Routes */}
        <Route path="/profile" element={
          <ProtectedRoute>
            <UserProfile />
          </ProtectedRoute>
        } />
        <Route path="/checkout" element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        } />
        <Route path="/payment" element={
          <ProtectedRoute requireState="totalAmount">
            <PaymentUI />
          </ProtectedRoute>
        } />
        <Route path="/order-success" element={
          <ProtectedRoute requireState="orderId">
            <OrderSuccess />
          </ProtectedRoute>
        } />
      </Routes>
    </main>
  );
};

import { AdminProvider } from './context/AdminContext';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="users" element={<AdminUsers />} />
      </Route>

      <Route path="/*" element={
        <div className="app-shell">
          <Navbar />
          <AnimatedRoutes />
          <Footer />
          <AIChatBot />
        </div>
      } />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <AdminProvider>
          <CartProvider>
            <WishlistProvider>
              <ToastProvider>
                <AppRoutes />
              </ToastProvider>
            </WishlistProvider>
          </CartProvider>
        </AdminProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { LoginForm } from './components/auth/LoginForm';
import { RegisterForm } from './components/auth/RegisterForm';
import { Dashboard } from './pages/Dashboard';
import { BrowseProducts } from './pages/BrowseProducts';
import { Cart } from './pages/Cart';
import { AddProduct } from './pages/AddProduct';
import { MyListings } from './pages/MyListings';
import { Checkout } from './pages/Checkout';
import { PreviousPurchases } from './pages/PreviousPurchases';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';
import { CookiePolicy } from './pages/CookiePolicy';
import { AboutUs } from './pages/AboutUs';
import { HowItWorks } from './pages/HowItWorks';
import { Sustainability } from './pages/Sustainability';

const PrivateRoute: React.FC<{ children: React.ReactNode; requiredRole?: 'buyer' | 'seller' }> = ({ 
  children, 
  requiredRole 
}) => {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/dashboard" />;
  }
  
  return <>{children}</>;
};

const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-slate-50">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Navigate to="/login" />} />
              <Route path="/login" element={
                <PublicRoute>
                  <LoginForm />
                </PublicRoute>
              } />
              <Route path="/register" element={
                <PublicRoute>
                  <RegisterForm />
                </PublicRoute>
              } />

              {/* Public Info Pages */}
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/cookies" element={<CookiePolicy />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/sustainability" element={<Sustainability />} />

              {/* Private Routes */}
              <Route path="/dashboard" element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              } />

              {/* Buyer Routes */}
              <Route path="/browse" element={
                <PrivateRoute requiredRole="buyer">
                  <BrowseProducts />
                </PrivateRoute>
              } />
              <Route path="/cart" element={
                <PrivateRoute requiredRole="buyer">
                  <Cart />
                </PrivateRoute>
              } />
              <Route path="/checkout" element={
                <PrivateRoute requiredRole="buyer">
                  <Checkout />
                </PrivateRoute>
              } />
              <Route path="/previous-purchases" element={
                <PrivateRoute requiredRole="buyer">
                  <PreviousPurchases />
                </PrivateRoute>
              } />

              {/* Seller Routes */}
              <Route path="/add-product" element={
                <PrivateRoute requiredRole="seller">
                  <AddProduct />
                </PrivateRoute>
              } />
              <Route path="/my-listings" element={
                <PrivateRoute requiredRole="seller">
                  <MyListings />
                </PrivateRoute>
              } />

              {/* Catch all */}
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
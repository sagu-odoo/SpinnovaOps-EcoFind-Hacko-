import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, ShoppingCart, User, Search, Plus, Package } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { getItemCount } = useCart();
  const location = useLocation();

  const isBuyer = user?.role === 'buyer';
  const isSeller = user?.role === 'seller';

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mobile-padding">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group flex-shrink-0">
            <div className="p-2 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl group-hover:from-emerald-200 group-hover:to-emerald-300 transition-all duration-300 transform group-hover:scale-110">
              <Leaf className="h-6 w-6 text-emerald-600" />
            </div>
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-800 bg-clip-text text-transparent">EcoFinds</span>
          </Link>

          {/* Navigation */}
          {isAuthenticated && (
            <nav className="hidden md:flex items-center space-x-4 lg:space-x-8">
              {isBuyer && (
                <>
                  <Link
                    to="/browse"
                    className={`flex items-center space-x-1 lg:space-x-2 px-2 lg:px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 text-sm lg:text-base ${
                      location.pathname === '/browse'
                        ? 'bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-700 shadow-md'
                        : 'text-slate-600 hover:text-emerald-600 hover:bg-emerald-50'
                    }`}
                  >
                    <Search className="h-4 w-4" />
                    <span className="hidden lg:inline">Browse</span>
                  </Link>
                  <Link
                    to="/previous-purchases"
                    className={`flex items-center space-x-1 lg:space-x-2 px-2 lg:px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 text-sm lg:text-base ${
                      location.pathname === '/previous-purchases'
                        ? 'bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-700 shadow-md'
                        : 'text-slate-600 hover:text-emerald-600 hover:bg-emerald-50'
                    }`}
                  >
                    <Package className="h-4 w-4" />
                    <span className="hidden lg:inline">My Orders</span>
                  </Link>
                </>
              )}
              
              {isSeller && (
                <>
                  <Link
                    to="/my-listings"
                    className={`flex items-center space-x-1 lg:space-x-2 px-2 lg:px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 text-sm lg:text-base ${
                      location.pathname === '/my-listings'
                        ? 'bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-700 shadow-md'
                        : 'text-slate-600 hover:text-emerald-600 hover:bg-emerald-50'
                    }`}
                  >
                    <Package className="h-4 w-4" />
                    <span className="hidden lg:inline">My Listings</span>
                  </Link>
                  <Link
                    to="/add-product"
                    className={`flex items-center space-x-1 lg:space-x-2 px-2 lg:px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 text-sm lg:text-base ${
                      location.pathname === '/add-product'
                        ? 'bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-700 shadow-md'
                        : 'text-slate-600 hover:text-emerald-600 hover:bg-emerald-50'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                    <span className="hidden lg:inline">Add Product</span>
                  </Link>
                </>
              )}
            </nav>
          )}

          {/* Right side */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {isAuthenticated ? (
              <>
                {isBuyer && (
                  <Link
                    to="/cart"
                    className="relative p-2 sm:p-3 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all duration-300 transform hover:scale-110"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    {getItemCount() > 0 && (
                      <span className="absolute -top-1 -right-1 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white text-xs rounded-full h-5 w-5 sm:h-6 sm:w-6 flex items-center justify-center shadow-lg animate-pulse">
                        {getItemCount()}
                      </span>
                    )}
                  </Link>
                )}
                
                <Link
                  to="/dashboard"
                  className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-2 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all duration-300 transform hover:scale-105"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden sm:block">{user?.username}</span>
                </Link>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="transform hover:scale-105"
                >
                  Logout
                </Button>
              </>
            ) : (
              <div className="flex space-x-1 sm:space-x-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
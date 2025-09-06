import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { User, Mail, Phone, MapPin, Edit2, Save, X, ShoppingBag, Package, Plus, Eye } from 'lucide-react';
import { authAPI } from '../utils/api';

export const Dashboard: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSave = async () => {
    try {
      const response = await authAPI.updateProfile(formData);
      updateUser(response.data.user);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };

  const handleCancel = () => {
    setFormData({
      username: user?.username || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
    });
    setIsEditing(false);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">My Dashboard</h1>
          <p className="text-slate-600">
            Welcome back, {user?.username}! Manage your profile and account settings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-2">
            <Card>
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-xl font-semibold text-slate-800">Profile Information</h2>
                {!isEditing ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit2 className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                ) : (
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={handleSave}
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCancel}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center">
                    <User className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">{user?.username}</h3>
                    <p className="text-slate-600">{user?.role === 'buyer' ? 'Buyer' : 'Seller'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Username"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                  
                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                  
                  <Input
                    label="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    placeholder="Enter your phone number"
                  />
                  
                  <Input
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    placeholder="Enter your address"
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            <Card>
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Account Overview</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <User className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Account Type</p>
                    <p className="font-medium capitalize">{user?.role}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Email Status</p>
                    <p className="font-medium text-green-600">Verified</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Member Since</p>
                    <p className="font-medium">{new Date(user?.createdAt || '').toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {user?.role === 'seller' ? (
                  <>
                    <Link to="/my-listings" className="block">
                      <Button variant="outline" className="w-full justify-start">
                        <Package className="h-4 w-4 mr-2" />
                        Manage Listings
                      </Button>
                    </Link>
                    <Link to="/add-product" className="block">
                      <Button variant="outline" className="w-full justify-start">
                        <Plus className="h-4 w-4 mr-2" />
                        Add New Product
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/browse" className="block">
                      <Button variant="outline" className="w-full justify-start">
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Browse Products
                      </Button>
                    </Link>
                    <Link to="/previous-purchases" className="block">
                      <Button variant="outline" className="w-full justify-start">
                        <Eye className="h-4 w-4 mr-2" />
                        View Orders
                      </Button>
                    </Link>
                    <Link to="/cart" className="block">
                      <Button variant="outline" className="w-full justify-start">
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Shopping Cart
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </Card>

            {/* Welcome Message for Buyers */}
            {user?.role === 'buyer' && (
              <Card className="bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-200">
                <div className="text-center">
                  <div className="inline-flex p-3 bg-emerald-100 rounded-full mb-4">
                    <ShoppingBag className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">
                    Ready to Shop?
                  </h3>
                  <p className="text-slate-600 text-sm mb-4">
                    Discover 10+ amazing pre-owned products from our sustainable marketplace!
                  </p>
                  <Link to="/browse">
                    <Button size="sm" className="bg-gradient-to-r from-emerald-600 to-emerald-700">
                      Browse All Products
                    </Button>
                  </Link>
                </div>
              </Card>
            )}

            {/* Welcome Message for Sellers */}
            {user?.role === 'seller' && (
              <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
                <div className="text-center">
                  <div className="inline-flex p-3 bg-purple-100 rounded-full mb-4">
                    <Plus className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">
                    Start Selling Today!
                  </h3>
                  <p className="text-slate-600 text-sm mb-4">
                    List your pre-owned items and connect with eco-conscious buyers.
                  </p>
                  <Link to="/add-product">
                    <Button size="sm" className="bg-gradient-to-r from-purple-600 to-purple-700">
                      Add Your First Product
                    </Button>
                  </Link>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Featured Products Section for Buyers */}
        {user?.role === 'buyer' && (
          <div className="mt-12">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Featured Products</h2>
                <p className="text-slate-600">Discover amazing deals from our marketplace</p>
              </div>
              <Link to="/browse">
                <Button variant="outline">
                  View All Products
                  <Eye className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Sample featured products */}
              <Card className="hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <div className="h-48 bg-gradient-to-br from-emerald-100 to-slate-100 rounded-lg mb-4 overflow-hidden">
                  <img 
                    src="https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=600" 
                    alt="MacBook Pro" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">MacBook Pro 13-inch</h3>
                <p className="text-slate-600 text-sm mb-3">Excellent condition with 8GB RAM, 256GB SSD</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-emerald-600">$899.99</span>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Excellent</span>
                </div>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <div className="h-48 bg-gradient-to-br from-emerald-100 to-slate-100 rounded-lg mb-4 overflow-hidden">
                  <img 
                    src="https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=600" 
                    alt="Vintage Leather Jacket" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">Vintage Leather Jacket</h3>
                <p className="text-slate-600 text-sm mb-3">Authentic vintage brown leather from the 80s</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-emerald-600">$125.50</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Good</span>
                </div>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <div className="h-48 bg-gradient-to-br from-emerald-100 to-slate-100 rounded-lg mb-4 overflow-hidden">
                  <img 
                    src="https://images.pexels.com/photos/1298601/pexels-photo-1298601.jpeg?auto=compress&cs=tinysrgb&w=600" 
                    alt="Nintendo Switch" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">Nintendo Switch Console</h3>
                <p className="text-slate-600 text-sm mb-3">Includes dock, controllers, and 3 games</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-emerald-600">$275.00</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Good</span>
                </div>
              </Card>
            </div>
            
            <div className="text-center mt-8">
              <Link to="/browse">
                <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-emerald-700">
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Explore All 10 Products
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Seller Stats Preview */}
        {user?.role === 'seller' && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Your Selling Journey</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="text-center">
                <div className="inline-flex p-4 bg-emerald-100 rounded-2xl mb-4">
                  <Package className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">0</h3>
                <p className="text-slate-600">Products Listed</p>
                <Link to="/add-product" className="block mt-3">
                  <Button size="sm" variant="outline">Add Product</Button>
                </Link>
              </Card>
              
              <Card className="text-center">
                <div className="inline-flex p-4 bg-blue-100 rounded-2xl mb-4">
                  <Eye className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">0</h3>
                <p className="text-slate-600">Total Views</p>
              </Card>
              
              <Card className="text-center">
                <div className="inline-flex p-4 bg-purple-100 rounded-2xl mb-4">
                  <Mail className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">$0.00</h3>
                <p className="text-slate-600">Total Earnings</p>
              </Card>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};
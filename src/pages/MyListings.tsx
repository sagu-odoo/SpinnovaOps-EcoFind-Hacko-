import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { ProductCard } from '../components/products/ProductCard';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Product } from '../types';
import { productsAPI } from '../utils/api';
import { Plus, Edit, Trash2, Package, Loader } from 'lucide-react';

export const MyListings: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadMyListings();
  }, []);

  const loadMyListings = async () => {
    setIsLoading(true);
    try {
      const response = await productsAPI.getMyListings();
      setProducts(response.data.products || []);
    } catch (error) {
      console.error('Failed to load listings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (productId: string) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await productsAPI.delete(productId);
        setProducts(prev => prev.filter(p => p.id !== productId));
      } catch (error) {
        console.error('Failed to delete product:', error);
      }
    }
  };

  const handleEdit = (productId: string) => {
    navigate(`/edit-product/${productId}`);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <Loader className="h-8 w-8 animate-spin text-emerald-600 mx-auto mb-4" />
              <p className="text-slate-600">Loading your listings...</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">My Listings</h1>
            <p className="text-slate-600">
              Manage your product listings and track their performance
            </p>
          </div>
          
          <Link to="/add-product">
            <Button size="lg" className="flex items-center space-x-2">
              <Plus className="h-5 w-5" />
              <span>Add Product</span>
            </Button>
          </Link>
        </div>

        {products.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-800 mb-2">No listings yet</h3>
              <p className="text-slate-600 mb-6">
                Start selling by creating your first product listing
              </p>
              <Link to="/add-product">
                <Button size="lg">
                  <Plus className="h-5 w-5 mr-2" />
                  Create Your First Listing
                </Button>
              </Link>
            </div>
          </Card>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-emerald-100 rounded-lg">
                    <Package className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">{products.length}</p>
                    <p className="text-sm text-slate-600">Total Listings</p>
                  </div>
                </div>
              </Card>
              
              <Card>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Package className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">
                      {products.filter(p => p.availability).length}
                    </p>
                    <p className="text-sm text-slate-600">Active Listings</p>
                  </div>
                </div>
              </Card>
              
              <Card>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <Package className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">
                      ${products.reduce((sum, p) => sum + p.price, 0).toFixed(2)}
                    </p>
                    <p className="text-sm text-slate-600">Total Value</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map(product => (
                <div key={product.id} className="relative group">
                  <ProductCard
                    product={product}
                    onClick={() => navigate(`/product/${product.id}`)}
                    showAddToCart={false}
                  />
                  
                  {/* Action Buttons Overlay */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 space-y-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit(product.id);
                      }}
                      className="w-8 h-8 p-0"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(product.id);
                      }}
                      className="w-8 h-8 p-0 bg-red-600 hover:bg-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="absolute bottom-2 left-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      product.availability 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.availability ? 'Active' : 'Sold'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};
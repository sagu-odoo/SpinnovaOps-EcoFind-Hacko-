import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Package, Calendar, Star, Download, Eye, ShoppingBag } from 'lucide-react';
import { ordersAPI } from '../utils/api';
import { Order } from '../types';

export const PreviousPurchases: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setIsLoading(true);
    try {
      const response = await ordersAPI.getMyOrders();
      setOrders(response.data.orders || []);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'confirmed':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <Package className="h-4 w-4" />;
      case 'shipped':
        return <Package className="h-4 w-4" />;
      case 'confirmed':
        return <Calendar className="h-4 w-4" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-600">Loading your purchase history...</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Previous Purchases</h1>
          <p className="text-slate-600">
            View and manage your order history and track deliveries
          </p>
        </div>

        {orders.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <ShoppingBag className="h-16 w-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-800 mb-2">No purchases yet</h3>
              <p className="text-slate-600 mb-6">
                Start shopping to see your order history here
              </p>
              <Button onClick={() => window.location.href = '/browse'}>
                Browse Products
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-emerald-100 rounded-lg">
                    <Package className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">{orders.length}</p>
                    <p className="text-sm text-slate-600">Total Orders</p>
                  </div>
                </div>
              </Card>
              
              <Card>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Package className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">
                      {orders.filter(o => o.status === 'delivered').length}
                    </p>
                    <p className="text-sm text-slate-600">Delivered</p>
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
                      {orders.filter(o => o.status === 'shipped').length}
                    </p>
                    <p className="text-sm text-slate-600">In Transit</p>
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
                      ${orders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}
                    </p>
                    <p className="text-sm text-slate-600">Total Spent</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Orders List */}
            <div className="space-y-4">
              {orders.map(order => (
                <Card key={order.id} className="hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-slate-100 rounded-lg flex items-center justify-center">
                        <Package className="h-8 w-8 text-emerald-600" />
                      </div>
                      
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-slate-800">Order #{order.id.slice(-8)}</h3>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center space-x-1 ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                            <span className="capitalize">{order.status}</span>
                          </span>
                        </div>
                        <p className="text-sm text-slate-600">
                          {order.items.length} item{order.items.length !== 1 ? 's' : ''} • 
                          Ordered on {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-lg font-semibold text-emerald-600">
                          ${order.total.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      
                      {order.status === 'delivered' && (
                        <Button
                          variant="ghost"
                          size="sm"
                        >
                          <Star className="h-4 w-4 mr-2" />
                          Review
                        </Button>
                      )}
                      
                      <Button
                        variant="ghost"
                        size="sm"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Invoice
                      </Button>
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <div className="flex space-x-4 overflow-x-auto">
                      {order.items.slice(0, 3).map((item, index) => (
                        <div key={index} className="flex-shrink-0 flex items-center space-x-2">
                          <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-slate-100 rounded-lg flex items-center justify-center">
                            {item.product.images.length > 0 ? (
                              <img
                                src={item.product.images[0]}
                                alt={item.product.title}
                                className="w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <span className="text-lg">📦</span>
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-800 truncate max-w-32">
                              {item.product.title}
                            </p>
                            <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                          </div>
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <div className="flex-shrink-0 flex items-center text-sm text-slate-500">
                          +{order.items.length - 3} more items
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Order Details Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800">
                  Order Details #{selectedOrder.id.slice(-8)}
                </h2>
                <Button
                  variant="ghost"
                  onClick={() => setSelectedOrder(null)}
                >
                  ×
                </Button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full flex items-center space-x-2 ${getStatusColor(selectedOrder.status)}`}>
                    {getStatusIcon(selectedOrder.status)}
                    <span className="capitalize">{selectedOrder.status}</span>
                  </span>
                  <p className="text-sm text-slate-600">
                    Ordered on {new Date(selectedOrder.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800 mb-4">Items Ordered</h3>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4 p-3 bg-slate-50 rounded-lg">
                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-slate-100 rounded-lg flex items-center justify-center">
                          {item.product.images.length > 0 ? (
                            <img
                              src={item.product.images[0]}
                              alt={item.product.title}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <span className="text-2xl">📦</span>
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-slate-800">{item.product.title}</h4>
                          <p className="text-sm text-slate-600">{item.product.description}</p>
                          <p className="text-sm text-slate-500">Quantity: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-slate-800">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-emerald-600">${selectedOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
};
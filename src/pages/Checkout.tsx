import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { useCart } from '../contexts/CartContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { CreditCard, Lock, ShoppingBag } from 'lucide-react';
import { ordersAPI } from '../utils/api';

export const Checkout: React.FC = () => {
  const { items, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
  });
  
  const [shippingData, setShippingData] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
  });
  
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // Create order
      await ordersAPI.create(items, getTotalPrice());
      
      // Clear cart
      clearCart();
      
      // Navigate to success page
      navigate('/order-success');
    } catch (error) {
      console.error('Order failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-20">
            <ShoppingBag className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-slate-800 mb-2">No items in cart</h2>
            <p className="text-slate-600 mb-8">Add some products to your cart before checkout</p>
            <Button onClick={() => navigate('/browse')}>
              Browse Products
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Checkout</h1>
          <p className="text-slate-600">Complete your purchase securely</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Forms */}
            <div className="space-y-8">
              {/* Shipping Information */}
              <Card>
                <h2 className="text-xl font-semibold text-slate-800 mb-6">Shipping Information</h2>
                <div className="space-y-4">
                  <Input
                    label="Full Name *"
                    name="fullName"
                    value={shippingData.fullName}
                    onChange={handleShippingChange}
                    required
                  />
                  
                  <Input
                    label="Address *"
                    name="address"
                    value={shippingData.address}
                    onChange={handleShippingChange}
                    required
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="City *"
                      name="city"
                      value={shippingData.city}
                      onChange={handleShippingChange}
                      required
                    />
                    
                    <Input
                      label="Postal Code *"
                      name="postalCode"
                      value={shippingData.postalCode}
                      onChange={handleShippingChange}
                      required
                    />
                  </div>
                  
                  <Input
                    label="Phone Number *"
                    name="phone"
                    value={shippingData.phone}
                    onChange={handleShippingChange}
                    required
                  />
                </div>
              </Card>

              {/* Payment Information */}
              <Card>
                <div className="flex items-center space-x-2 mb-6">
                  <CreditCard className="h-5 w-5 text-slate-600" />
                  <h2 className="text-xl font-semibold text-slate-800">Payment Information</h2>
                  <Lock className="h-4 w-4 text-emerald-600" />
                </div>
                
                <div className="space-y-4">
                  <Input
                    label="Cardholder Name *"
                    name="cardholderName"
                    value={paymentData.cardholderName}
                    onChange={handlePaymentChange}
                    required
                  />
                  
                  <Input
                    label="Card Number *"
                    name="cardNumber"
                    value={paymentData.cardNumber}
                    onChange={handlePaymentChange}
                    placeholder="1234 5678 9012 3456"
                    required
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Expiry Date *"
                      name="expiryDate"
                      value={paymentData.expiryDate}
                      onChange={handlePaymentChange}
                      placeholder="MM/YY"
                      required
                    />
                    
                    <Input
                      label="CVV *"
                      name="cvv"
                      value={paymentData.cvv}
                      onChange={handlePaymentChange}
                      placeholder="123"
                      required
                    />
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-emerald-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Lock className="h-4 w-4 text-emerald-600" />
                    <span className="text-sm text-emerald-800">Your payment information is secure and encrypted</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Column - Order Summary */}
            <div>
              <Card>
                <h2 className="text-xl font-semibold text-slate-800 mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  {items.map(item => (
                    <div key={item.product.id} className="flex items-center space-x-3">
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
                      
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-800 truncate">{item.product.title}</p>
                        <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                      </div>
                      
                      <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Subtotal</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-slate-600">Shipping</span>
                    <span className="text-emerald-600">Free</span>
                  </div>
                  
                  <div className="flex justify-between text-lg font-semibold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-emerald-600">${getTotalPrice().toFixed(2)}</span>
                  </div>
                </div>
                
                <Button
                  type="submit"
                  className="w-full mt-6"
                  size="lg"
                  isLoading={isProcessing}
                >
                  {isProcessing ? 'Processing...' : 'Complete Order'}
                </Button>
                
                <p className="text-xs text-slate-500 mt-4 text-center">
                  By completing this order, you agree to our Terms of Service and Privacy Policy
                </p>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
};
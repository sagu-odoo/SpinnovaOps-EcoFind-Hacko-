import React from 'react';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Search, MessageCircle, ShoppingCart, Package, Star, Zap, Shield, Heart } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-6 shadow-lg">
            <Zap className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-6">How EcoFinds Works</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Discover how easy it is to buy and sell pre-owned items sustainably with our 
            AI-powered marketplace. Join thousands of users making a positive impact!
          </p>
        </div>

        {/* For Buyers */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">For Buyers</h2>
            <p className="text-lg text-slate-600">Find amazing pre-owned items with AI assistance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-xl transition-all duration-300 group">
              <div className="inline-flex p-4 bg-emerald-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <Search className="h-8 w-8 text-emerald-600" />
              </div>
              <div className="bg-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 text-sm font-bold">1</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Smart Search</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Use natural language to describe what you're looking for. Our AI understands 
                your needs and finds the perfect matches.
              </p>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 group">
              <div className="inline-flex p-4 bg-blue-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="h-8 w-8 text-blue-600" />
              </div>
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 text-sm font-bold">2</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">AI Negotiation</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Let our AI assistant negotiate prices on your behalf within your budget. 
                Get the best deals automatically.
              </p>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 group">
              <div className="inline-flex p-4 bg-purple-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <ShoppingCart className="h-8 w-8 text-purple-600" />
              </div>
              <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 text-sm font-bold">3</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Secure Purchase</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Complete your purchase with confidence using our secure payment system 
                and buyer protection policies.
              </p>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 group">
              <div className="inline-flex p-4 bg-green-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <Package className="h-8 w-8 text-green-600" />
              </div>
              <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 text-sm font-bold">4</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Enjoy & Review</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Receive your item and share your experience. Help build our trusted 
                community with honest reviews.
              </p>
            </Card>
          </div>
        </div>

        {/* For Sellers */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">For Sellers</h2>
            <p className="text-lg text-slate-600">Turn your unused items into cash while helping the planet</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-xl transition-all duration-300 group">
              <div className="inline-flex p-4 bg-orange-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <Package className="h-8 w-8 text-orange-600" />
              </div>
              <div className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 text-sm font-bold">1</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">List Your Item</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Upload photos and describe your item. Our AI helps optimize your listing 
                for maximum visibility and appeal.
              </p>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 group">
              <div className="inline-flex p-4 bg-red-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <Zap className="h-8 w-8 text-red-600" />
              </div>
              <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 text-sm font-bold">2</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Get Discovered</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our smart matching algorithm connects your items with interested buyers. 
                Receive notifications when someone's interested.
              </p>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 group">
              <div className="inline-flex p-4 bg-teal-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="h-8 w-8 text-teal-600" />
              </div>
              <div className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 text-sm font-bold">3</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Negotiate & Sell</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Communicate with buyers or let our AI handle negotiations. 
                Accept offers that work for you.
              </p>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 group">
              <div className="inline-flex p-4 bg-indigo-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <Star className="h-8 w-8 text-indigo-600" />
              </div>
              <div className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 text-sm font-bold">4</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Ship & Earn</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Ship your item using our recommended methods. Get paid securely 
                and build your seller reputation.
              </p>
            </Card>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">What Makes Us Special</h2>
            <p className="text-lg text-slate-600">Advanced features that make sustainable shopping effortless</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-emerald-100 rounded-lg flex-shrink-0">
                  <Zap className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">AI-Powered Search</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Describe what you want in natural language. Our AI understands context, 
                    specifications, and preferences to find exactly what you're looking for.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-100 rounded-lg flex-shrink-0">
                  <MessageCircle className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">Smart Negotiations</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Our AI assistant can negotiate on your behalf, finding win-win solutions 
                    that work for both buyers and sellers within set parameters.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-100 rounded-lg flex-shrink-0">
                  <Shield className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">Trust & Safety</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Verified users, secure payments, buyer protection, and community 
                    reviews ensure every transaction is safe and reliable.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Benefits */}
        <Card className="mb-16 bg-gradient-to-r from-emerald-50 to-blue-50">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Why Choose EcoFinds?</h2>
            <p className="text-slate-600">Benefits that go beyond just buying and selling</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex p-3 bg-emerald-100 rounded-full mb-4">
                <Heart className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Environmental Impact</h3>
              <p className="text-slate-600 text-sm">Reduce waste and carbon footprint with every purchase</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-3 bg-blue-100 rounded-full mb-4">
                <Star className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Great Deals</h3>
              <p className="text-slate-600 text-sm">Save money on quality items with AI-negotiated prices</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-3 bg-purple-100 rounded-full mb-4">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Trusted Community</h3>
              <p className="text-slate-600 text-sm">Join a community of verified, eco-conscious users</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-3 bg-orange-100 rounded-full mb-4">
                <Zap className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Smart Technology</h3>
              <p className="text-slate-600 text-sm">AI-powered features make everything easier and faster</p>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <Card className="text-center bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
          <div className="inline-flex p-4 bg-white/20 rounded-2xl mb-6">
            <Package className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already making a difference. Whether you're buying or selling, 
            your journey towards sustainable shopping starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/register" 
              className="bg-white text-emerald-600 px-8 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition-colors"
            >
              Sign Up Now
            </a>
            <a 
              href="/browse" 
              className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              Browse Products
            </a>
          </div>
        </Card>
      </div>
    </Layout>
  );
};
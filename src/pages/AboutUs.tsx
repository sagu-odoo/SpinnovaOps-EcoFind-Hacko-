import React from 'react';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Leaf, Heart, Users, Target, Award, Globe, Recycle, Lightbulb } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex p-4 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl mb-6 shadow-lg">
            <Leaf className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-6">About EcoFinds</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to create a sustainable future by connecting people with 
            pre-owned treasures, reducing waste, and building a community that cares about our planet.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="text-center">
            <div className="inline-flex p-4 bg-emerald-100 rounded-2xl mb-6">
              <Target className="h-8 w-8 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed">
              To revolutionize the way people buy and sell pre-owned items by creating 
              a trusted, AI-powered marketplace that makes sustainable shopping accessible, 
              enjoyable, and rewarding for everyone.
            </p>
          </Card>

          <Card className="text-center">
            <div className="inline-flex p-4 bg-blue-100 rounded-2xl mb-6">
              <Globe className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Our Vision</h2>
            <p className="text-slate-600 leading-relaxed">
              A world where every item gets a second chance, where communities thrive through 
              sharing and reusing, and where technology empowers people to make environmentally 
              conscious choices effortlessly.
            </p>
          </Card>
        </div>

        {/* Our Story */}
        <Card className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-slate-600">
                <p>
                  EcoFinds was born from a simple observation: millions of perfectly good items 
                  end up in landfills while people elsewhere are looking for exactly those items. 
                  We saw an opportunity to bridge this gap using technology.
                </p>
                <p>
                  Founded in 2024, we started with a vision to make sustainable shopping as 
                  easy as traditional retail. By combining AI-powered search, automated 
                  negotiations, and a user-friendly interface, we've created a platform 
                  that benefits both buyers and sellers.
                </p>
                <p>
                  Today, we're proud to be part of the circular economy movement, helping 
                  thousands of users find amazing deals while reducing their environmental impact.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Sustainable shopping" 
                className="rounded-2xl shadow-lg w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </Card>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-xl transition-all duration-300">
              <div className="inline-flex p-4 bg-green-100 rounded-2xl mb-4">
                <Recycle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Sustainability</h3>
              <p className="text-slate-600 text-sm">
                Every transaction contributes to a more sustainable future by extending product lifecycles.
              </p>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300">
              <div className="inline-flex p-4 bg-blue-100 rounded-2xl mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Community</h3>
              <p className="text-slate-600 text-sm">
                Building connections between people who share values of sustainability and conscious consumption.
              </p>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300">
              <div className="inline-flex p-4 bg-purple-100 rounded-2xl mb-4">
                <Lightbulb className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Innovation</h3>
              <p className="text-slate-600 text-sm">
                Using cutting-edge AI technology to make sustainable shopping smarter and more accessible.
              </p>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300">
              <div className="inline-flex p-4 bg-red-100 rounded-2xl mb-4">
                <Heart className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Trust</h3>
              <p className="text-slate-600 text-sm">
                Creating a safe, transparent marketplace where every user feels confident and protected.
              </p>
            </Card>
          </div>
        </div>

        {/* Impact Stats */}
        <Card className="mb-16 bg-gradient-to-r from-emerald-50 to-blue-50">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Our Impact</h2>
            <p className="text-slate-600">Making a difference, one transaction at a time</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">10K+</div>
              <div className="text-slate-600">Items Saved from Landfills</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">5K+</div>
              <div className="text-slate-600">Happy Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">50T</div>
              <div className="text-slate-600">CO₂ Emissions Reduced</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">$2M+</div>
              <div className="text-slate-600">Money Saved by Users</div>
            </div>
          </div>
        </Card>

        {/* Team Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-8">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Sarah Johnson</h3>
              <p className="text-emerald-600 font-medium mb-2">CEO & Founder</p>
              <p className="text-slate-600 text-sm">
                Environmental advocate with 10+ years in sustainable business development.
              </p>
            </Card>

            <Card className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Lightbulb className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Mike Chen</h3>
              <p className="text-blue-600 font-medium mb-2">CTO</p>
              <p className="text-slate-600 text-sm">
                AI and machine learning expert passionate about using technology for good.
              </p>
            </Card>

            <Card className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Heart className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Emma Davis</h3>
              <p className="text-purple-600 font-medium mb-2">Head of Community</p>
              <p className="text-slate-600 text-sm">
                Community builder focused on creating meaningful connections between users.
              </p>
            </Card>
          </div>
        </div>

        {/* Join Us */}
        <Card className="text-center bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
          <div className="inline-flex p-4 bg-white/20 rounded-2xl mb-6">
            <Award className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
          <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">
            Ready to be part of the sustainable shopping revolution? Whether you're buying or selling, 
            every action you take on EcoFinds contributes to a better future for our planet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/register" 
              className="bg-white text-emerald-600 px-8 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition-colors"
            >
              Get Started Today
            </a>
            <a 
              href="/contact" 
              className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </Card>
      </div>
    </Layout>
  );
};
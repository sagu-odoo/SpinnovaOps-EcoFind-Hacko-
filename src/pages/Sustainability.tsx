import React from 'react';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Leaf, Recycle, Globe, TreePine, Droplets, Wind, Sun, Award } from 'lucide-react';

export const Sustainability: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl mb-6 shadow-lg">
            <Globe className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-6">Our Commitment to Sustainability</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            At EcoFinds, sustainability isn't just a buzzword—it's the foundation of everything we do. 
            Discover how we're building a circular economy that benefits people and the planet.
          </p>
        </div>

        {/* Environmental Impact */}
        <Card className="mb-16 bg-gradient-to-r from-green-50 to-emerald-50">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Our Environmental Impact</h2>
            <p className="text-slate-600">Real numbers showing the difference we're making together</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex p-3 bg-green-100 rounded-full mb-4">
                <Recycle className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">10,000+</div>
              <div className="text-slate-600 font-medium">Items Diverted from Landfills</div>
            </div>
            <div className="text-center">
              <div className="inline-flex p-3 bg-blue-100 rounded-full mb-4">
                <Droplets className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">2.5M</div>
              <div className="text-slate-600 font-medium">Gallons of Water Saved</div>
            </div>
            <div className="text-center">
              <div className="inline-flex p-3 bg-purple-100 rounded-full mb-4">
                <Wind className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">50 Tons</div>
              <div className="text-slate-600 font-medium">CO₂ Emissions Prevented</div>
            </div>
            <div className="text-center">
              <div className="inline-flex p-3 bg-orange-100 rounded-full mb-4">
                <TreePine className="h-8 w-8 text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-orange-600 mb-2">1,200</div>
              <div className="text-slate-600 font-medium">Trees Worth of Impact</div>
            </div>
          </div>
        </Card>

        {/* The Problem */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-6">The Problem We're Solving</h2>
            <div className="space-y-4 text-slate-600">
              <p>
                Every year, millions of tons of perfectly usable items end up in landfills, 
                contributing to environmental degradation and waste of valuable resources.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>92 million tons</strong> of textile waste is created globally each year</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>6.9 million tons</strong> of electronic waste is generated annually in the US alone</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p><strong>80%</strong> of items thrown away could be reused or recycled</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/2827392/pexels-photo-2827392.jpeg?auto=compress&cs=tinysrgb&w=600" 
              alt="Environmental impact" 
              className="rounded-2xl shadow-lg w-full h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent rounded-2xl"></div>
          </div>
        </div>

        {/* Our Solution */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Our Circular Economy Solution</h2>
            <p className="text-lg text-slate-600">How EcoFinds creates a sustainable cycle of reuse</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-xl transition-all duration-300">
              <div className="inline-flex p-4 bg-emerald-100 rounded-2xl mb-6">
                <Recycle className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Extend Product Lifecycles</h3>
              <p className="text-slate-600 leading-relaxed">
                By connecting sellers with buyers, we give items a second, third, or even fourth life, 
                dramatically reducing the need for new production.
              </p>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300">
              <div className="inline-flex p-4 bg-blue-100 rounded-2xl mb-6">
                <Globe className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Reduce Resource Consumption</h3>
              <p className="text-slate-600 leading-relaxed">
                Every pre-owned item purchased means fewer raw materials extracted, less energy consumed, 
                and reduced manufacturing emissions.
              </p>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300">
              <div className="inline-flex p-4 bg-purple-100 rounded-2xl mb-6">
                <Leaf className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Build Conscious Communities</h3>
              <p className="text-slate-600 leading-relaxed">
                We're fostering a community of environmentally conscious consumers who prioritize 
                sustainability in their purchasing decisions.
              </p>
            </Card>
          </div>
        </div>

        {/* Sustainability Initiatives */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Our Sustainability Initiatives</h2>
            <p className="text-lg text-slate-600">Going beyond the marketplace to create lasting change</p>
          </div>

          <div className="space-y-8">
            <Card>
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-green-100 rounded-2xl flex-shrink-0">
                  <Sun className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-slate-800 mb-3">Carbon Neutral Operations</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    We've committed to carbon neutral operations by 2025. Our servers run on renewable energy, 
                    and we offset all shipping emissions through verified carbon credit programs.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <div className="font-semibold text-green-800">100% Renewable Energy</div>
                      <div className="text-sm text-green-600">For all our data centers</div>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <div className="font-semibold text-blue-800">Carbon Offset Program</div>
                      <div className="text-sm text-blue-600">For all shipping emissions</div>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <div className="font-semibold text-purple-800">Green Office Practices</div>
                      <div className="text-sm text-purple-600">Paperless and energy efficient</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-blue-100 rounded-2xl flex-shrink-0">
                  <Award className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-slate-800 mb-3">Sustainability Education</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    We believe education is key to creating lasting change. Through our blog, workshops, 
                    and community programs, we help users understand the environmental impact of their choices.
                  </p>
                  <ul className="space-y-2 text-slate-600">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Monthly sustainability workshops and webinars</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Educational content about circular economy principles</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Impact tracking tools for individual users</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-purple-100 rounded-2xl flex-shrink-0">
                  <TreePine className="h-8 w-8 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-slate-800 mb-3">Reforestation Partnership</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    For every 100 transactions on our platform, we plant a tree through our partnership 
                    with global reforestation organizations. We've already planted over 1,200 trees!
                  </p>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-green-800">Trees Planted This Year</div>
                        <div className="text-2xl font-bold text-green-600">1,247</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-green-800">Goal for 2024</div>
                        <div className="text-2xl font-bold text-green-600">5,000</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Future Goals */}
        <Card className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Our 2030 Sustainability Goals</h2>
            <p className="text-slate-600">Ambitious targets for a more sustainable future</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl">
              <div className="text-3xl font-bold text-emerald-600 mb-2">1M</div>
              <div className="text-slate-700 font-medium">Items Saved from Landfills</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-slate-700 font-medium">Carbon Negative Operations</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
              <div className="text-3xl font-bold text-purple-600 mb-2">50K</div>
              <div className="text-slate-700 font-medium">Trees Planted</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl">
              <div className="text-3xl font-bold text-orange-600 mb-2">10M</div>
              <div className="text-slate-700 font-medium">People Educated</div>
            </div>
          </div>
        </Card>

        {/* Join the Movement */}
        <Card className="text-center bg-gradient-to-r from-emerald-600 to-green-600 text-white">
          <div className="inline-flex p-4 bg-white/20 rounded-2xl mb-6">
            <Globe className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Join the Sustainability Movement</h2>
          <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">
            Every purchase, every sale, every action you take on EcoFinds contributes to a more sustainable future. 
            Together, we can create a world where nothing goes to waste.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/register" 
              className="bg-white text-emerald-600 px-8 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition-colors"
            >
              Start Making an Impact
            </a>
            <a 
              href="/how-it-works" 
              className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              Learn How It Works
            </a>
          </div>
        </Card>
      </div>
    </Layout>
  );
};
import React from 'react';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Cookie, Settings, BarChart, Shield, Eye, Zap } from 'lucide-react';

export const CookiePolicy: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-12">
          <div className="inline-flex p-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl mb-6 shadow-lg">
            <Cookie className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Cookie Policy</h1>
          <p className="text-lg text-slate-600">
            Learn about how we use cookies and similar technologies on EcoFinds.
          </p>
          <p className="text-sm text-slate-500 mt-2">Last updated: January 2024</p>
        </div>

        <div className="space-y-8">
          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Cookie className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">What Are Cookies?</h2>
                <div className="space-y-3 text-slate-600">
                  <p>
                    Cookies are small text files that are stored on your device when you visit our website. 
                    They help us provide you with a better experience by remembering your preferences and 
                    understanding how you use our platform.
                  </p>
                  <p>
                    We also use similar technologies like web beacons, pixels, and local storage to 
                    enhance your experience on EcoFinds.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Settings className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Types of Cookies We Use</h2>
                <div className="space-y-6 text-slate-600">
                  <div className="border-l-4 border-emerald-500 pl-4">
                    <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                      <Shield className="h-4 w-4 mr-2 text-emerald-600" />
                      Essential Cookies
                    </h3>
                    <p>Required for the website to function properly. These cannot be disabled.</p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Authentication and security</li>
                      <li>Shopping cart functionality</li>
                      <li>Form submission and validation</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-blue-500 pl-4">
                    <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                      <Zap className="h-4 w-4 mr-2 text-blue-600" />
                      Performance Cookies
                    </h3>
                    <p>Help us understand how visitors interact with our website.</p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Page load times and performance metrics</li>
                      <li>Error tracking and debugging</li>
                      <li>Usage patterns and popular features</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                      <Eye className="h-4 w-4 mr-2 text-purple-600" />
                      Functional Cookies
                    </h3>
                    <p>Remember your preferences and provide enhanced features.</p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Language and region preferences</li>
                      <li>Theme and display settings</li>
                      <li>Recently viewed items</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-yellow-500 pl-4">
                    <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                      <BarChart className="h-4 w-4 mr-2 text-yellow-600" />
                      Analytics Cookies
                    </h3>
                    <p>Help us improve our services by analyzing user behavior.</p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Google Analytics for website statistics</li>
                      <li>User journey and conversion tracking</li>
                      <li>A/B testing and feature optimization</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">Third-Party Cookies</h2>
            <div className="space-y-3 text-slate-600">
              <p>We may allow third-party services to set cookies on our website:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <h3 className="font-semibold text-slate-800 mb-2">Google Analytics</h3>
                  <p className="text-sm">Provides website analytics and user insights</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <h3 className="font-semibold text-slate-800 mb-2">Payment Processors</h3>
                  <p className="text-sm">Secure payment processing and fraud prevention</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <h3 className="font-semibold text-slate-800 mb-2">Social Media</h3>
                  <p className="text-sm">Social sharing buttons and embedded content</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <h3 className="font-semibold text-slate-800 mb-2">Customer Support</h3>
                  <p className="text-sm">Live chat and help desk functionality</p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">Managing Your Cookie Preferences</h2>
            <div className="space-y-4 text-slate-600">
              <p>You have several options to control cookies:</p>
              
              <div className="space-y-3">
                <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                  <h3 className="font-semibold text-slate-800 mb-2">Browser Settings</h3>
                  <p>Most browsers allow you to control cookies through their settings. You can:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Block all cookies</li>
                    <li>Block third-party cookies only</li>
                    <li>Delete existing cookies</li>
                    <li>Get notified when cookies are set</li>
                  </ul>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-slate-800 mb-2">Cookie Consent Banner</h3>
                  <p>When you first visit our site, you can choose which types of cookies to accept through our consent banner.</p>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h3 className="font-semibold text-slate-800 mb-2">Opt-Out Links</h3>
                  <p>For analytics cookies, you can opt out directly:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><a href="https://tools.google.com/dlpage/gaoptout" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out</a></li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-200">
                <p className="text-red-800">
                  <strong>Note:</strong> Disabling certain cookies may affect the functionality of our website 
                  and limit your ability to use some features.
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">Updates to This Policy</h2>
            <div className="space-y-3 text-slate-600">
              <p>
                We may update this Cookie Policy from time to time to reflect changes in our practices 
                or for other operational, legal, or regulatory reasons.
              </p>
              <p>
                We will notify you of any material changes by posting the new policy on this page 
                and updating the "Last updated" date.
              </p>
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">Contact Us</h2>
            <div className="space-y-3 text-slate-600">
              <p>If you have questions about our use of cookies, please contact us:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <p><strong>Email:</strong> privacy@ecofinds.com</p>
                  <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                </div>
                <div>
                  <p><strong>Address:</strong></p>
                  <p>EcoFinds Privacy Team<br />
                  123 Green Street<br />
                  Eco City, EC 12345</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};
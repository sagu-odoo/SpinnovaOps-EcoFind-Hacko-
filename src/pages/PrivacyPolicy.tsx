import React from 'react';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Shield, Eye, Lock, Users, Database, Mail } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-12">
          <div className="inline-flex p-4 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl mb-6 shadow-lg">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Privacy Policy</h1>
          <p className="text-lg text-slate-600">
            Your privacy is important to us. Learn how we collect, use, and protect your information.
          </p>
          <p className="text-sm text-slate-500 mt-2">Last updated: January 2024</p>
        </div>

        <div className="space-y-8">
          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-emerald-100 rounded-lg">
                <Eye className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Information We Collect</h2>
                <div className="space-y-4 text-slate-600">
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-2">Personal Information</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Name, email address, and contact information</li>
                      <li>Account credentials and profile information</li>
                      <li>Payment and billing information</li>
                      <li>Shipping addresses and preferences</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-2">Usage Information</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>How you interact with our platform</li>
                      <li>Products you view, search for, and purchase</li>
                      <li>Device information and IP address</li>
                      <li>Browser type and operating system</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Database className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">How We Use Your Information</h2>
                <div className="space-y-3 text-slate-600">
                  <p>We use your information to:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Provide and improve our marketplace services</li>
                    <li>Process transactions and manage your account</li>
                    <li>Communicate with you about orders and updates</li>
                    <li>Personalize your shopping experience</li>
                    <li>Ensure platform security and prevent fraud</li>
                    <li>Comply with legal obligations</li>
                    <li>Send marketing communications (with your consent)</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Information Sharing</h2>
                <div className="space-y-3 text-slate-600">
                  <p>We may share your information with:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li><strong>Other Users:</strong> Basic profile information for transactions</li>
                    <li><strong>Service Providers:</strong> Payment processors, shipping companies</li>
                    <li><strong>Legal Authorities:</strong> When required by law or to protect rights</li>
                    <li><strong>Business Partners:</strong> With your explicit consent</li>
                  </ul>
                  <p className="mt-4 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                    <strong>We never sell your personal information to third parties.</strong>
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-red-100 rounded-lg">
                <Lock className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Data Security</h2>
                <div className="space-y-3 text-slate-600">
                  <p>We implement industry-standard security measures:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>SSL encryption for data transmission</li>
                    <li>Secure servers and databases</li>
                    <li>Regular security audits and updates</li>
                    <li>Access controls and authentication</li>
                    <li>Employee training on data protection</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Mail className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Your Rights</h2>
                <div className="space-y-3 text-slate-600">
                  <p>You have the right to:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Access and review your personal information</li>
                    <li>Correct inaccurate or incomplete data</li>
                    <li>Delete your account and associated data</li>
                    <li>Opt-out of marketing communications</li>
                    <li>Data portability and export</li>
                    <li>Lodge complaints with supervisory authorities</li>
                  </ul>
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p><strong>Contact us at privacy@ecofinds.com to exercise your rights.</strong></p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">Contact Information</h2>
            <div className="space-y-3 text-slate-600">
              <p>If you have questions about this Privacy Policy, please contact us:</p>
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
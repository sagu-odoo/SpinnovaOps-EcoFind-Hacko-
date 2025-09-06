import React from 'react';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { FileText, Users, ShoppingCart, Shield, AlertTriangle, Scale } from 'lucide-react';

export const TermsOfService: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-12">
          <div className="inline-flex p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-6 shadow-lg">
            <FileText className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Terms of Service</h1>
          <p className="text-lg text-slate-600">
            Please read these terms carefully before using our platform.
          </p>
          <p className="text-sm text-slate-500 mt-2">Last updated: January 2024</p>
        </div>

        <div className="space-y-8">
          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Acceptance of Terms</h2>
                <div className="space-y-3 text-slate-600">
                  <p>
                    By accessing and using EcoFinds, you accept and agree to be bound by the terms 
                    and provision of this agreement. If you do not agree to abide by the above, 
                    please do not use this service.
                  </p>
                  <p>
                    These terms apply to all visitors, users, and others who access or use the service.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-emerald-100 rounded-lg">
                <ShoppingCart className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Use of the Platform</h2>
                <div className="space-y-4 text-slate-600">
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-2">Permitted Uses</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Browse and purchase pre-owned items</li>
                      <li>List items for sale (sellers only)</li>
                      <li>Communicate with other users for transactions</li>
                      <li>Use our AI-powered search and negotiation features</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-2">Prohibited Uses</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Selling counterfeit, stolen, or illegal items</li>
                      <li>Harassment or abusive behavior toward other users</li>
                      <li>Attempting to circumvent our security measures</li>
                      <li>Using the platform for commercial purposes outside of selling items</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">User Accounts</h2>
                <div className="space-y-3 text-slate-600">
                  <p>When you create an account with us, you must provide accurate and complete information.</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>You are responsible for safeguarding your account credentials</li>
                    <li>You must notify us immediately of any unauthorized use</li>
                    <li>You are responsible for all activities under your account</li>
                    <li>We reserve the right to suspend or terminate accounts that violate these terms</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Transactions and Payments</h2>
                <div className="space-y-3 text-slate-600">
                  <ul className="list-disc list-inside space-y-2">
                    <li>All transactions are between buyers and sellers</li>
                    <li>EcoFinds facilitates transactions but is not a party to them</li>
                    <li>Payment processing is handled by secure third-party providers</li>
                    <li>Refunds and returns are subject to individual seller policies</li>
                    <li>We may charge service fees as disclosed at the time of transaction</li>
                  </ul>
                  <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <p><strong>Dispute Resolution:</strong> We provide mediation services for transaction disputes, but final resolution depends on the cooperation of both parties.</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-3 bg-red-100 rounded-lg">
                <Scale className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Limitation of Liability</h2>
                <div className="space-y-3 text-slate-600">
                  <p>
                    EcoFinds shall not be liable for any indirect, incidental, special, consequential, 
                    or punitive damages, including without limitation, loss of profits, data, use, 
                    goodwill, or other intangible losses.
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>We do not guarantee the quality, safety, or legality of items listed</li>
                    <li>We are not responsible for the actions of users on our platform</li>
                    <li>Our total liability is limited to the amount paid for our services</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">Changes to Terms</h2>
            <div className="space-y-3 text-slate-600">
              <p>
                We reserve the right to modify or replace these Terms at any time. If a revision 
                is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
              </p>
              <p>
                What constitutes a material change will be determined at our sole discretion. 
                By continuing to access or use our service after those revisions become effective, 
                you agree to be bound by the revised terms.
              </p>
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">Contact Us</h2>
            <div className="space-y-3 text-slate-600">
              <p>If you have any questions about these Terms of Service, please contact us:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <p><strong>Email:</strong> legal@ecofinds.com</p>
                  <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                </div>
                <div>
                  <p><strong>Address:</strong></p>
                  <p>EcoFinds Legal Team<br />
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
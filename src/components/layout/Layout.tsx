import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { ChatBot } from '../chatbot/ChatBot';
import { useAuth } from '../../contexts/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="flex-1 min-h-[calc(100vh-theme(spacing.16))]">
        {children}
      </main>
      <Footer />
      {isAuthenticated && <ChatBot />}
    </div>
  );
};
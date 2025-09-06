import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Loader, Sparkles, Zap, ShoppingCart, DollarSign } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { chatbotAPI } from '../../utils/chatbotAPI';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isLoading?: boolean;
  type?: 'text' | 'product_search' | 'negotiation' | 'recommendation';
}

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your AI shopping assistant for EcoFinds. I can help you:\n\n🔍 Find products with natural language (e.g., 'laptop under ₹20,000 near Jaipur with 8GB RAM')\n💰 Negotiate prices automatically within your budget\n🌱 Recommend sustainable alternatives\n📍 Find items near your location\n\nWhat can I help you find today?",
      sender: 'bot',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await chatbotAPI.sendMessage(inputText, user?.id || '');
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.data.response,
        sender: 'bot',
        timestamp: new Date(),
        type: detectMessageType(inputText)
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chatbot error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.",
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const detectMessageType = (message: string): 'text' | 'product_search' | 'negotiation' | 'recommendation' => {
    const lowerMessage = message.toLowerCase();
    if (lowerMessage.includes('negotiate') || lowerMessage.includes('price')) return 'negotiation';
    if (lowerMessage.includes('find') || lowerMessage.includes('search') || lowerMessage.includes('laptop') || lowerMessage.includes('phone')) return 'product_search';
    if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest')) return 'recommendation';
    return 'text';
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    {
      text: "Find me a laptop under ₹20,000 near Jaipur with 8GB RAM",
      icon: <ShoppingCart className="h-4 w-4" />,
      type: 'product_search'
    },
    {
      text: "Show me sustainable clothing in good condition",
      icon: <Sparkles className="h-4 w-4" />,
      type: 'recommendation'
    },
    {
      text: "Help me negotiate a better price",
      icon: <DollarSign className="h-4 w-4" />,
      type: 'negotiation'
    },
    {
      text: "What's trending in electronics today?",
      icon: <Zap className="h-4 w-4" />,
      type: 'recommendation'
    }
  ];

  const handleQuickAction = (action: string) => {
    setInputText(action);
  };

  const getMessageIcon = (type?: string) => {
    switch (type) {
      case 'product_search':
        return <ShoppingCart className="h-3 w-3" />;
      case 'negotiation':
        return <DollarSign className="h-3 w-3" />;
      case 'recommendation':
        return <Sparkles className="h-3 w-3" />;
      default:
        return <Bot className="h-4 w-4" />;
    }
  };

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-16 h-16 rounded-full shadow-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 transform hover:scale-110 transition-all duration-300 group"
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <div className="relative">
              <MessageCircle className="h-6 w-6" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-red-500 to-red-600 rounded-full animate-pulse flex items-center justify-center">
                <Sparkles className="h-2 w-2 text-white" />
              </div>
            </div>
          )}
        </Button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[600px] z-40 animate-in slide-in-from-bottom-5 duration-300">
          <Card className="h-full flex flex-col shadow-2xl border-0 bg-white/95 backdrop-blur-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center relative">
                  <Bot className="h-6 w-6" />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h3 className="font-semibold">EcoFinds AI Assistant</h3>
                  <p className="text-xs text-emerald-100 flex items-center space-x-1">
                    {isTyping ? (
                      <>
                        <div className="w-1 h-1 bg-emerald-200 rounded-full animate-bounce"></div>
                        <div className="w-1 h-1 bg-emerald-200 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-1 h-1 bg-emerald-200 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <span className="ml-1">AI is thinking...</span>
                      </>
                    ) : (
                      <>
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span>Online & Ready</span>
                      </>
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Sparkles className="h-4 w-4 text-emerald-200" />
                <span className="text-xs text-emerald-100 font-medium">AI Powered</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-slate-50 to-white">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[85%] ${
                    message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === 'user' 
                        ? 'bg-emerald-600 text-white' 
                        : 'bg-white border-2 border-emerald-100 text-slate-600 shadow-sm'
                    }`}>
                      {message.sender === 'user' ? (
                        <User className="h-4 w-4" />
                      ) : (
                        getMessageIcon(message.type)
                      )}
                    </div>
                    <div className={`rounded-2xl px-4 py-3 shadow-sm ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white'
                        : 'bg-white border border-slate-200 text-slate-800'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.text}</p>
                      <p className={`text-xs mt-2 ${
                        message.sender === 'user' ? 'text-emerald-100' : 'text-slate-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2">
                    <div className="w-8 h-8 rounded-full bg-white border-2 border-emerald-100 flex items-center justify-center shadow-sm">
                      <Bot className="h-4 w-4 text-slate-600" />
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {messages.length <= 1 && (
              <div className="px-4 py-3 border-t bg-gradient-to-r from-slate-50 to-white">
                <p className="text-xs text-slate-600 mb-3 font-medium">Quick actions:</p>
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(action.text)}
                      className="flex items-center space-x-2 text-xs px-3 py-2 bg-white border border-emerald-200 text-emerald-700 rounded-lg hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-200 shadow-sm hover:shadow-md"
                    >
                      {action.icon}
                      <span className="truncate">{action.text.slice(0, 20)}...</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t bg-white">
              <div className="flex space-x-2">
                <div className="flex-1 relative">
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me to find products, negotiate prices, or get recommendations..."
                    className="w-full resize-none border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 hover:border-emerald-300"
                    rows={1}
                    style={{ minHeight: '44px', maxHeight: '100px' }}
                  />
                  <div className="absolute bottom-2 right-2 text-xs text-slate-400">
                    Press Enter to send
                  </div>
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim() || isTyping}
                  size="sm"
                  className="px-4 h-11 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};
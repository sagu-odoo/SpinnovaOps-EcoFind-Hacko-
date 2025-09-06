import React, { useState } from 'react';
import { Search, Sparkles, Loader } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { productsAPI } from '../../utils/api';

interface AISearchBarProps {
  onResults: (products: any[]) => void;
  onLoading: (loading: boolean) => void;
}

export const AISearchBar: React.FC<AISearchBarProps> = ({ onResults, onLoading }) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setIsSearching(true);
    onLoading(true);

    try {
      // Use AI search endpoint
      const response = await productsAPI.aiSearch(query);
      onResults(response.data.products);
    } catch (error) {
      console.error('AI search failed:', error);
      // Fallback to regular search
      try {
        const response = await productsAPI.search(query);
        onResults(response.data.products);
      } catch (fallbackError) {
        console.error('Fallback search failed:', fallbackError);
      }
    } finally {
      setIsSearching(false);
      onLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <div className="flex">
          <div className="relative flex-1">
            <Input
              type="text"
              placeholder="Describe what you're looking for... (e.g., 'vintage leather jacket for fall weather')"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pr-12 text-lg py-3 border-r-0 rounded-r-none focus:z-10"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              {isSearching ? (
                <Loader className="h-5 w-5 text-emerald-600 animate-spin" />
              ) : (
                <Sparkles className="h-5 w-5 text-emerald-600" />
              )}
            </div>
          </div>
          
          <Button
            onClick={handleSearch}
            disabled={!query.trim() || isSearching}
            className="rounded-l-none px-6 flex items-center space-x-2"
            size="lg"
          >
            <Search className="h-5 w-5" />
            <span className="hidden sm:inline">AI Search</span>
          </Button>
        </div>
        
        <p className="text-sm text-slate-500 mt-2 text-center">
          ✨ Powered by AI - describe your needs naturally and we'll find the perfect match!
        </p>
      </div>
    </div>
  );
};
import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
  showAddToCart?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onClick,
  showAddToCart = true,
}) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  
  const isBuyer = user?.role === 'buyer';
  const canAddToCart = showAddToCart && isBuyer;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Card 
      padding="none" 
      className="group cursor-pointer hover:scale-[1.02] transition-all duration-300 overflow-hidden"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-emerald-100 to-slate-100 overflow-hidden">
        {product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-6xl text-slate-300">📦</div>
          </div>
        )}
        
        {/* Condition Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            product.condition === 'excellent' ? 'bg-green-100 text-green-800' :
            product.condition === 'good' ? 'bg-blue-100 text-blue-800' :
            product.condition === 'fair' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {product.condition.charAt(0).toUpperCase() + product.condition.slice(1)}
          </span>
        </div>
        
        {/* Favorite Button */}
        <button className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors opacity-0 group-hover:opacity-100">
          <Heart className="h-4 w-4 text-slate-600 hover:text-red-500" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-slate-800 line-clamp-2 group-hover:text-emerald-600 transition-colors">
            {product.title}
          </h3>
        </div>
        
        <p className="text-slate-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center mb-3">
          <span className="text-2xl font-bold text-emerald-600">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
            {product.category}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-slate-500">
            by {product.sellerName}
          </span>
          
          {canAddToCart && (
            <Button
              size="sm"
              onClick={handleAddToCart}
              className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add to Cart
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};
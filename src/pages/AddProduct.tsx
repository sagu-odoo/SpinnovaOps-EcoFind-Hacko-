import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Upload, X } from 'lucide-react';
import { productsAPI } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';

export const AddProduct: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    condition: 'good' as 'excellent' | 'good' | 'fair' | 'poor',
  });
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { user } = useAuth();
  const navigate = useNavigate();

  const categories = [
    'Electronics', 'Clothing', 'Books', 'Furniture', 'Toys', 'Sports', 'Home & Garden', 'Other'
  ];

  const conditions = [
    { value: 'excellent', label: 'Excellent - Like new' },
    { value: 'good', label: 'Good - Minor wear' },
    { value: 'fair', label: 'Fair - Noticeable wear' },
    { value: 'poor', label: 'Poor - Heavy wear' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleImageAdd = () => {
    // For demo purposes, add a placeholder image
    const placeholderImages = [
      'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=400',
    ];
    
    if (images.length < 5) {
      setImages(prev => [...prev, placeholderImages[prev.length % placeholderImages.length]]);
    }
  };

  const handleImageRemove = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const productData = {
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        category: formData.category,
        condition: formData.condition,
        images: images.length > 0 ? images : ['https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400'],
        sellerId: user?.id || '',
        sellerName: user?.username || '',
        availability: true,
      };

      await productsAPI.create(productData);
      navigate('/my-listings');
    } catch (err) {
      setError('Failed to create product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Add New Product</h1>
          <p className="text-slate-600">
            List your pre-owned item and help create a sustainable marketplace
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <Input
              label="Product Title *"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder="e.g., Vintage Leather Jacket"
            />

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={4}
                placeholder="Describe your item's condition, features, and any important details..."
                className="block w-full rounded-lg border-slate-300 shadow-sm transition-all duration-200 focus:border-emerald-500 focus:ring-emerald-500 focus:ring-1"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Price *"
                name="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={handleInputChange}
                required
                placeholder="0.00"
              />

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  className="block w-full rounded-lg border-slate-300 shadow-sm transition-all duration-200 focus:border-emerald-500 focus:ring-emerald-500 focus:ring-1"
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Condition *
              </label>
              <select
                name="condition"
                value={formData.condition}
                onChange={handleInputChange}
                required
                className="block w-full rounded-lg border-slate-300 shadow-sm transition-all duration-200 focus:border-emerald-500 focus:ring-emerald-500 focus:ring-1"
              >
                {conditions.map(condition => (
                  <option key={condition.value} value={condition.value}>
                    {condition.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Images Section */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Product Images
              </label>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                {images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image}
                      alt={`Product ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border border-slate-200"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleImageRemove(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white hover:bg-red-600 rounded-full p-1 h-6 w-6"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
                
                {images.length < 5 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleImageAdd}
                    className="h-24 border-dashed border-2 flex flex-col items-center justify-center space-y-2"
                  >
                    <Upload className="h-6 w-6" />
                    <span className="text-xs">Add Image</span>
                  </Button>
                )}
              </div>
              
              <p className="text-sm text-slate-500">
                Add up to 5 images. First image will be the main display image.
              </p>
            </div>

            <div className="flex space-x-4 pt-6">
              <Button
                type="submit"
                isLoading={isSubmitting}
                className="flex-1"
                size="lg"
              >
                List Product
              </Button>
              
              <Button
                type="button"
                variant="ghost"
                onClick={() => navigate('/my-listings')}
                className="flex-1"
                size="lg"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </Layout>
  );
};
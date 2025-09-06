export interface User {
  id: string;
  email: string;
  username: string;
  role: 'buyer' | 'seller';
  profileImage?: string;
  phone?: string;
  address?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  sellerId: string;
  sellerName: string;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  availability: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  buyerId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
}

export type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
};
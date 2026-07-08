export interface Shop {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image_url: string;
  shop_id: string;
  category_id: string;
  type: 'thrift' | 'retail';
  condition: string;
  size: string;
  created_at: string;
  updated_at: string;
  shop?: Shop;
  category?: Category;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  username: string;
  search_radius: number;
  created_at: string;
  updated_at: string;
}

export interface UserFavorite {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
  product?: Product;
}

export interface UserCartItem {
  id: string;
  user_id: string;
  product_id: string;
  intent: 'buy' | 'resell' | 'promote';
  quantity: number;
  created_at: string;
  updated_at: string;
  product?: Product;
}
-- Create shops table
CREATE TABLE shops (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create categories table
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT,
  image_url TEXT,
  shop_id UUID REFERENCES shops(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id),
  type TEXT CHECK (type IN ('thrift', 'retail')) NOT NULL,
  condition TEXT,
  size TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_profiles table (extends auth.users)
CREATE TABLE user_profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  username TEXT UNIQUE,
  search_radius DECIMAL(5, 2) DEFAULT 5.0, -- in km
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_favorites table
CREATE TABLE user_favorites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- Create indexes for better performance
CREATE INDEX idx_products_shop_id ON products(shop_id);
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_type ON products(type);
CREATE INDEX idx_user_favorites_user_id ON user_favorites(user_id);
CREATE INDEX idx_shops_location ON shops USING gist (point(longitude, latitude));

-- Enable Row Level Security (RLS)
ALTER TABLE shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Shops: public read
CREATE POLICY "Shops are viewable by everyone" ON shops FOR SELECT USING (true);

-- Products: public read
CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);

-- User profiles: users can read/update their own
CREATE POLICY "Users can view own profile" ON user_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON user_profiles FOR UPDATE USING (auth.uid() = id);

-- User favorites: users can CRUD their own
CREATE POLICY "Users can view own favorites" ON user_favorites FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own favorites" ON user_favorites FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own favorites" ON user_favorites FOR DELETE USING (auth.uid() = user_id);

-- Insert some sample data
INSERT INTO categories (name) VALUES
  ('Clothing'),
  ('Shoes'),
  ('Accessories'),
  ('Home & Decor');

INSERT INTO shops (name, address, latitude, longitude, description) VALUES
  ('Vintage Exchange', '123 Main St, Downtown', 40.7128, -74.0060, 'Curated vintage clothing and accessories'),
  ('Old Town Thrift', '456 Oak Ave, Old Town', 40.7589, -73.9851, 'Eclectic mix of vintage and unique finds'),
  ('City Retail Co.', '789 Pine St, Midtown', 40.7505, -73.9934, 'Modern and vintage fashion boutique');

INSERT INTO products (name, price, description, shop_id, category_id, type, condition, size) VALUES
  ('Vintage Levi''s 501', 85.00, 'Classic straight fit jeans from the 90s', (SELECT id FROM shops WHERE name = 'Vintage Exchange'), (SELECT id FROM categories WHERE name = 'Clothing'), 'thrift', 'Excellent', '32x32'),
  ('Oxford Button Down', 45.00, 'Crisp white dress shirt', (SELECT id FROM shops WHERE name = 'City Retail Co.'), (SELECT id FROM categories WHERE name = 'Clothing'), 'retail', 'New', 'M'),
  ('Leather Chelsea Boots', 120.00, 'Genuine leather ankle boots', (SELECT id FROM shops WHERE name = 'Old Town Thrift'), (SELECT id FROM categories WHERE name = 'Shoes'), 'thrift', 'Good', '9'),
  ('Classic Denim Jacket', 95.00, 'Timeless denim jacket', (SELECT id FROM shops WHERE name = 'Vintage Exchange'), (SELECT id FROM categories WHERE name = 'Clothing'), 'thrift', 'Very Good', 'L');

-- Create a trigger to automatically create user profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, username)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'username');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
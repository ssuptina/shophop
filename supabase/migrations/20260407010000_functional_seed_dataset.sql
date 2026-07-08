-- Functional seed dataset for ShopHop prototype
-- Covers backend-touched frontend flows:
-- - Search Shops (shops, categories, products, smart_search_products RPC)
-- - Login by username (user_profiles lookup)
-- - Dashboard/Edit Profile (user_profiles)
-- - Saved items groundwork (user_favorites)

-- 1) Seed categories used across discovery and search.
INSERT INTO categories (name)
VALUES
  ('Clothing'),
  ('Shoes'),
  ('Accessories'),
  ('Home & Decor')
ON CONFLICT (name) DO NOTHING;

-- 2) Seed Wonderland City shops around prototype map coordinates.
WITH shop_seed(name, address, latitude, longitude, description) AS (
  VALUES
    ('Wonder Weave Collective', 'Clocktower Lane, Wonderland City', 27.71980000, 85.31810000, 'Curated looks from local independent sellers.'),
    ('Rabbit Hole Thrift Lab', 'Mosaic Street, Wonderland City', 27.71340000, 85.32930000, 'Vintage and thrift archive with rotating drops.'),
    ('Tea Party Streetwear', 'Queens Arcade, Wonderland City', 27.72610000, 85.33480000, 'Modern streetwear, sneakers, and limited capsules.'),
    ('Chessboard Heritage House', 'Rose Garden Road, Wonderland City', 27.70890000, 85.31220000, 'Traditional and handloom-focused fashion house.'),
    ('Mad Hatter New Drops', 'Neon Alley, Wonderland City', 27.72150000, 85.34010000, 'Fresh arrivals and trend-forward collections.'),
    ('Royal Thread Studio', 'Rivergate Avenue, Wonderland City', 27.73100000, 85.32790000, 'Tailored casualwear and polished essentials.'),
    ('Pocket Parade Footwear', 'Lantern Walk, Wonderland City', 27.70420000, 85.33550000, 'Footwear store for daily wear and statement pairs.'),
    ('Velvet Compass Accessories', 'Clover Circle, Wonderland City', 27.72470000, 85.30960000, 'Belts, bags, and style accessories.'),
    ('Hearth & Hanger', 'Old Mill Crescent, Wonderland City', 27.71160000, 85.30140000, 'Home decor meets lifestyle fashion edit.'),
    ('Carousel Corner Boutique', 'Sunset Plaza, Wonderland City', 27.73520000, 85.34360000, 'Boutique new arrivals and seasonal curation.')
)
INSERT INTO shops (name, address, latitude, longitude, description)
SELECT s.name, s.address, s.latitude, s.longitude, s.description
FROM shop_seed s
WHERE NOT EXISTS (
  SELECT 1
  FROM shops existing
  WHERE lower(existing.name) = lower(s.name)
);

-- 3) Seed products for search, category browsing, and recommendation flows.
WITH product_seed(name, price, description, shop_name, category_name, type, condition, size, image_url) AS (
  VALUES
    ('Vintage Denim Jacket', 2400.00, 'Washed blue denim with oversized silhouette and clean stitching.', 'Rabbit Hole Thrift Lab', 'Clothing', 'thrift', 'Excellent', 'M', null),
    ('Retro Graphic Tee', 1200.00, 'Soft cotton tee with 90s-inspired print.', 'Rabbit Hole Thrift Lab', 'Clothing', 'thrift', 'Good', 'L', null),
    ('Classic Straight Jeans', 1900.00, 'Everyday denim with classic straight fit.', 'Wonder Weave Collective', 'Clothing', 'retail', 'New', '32', null),
    ('Oxford Collar Overshirt', 2200.00, 'Relaxed fit overshirt for smart-casual layering.', 'Wonder Weave Collective', 'Clothing', 'retail', 'New', 'M', null),
    ('Handloom Festival Kurta', 2800.00, 'Woven cotton kurta with heritage detailing.', 'Chessboard Heritage House', 'Clothing', 'retail', 'New', 'L', null),
    ('Artisan Saree Wrap', 3900.00, 'Elegant drape with handcrafted border work.', 'Chessboard Heritage House', 'Clothing', 'retail', 'New', 'Free', null),
    ('Daura Set Everyday', 3400.00, 'Traditional daura set redesigned for everyday comfort.', 'Chessboard Heritage House', 'Clothing', 'retail', 'New', 'L', null),
    ('Neon Runner Sneakers', 3100.00, 'Chunky sole sneakers for city walking.', 'Tea Party Streetwear', 'Shoes', 'retail', 'New', '42', null),
    ('Canvas High-Top Shoes', 2100.00, 'Lightweight high-top canvas shoes for daily wear.', 'Tea Party Streetwear', 'Shoes', 'retail', 'New', '41', null),
    ('Monochrome Court Sneakers', 2800.00, 'Clean low-top sneakers for minimal fits.', 'Pocket Parade Footwear', 'Shoes', 'retail', 'New', '42', null),
    ('Leather Chelsea Boots', 4200.00, 'Polished leather boots for elevated street style.', 'Pocket Parade Footwear', 'Shoes', 'retail', 'New', '43', null),
    ('Leather Belt Set', 900.00, 'Two-tone everyday belts with matte buckle finish.', 'Velvet Compass Accessories', 'Accessories', 'retail', 'New', 'Free', null),
    ('Structured Tote Bag', 2600.00, 'Medium-size tote with reinforced handles.', 'Velvet Compass Accessories', 'Accessories', 'retail', 'New', 'Free', null),
    ('Silver Chain Layer Pack', 1100.00, 'Layered chain accessories for casual and streetwear outfits.', 'Velvet Compass Accessories', 'Accessories', 'retail', 'New', 'Free', null),
    ('Gradient Bomber Jacket', 3400.00, 'Light bomber with color-fade finish and ribbed cuffs.', 'Mad Hatter New Drops', 'Clothing', 'retail', 'New', 'M', null),
    ('Limited Street Cargo Pants', 2600.00, 'Tapered cargo pants with utility pockets.', 'Mad Hatter New Drops', 'Clothing', 'retail', 'New', '32', null),
    ('Seasonal Knit Cardigan', 2300.00, 'Soft knit cardigan for seasonal layering.', 'Carousel Corner Boutique', 'Clothing', 'retail', 'New', 'M', null),
    ('Everyday Linen Shirt', 1700.00, 'Breathable linen shirt with relaxed fit.', 'Royal Thread Studio', 'Clothing', 'retail', 'New', 'L', null),
    ('Signature Pleated Trousers', 2950.00, 'Tailored pleated trousers for refined everyday looks.', 'Royal Thread Studio', 'Clothing', 'retail', 'New', '32', null),
    ('Woven Throw Blanket', 1800.00, 'Soft woven throw to style cozy interiors.', 'Hearth & Hanger', 'Home & Decor', 'retail', 'New', 'Free', null),
    ('Minimal Wall Mirror', 2500.00, 'Rounded wall mirror with matte frame.', 'Hearth & Hanger', 'Home & Decor', 'retail', 'New', 'Free', null),
    ('Ceramic Table Vase', 950.00, 'Neutral ceramic vase for shelf and table decor.', 'Hearth & Hanger', 'Home & Decor', 'retail', 'New', 'Free', null)
)
INSERT INTO products (name, price, description, image_url, shop_id, category_id, type, condition, size)
SELECT
  p.name,
  p.price,
  p.description,
  p.image_url,
  s.id,
  c.id,
  p.type,
  p.condition,
  p.size
FROM product_seed p
JOIN shops s ON lower(s.name) = lower(p.shop_name)
JOIN categories c ON lower(c.name) = lower(p.category_name)
WHERE NOT EXISTS (
  SELECT 1
  FROM products existing
  WHERE lower(existing.name) = lower(p.name)
    AND existing.shop_id = s.id
);

-- 4) Ensure every auth user has a usable profile for dashboard/edit-profile/login-by-username.
INSERT INTO user_profiles (id, email, full_name, username, search_radius, created_at, updated_at)
SELECT
  u.id,
  u.email,
  COALESCE(NULLIF(u.raw_user_meta_data->>'full_name', ''), split_part(u.email, '@', 1)),
  LOWER(
    REGEXP_REPLACE(split_part(u.email, '@', 1), '[^a-zA-Z0-9_]', '', 'g')
  ) || '_' || SUBSTRING(REPLACE(u.id::text, '-', '') FROM 1 FOR 6),
  10.0,
  NOW(),
  NOW()
FROM auth.users u
ON CONFLICT (id) DO UPDATE
SET
  email = EXCLUDED.email,
  full_name = COALESCE(user_profiles.full_name, EXCLUDED.full_name),
  updated_at = NOW();

-- 5) Seed favorites for existing users so favorite-related UI has data if wired.
WITH ranked_users AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY created_at, id) AS rn
  FROM auth.users
),
ranked_products AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY created_at DESC, id) AS rn
  FROM products
)
INSERT INTO user_favorites (user_id, product_id)
SELECT u.id, p.id
FROM ranked_users u
JOIN ranked_products p
  ON (u.rn = 1 AND p.rn IN (1, 2, 3))
  OR (u.rn = 2 AND p.rn IN (4, 5, 6))
  OR (u.rn = 3 AND p.rn IN (7, 8, 9))
ON CONFLICT (user_id, product_id) DO NOTHING;

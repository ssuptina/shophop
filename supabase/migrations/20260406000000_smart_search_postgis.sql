CREATE EXTENSION IF NOT EXISTS postgis;

CREATE INDEX IF NOT EXISTS idx_shops_geog
ON shops
USING gist (geography(ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)));

CREATE OR REPLACE FUNCTION public.smart_search_products(
  p_search_query TEXT,
  p_max_price NUMERIC,
  p_radius_km NUMERIC,
  p_user_lat DOUBLE PRECISION,
  p_user_lng DOUBLE PRECISION
)
RETURNS TABLE (
  product_id UUID,
  product_name TEXT,
  price NUMERIC,
  description TEXT,
  image_url TEXT,
  product_type TEXT,
  product_condition TEXT,
  product_size TEXT,
  category_name TEXT,
  shop_id UUID,
  shop_name TEXT,
  shop_address TEXT,
  shop_latitude DOUBLE PRECISION,
  shop_longitude DOUBLE PRECISION,
  distance_meters DOUBLE PRECISION
)
LANGUAGE sql
STABLE
AS $$
  SELECT
    p.id AS product_id,
    p.name AS product_name,
    p.price,
    p.description,
    p.image_url,
    p.type AS product_type,
    p.condition AS product_condition,
    p.size AS product_size,
    c.name AS category_name,
    s.id AS shop_id,
    s.name AS shop_name,
    s.address AS shop_address,
    s.latitude::DOUBLE PRECISION AS shop_latitude,
    s.longitude::DOUBLE PRECISION AS shop_longitude,
    ST_Distance(
      geography(ST_SetSRID(ST_MakePoint(s.longitude, s.latitude), 4326)),
      geography(ST_SetSRID(ST_MakePoint(p_user_lng, p_user_lat), 4326))
    ) AS distance_meters
  FROM products p
  INNER JOIN shops s ON s.id = p.shop_id
  LEFT JOIN categories c ON c.id = p.category_id
  WHERE
    (p_search_query IS NULL OR btrim(p_search_query) = ''
      OR p.name ILIKE '%' || p_search_query || '%'
      OR c.name ILIKE '%' || p_search_query || '%')
    AND (p_max_price IS NULL OR p.price <= p_max_price)
    AND (
      p_user_lat IS NOT NULL
      AND p_user_lng IS NOT NULL
      AND p_radius_km IS NOT NULL
      AND ST_DWithin(
        geography(ST_SetSRID(ST_MakePoint(s.longitude, s.latitude), 4326)),
        geography(ST_SetSRID(ST_MakePoint(p_user_lng, p_user_lat), 4326)),
        p_radius_km * 1000
      )
    )
  ORDER BY distance_meters ASC, p.created_at DESC;
$$;

INSERT INTO products (name, price, description, shop_id, category_id, type, condition, size)
SELECT
  'Marks & Spencer Pure Cotton Oxford Shirt',
  65.00,
  'Reliable, high-quality Oxford staple for everyday retail wear.',
  s.id,
  c.id,
  'retail',
  'New',
  'M'
FROM shops s
JOIN categories c ON c.name = 'Clothing'
WHERE s.name = 'City Retail Co.'
AND NOT EXISTS (
  SELECT 1
  FROM products p
  WHERE p.name = 'Marks & Spencer Pure Cotton Oxford Shirt'
);

INSERT INTO products (name, price, description, shop_id, category_id, type, condition, size)
SELECT
  'Kingdom of White Men Daystart Shirt',
  39.00,
  'Budget-friendly clean retail shirt for optimum price filtering.',
  s.id,
  c.id,
  'retail',
  'New',
  'M'
FROM shops s
JOIN categories c ON c.name = 'Clothing'
WHERE s.name = 'City Retail Co.'
AND NOT EXISTS (
  SELECT 1
  FROM products p
  WHERE p.name = 'Kingdom of White Men Daystart Shirt'
);

INSERT INTO products (name, price, description, shop_id, category_id, type, condition, size)
SELECT
  'Levi''s Faded Denim Jacket',
  89.00,
  'Classic thrift denim outerwear, ideal for smart search denim tests.',
  s.id,
  c.id,
  'thrift',
  'Very Good',
  'L'
FROM shops s
JOIN categories c ON c.name = 'Clothing'
WHERE s.name = 'Vintage Exchange'
AND NOT EXISTS (
  SELECT 1
  FROM products p
  WHERE p.name = 'Levi''s Faded Denim Jacket'
);

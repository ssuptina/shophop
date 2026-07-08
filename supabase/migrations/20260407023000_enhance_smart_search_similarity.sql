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
  WITH scored AS (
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
      ) AS distance_meters,
      (
        CASE
          WHEN p_search_query IS NULL OR btrim(p_search_query) = '' THEN 0
          WHEN p.name ILIKE '%' || p_search_query || '%' THEN 6
          ELSE 0
        END
        + CASE WHEN COALESCE(p.description, '') ILIKE '%' || COALESCE(p_search_query, '') || '%' THEN 3 ELSE 0 END
        + CASE WHEN COALESCE(p.type, '') ILIKE '%' || COALESCE(p_search_query, '') || '%' THEN 2 ELSE 0 END
        + CASE WHEN COALESCE(c.name, '') ILIKE '%' || COALESCE(p_search_query, '') || '%' THEN 2 ELSE 0 END
        + CASE WHEN COALESCE(s.name, '') ILIKE '%' || COALESCE(p_search_query, '') || '%' THEN 1 ELSE 0 END
      ) AS relevance_score
    FROM products p
    INNER JOIN shops s ON s.id = p.shop_id
    LEFT JOIN categories c ON c.id = p.category_id
    WHERE
      (p_max_price IS NULL OR p.price <= p_max_price)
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
  )
  SELECT
    product_id,
    product_name,
    price,
    description,
    image_url,
    product_type,
    product_condition,
    product_size,
    category_name,
    shop_id,
    shop_name,
    shop_address,
    shop_latitude,
    shop_longitude,
    distance_meters
  FROM scored
  WHERE
    (p_search_query IS NULL OR btrim(p_search_query) = '' OR relevance_score > 0)
  ORDER BY
    CASE WHEN p_search_query IS NULL OR btrim(p_search_query) = '' THEN 0 ELSE relevance_score END DESC,
    distance_meters ASC,
    price ASC,
    product_name ASC;
$$;

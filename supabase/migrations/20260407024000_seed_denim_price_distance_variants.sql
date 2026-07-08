-- Extra denim-focused sample data for realistic comparison across shops.
-- Goal: same/similar denim styles with different prices and varying distances.

WITH denim_seed(name, price, description, shop_name, category_name, type, condition, size) AS (
  VALUES
    ('Denim Jacket - Classic Blue', 1800.00, 'Classic blue denim jacket, everyday fit.', 'Wonder Weave Collective', 'Clothing', 'retail', 'New', 'M'),
    ('Denim Jacket - Classic Blue', 2400.00, 'Classic blue denim jacket, premium wash.', 'Rabbit Hole Thrift Lab', 'Clothing', 'thrift', 'Excellent', 'M'),
    ('Denim Jacket - Classic Blue', 3200.00, 'Classic blue denim jacket, imported line finish.', 'Royal Thread Studio', 'Clothing', 'retail', 'New', 'M'),

    ('Denim Overshirt - Light Wash', 1600.00, 'Relaxed denim overshirt in light wash.', 'Mad Hatter New Drops', 'Clothing', 'retail', 'New', 'L'),
    ('Denim Overshirt - Light Wash', 2100.00, 'Light wash denim overshirt with softer fabric.', 'Tea Party Streetwear', 'Clothing', 'retail', 'New', 'L'),

    ('Straight Fit Denim Jeans', 1400.00, 'Straight fit denim jeans for daily use.', 'Rabbit Hole Thrift Lab', 'Clothing', 'thrift', 'Very Good', '32'),
    ('Straight Fit Denim Jeans', 1950.00, 'Straight fit denim jeans with modern finish.', 'Wonder Weave Collective', 'Clothing', 'retail', 'New', '32'),
    ('Straight Fit Denim Jeans', 2600.00, 'Straight fit denim jeans in premium line.', 'Carousel Corner Boutique', 'Clothing', 'retail', 'New', '32'),

    ('Baggy Denim Cargo', 2200.00, 'Baggy denim cargo with utility pockets.', 'Tea Party Streetwear', 'Clothing', 'retail', 'New', '34'),
    ('Baggy Denim Cargo', 2800.00, 'Baggy denim cargo with heavyweight fabric.', 'Mad Hatter New Drops', 'Clothing', 'retail', 'New', '34'),

    ('Vintage Denim Vest', 1300.00, 'Vintage-style sleeveless denim vest.', 'Rabbit Hole Thrift Lab', 'Clothing', 'thrift', 'Good', 'M'),
    ('Vintage Denim Vest', 2000.00, 'Vintage-inspired denim vest with crisp seams.', 'Royal Thread Studio', 'Clothing', 'retail', 'New', 'M')
)
INSERT INTO products (name, price, description, shop_id, category_id, type, condition, size)
SELECT
  d.name,
  d.price,
  d.description,
  s.id,
  c.id,
  d.type,
  d.condition,
  d.size
FROM denim_seed d
JOIN shops s ON lower(s.name) = lower(d.shop_name)
JOIN categories c ON lower(c.name) = lower(d.category_name)
WHERE NOT EXISTS (
  SELECT 1
  FROM products p
  WHERE lower(p.name) = lower(d.name)
    AND p.shop_id = s.id
    AND p.size = d.size
);

export type CategorySlug = 'thrifted' | 'casual' | 'traditional' | 'new';

import { supabase } from './supabase';

export interface DiscoveryShop {
  id: string;
  name: string;
  category: CategorySlug;
  type: string;
  distanceKm: number;
  priceBand: '$' | '$$' | '$$$';
  bestPriceText: string;
  area: string;
  lat: number;
  lng: number;
}

export interface SmartSearchProduct {
  id: string;
  name: string;
  price: number;
  description: string | null;
  imageUrl: string | null;
  type: string;
  condition: string | null;
  size: string | null;
  category: string;
  distanceMeters: number;
  shop: {
    id: string;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
  };
}

interface MockShop {
  id: string;
  name: string;
  address: string;
  area: string;
  latitude: number;
  longitude: number;
}

interface MockProduct {
  id: string;
  shopId: string;
  name: string;
  price: number;
  description: string;
  type: string;
  condition: string;
  size: string;
  category: string;
  tags: string[];
}

const mockShops: MockShop[] = [
  {
    id: 'ws-1',
    name: 'Wonder Weave Collective',
    address: 'Clocktower Lane, Wonderland City',
    area: 'Clocktower District',
    latitude: 27.7198,
    longitude: 85.3181,
  },
  {
    id: 'ws-2',
    name: 'Rabbit Hole Thrift Lab',
    address: 'Mosaic Street, Wonderland City',
    area: 'Mosaic Quarter',
    latitude: 27.7134,
    longitude: 85.3293,
  },
  {
    id: 'ws-3',
    name: 'Tea Party Streetwear',
    address: 'Queens Arcade, Wonderland City',
    area: 'Queens Arcade',
    latitude: 27.7261,
    longitude: 85.3348,
  },
  {
    id: 'ws-4',
    name: 'Chessboard Heritage House',
    address: 'Rose Garden Road, Wonderland City',
    area: 'Rose Garden',
    latitude: 27.7089,
    longitude: 85.3122,
  },
  {
    id: 'ws-5',
    name: 'Mad Hatter New Drops',
    address: 'Neon Alley, Wonderland City',
    area: 'Neon Alley',
    latitude: 27.7215,
    longitude: 85.3401,
  },
];

const mockProducts: MockProduct[] = [
  {
    id: 'mp-1',
    shopId: 'ws-2',
    name: 'Vintage Denim Jacket',
    price: 2400,
    description: 'Washed blue denim with oversized silhouette and clean stitching.',
    type: 'Unisex Outerwear',
    condition: 'Excellent',
    size: 'M',
    category: 'Clothing',
    tags: ['denim', 'jacket', 'vintage', 'streetwear', 'thrift'],
  },
  {
    id: 'mp-2',
    shopId: 'ws-3',
    name: 'Neon Runner Sneakers',
    price: 3100,
    description: 'Chunky sole sneakers for city walking and bold fits.',
    type: 'Footwear',
    condition: 'New',
    size: '42',
    category: 'Shoes',
    tags: ['sneakers', 'shoes', 'chunky', 'runner'],
  },
  {
    id: 'mp-3',
    shopId: 'ws-4',
    name: 'Handloom Festival Kurta',
    price: 2800,
    description: 'Soft woven cotton kurta with heritage patterning.',
    type: 'Traditional Wear',
    condition: 'New',
    size: 'L',
    category: 'Clothing',
    tags: ['kurta', 'traditional', 'festival', 'handloom'],
  },
  {
    id: 'mp-4',
    shopId: 'ws-1',
    name: 'Oxford Collar Overshirt',
    price: 2200,
    description: 'Relaxed fit overshirt in brushed cotton for smart casual layering.',
    type: 'Casual Shirt',
    condition: 'New',
    size: 'M',
    category: 'Clothing',
    tags: ['oxford', 'shirt', 'casual', 'layering'],
  },
  {
    id: 'mp-5',
    shopId: 'ws-5',
    name: 'Limited Street Cargo Pants',
    price: 2600,
    description: 'Tapered cargo pants with reflective trim and utility pockets.',
    type: 'Streetwear Bottoms',
    condition: 'New',
    size: '32',
    category: 'Clothing',
    tags: ['streetwear', 'cargo', 'pants', 'new arrivals'],
  },
  {
    id: 'mp-6',
    shopId: 'ws-2',
    name: 'Retro Graphic Tee',
    price: 1200,
    description: 'Soft cotton tee with 90s inspired print.',
    type: 'T-Shirt',
    condition: 'Good',
    size: 'L',
    category: 'Clothing',
    tags: ['tee', 'graphic', 'retro', 'thrifted'],
  },
  {
    id: 'mp-7',
    shopId: 'ws-1',
    name: 'Leather Belt Set',
    price: 900,
    description: 'Two-tone everyday belts with matte buckle finish.',
    type: 'Accessory',
    condition: 'New',
    size: 'Free',
    category: 'Accessories',
    tags: ['belt', 'accessories', 'minimal'],
  },
  {
    id: 'mp-8',
    shopId: 'ws-3',
    name: 'Canvas High-Top Shoes',
    price: 2100,
    description: 'Lightweight high-top canvas shoes for daily wear.',
    type: 'Footwear',
    condition: 'New',
    size: '41',
    category: 'Shoes',
    tags: ['shoes', 'canvas', 'high-top', 'casual'],
  },
  {
    id: 'mp-9',
    shopId: 'ws-4',
    name: 'Artisan Saree Wrap',
    price: 3900,
    description: 'Elegant drape with handcrafted border detailing.',
    type: 'Traditional Wear',
    condition: 'New',
    size: 'Free',
    category: 'Clothing',
    tags: ['saree', 'traditional', 'artisan'],
  },
  {
    id: 'mp-10',
    shopId: 'ws-5',
    name: 'Gradient Bomber Jacket',
    price: 3400,
    description: 'Light bomber with color-fade finish and ribbed cuffs.',
    type: 'Outerwear',
    condition: 'New',
    size: 'M',
    category: 'Clothing',
    tags: ['jacket', 'bomber', 'new arrivals', 'streetwear'],
  },
];

export const categoryCards: Array<{
  slug: CategorySlug;
  title: string;
  subtitle: string;
}> = [
  { slug: 'thrifted', title: 'Thrifted', subtitle: 'Second-hand gems and vintage picks' },
  { slug: 'casual', title: 'Casual', subtitle: 'Everyday wear from trusted local stores' },
  { slug: 'traditional', title: 'Traditional', subtitle: 'Cultural staples and heritage fabrics' },
  { slug: 'new', title: 'New Arrivals', subtitle: 'Fresh drops and trending collections' },
];

export const subCategoriesByCategory: Record<CategorySlug, string[]> = {
  thrifted: ['Vintage', 'Denim', 'Jackets', 'Accessories'],
  casual: ['Denim', 'T-shirts', 'Shorts', 'Outerwear'],
  traditional: ['Kurtas', 'Sarees', 'Daura Suruwal', 'Handloom'],
  new: ['Seasonal Drops', 'Streetwear', 'Limited Editions', 'Featured'],
};

interface SmartSearchRpcRow {
  product_id: string;
  product_name: string;
  price: number;
  description: string | null;
  image_url: string | null;
  product_type: string;
  product_condition: string | null;
  product_size: string | null;
  category_name: string;
  shop_id: string;
  shop_name: string;
  shop_address: string;
  shop_latitude: number;
  shop_longitude: number;
  distance_meters: number;
}

function mapRowToSmartProduct(row: SmartSearchRpcRow): SmartSearchProduct {
  return {
    id: row.product_id,
    name: row.product_name,
    price: Number(row.price),
    description: row.description,
    imageUrl: row.image_url,
    type: row.product_type,
    condition: row.product_condition,
    size: row.product_size,
    category: row.category_name,
    distanceMeters: Number(row.distance_meters),
    shop: {
      id: row.shop_id,
      name: row.shop_name,
      address: row.shop_address,
      latitude: Number(row.shop_latitude),
      longitude: Number(row.shop_longitude),
    },
  };
}

function inferCategoryFromQuery(searchQuery: string, categoryHint?: string): string | undefined {
  const text = searchQuery.toLowerCase();
  if (/(shoe|sneaker|boot|oxford)/i.test(text)) return 'Shoes';
  if (/(denim|shirt|jacket|kurta|saree|tee|clothing)/i.test(text)) return 'Clothing';
  if (/(accessory|accessories|bag|belt|watch|hat)/i.test(text)) return 'Accessories';
  if (/(home|decor)/i.test(text)) return 'Home & Decor';

  if (categoryHint === 'thrifted' || categoryHint === 'casual' || categoryHint === 'traditional' || categoryHint === 'new') {
    return 'Clothing';
  }

  return undefined;
}

function toRadians(value: number): number {
  return (value * Math.PI) / 180;
}

function calculateDistanceMeters(fromLat: number, fromLng: number, toLat: number, toLng: number): number {
  const earthRadiusMeters = 6371000;
  const deltaLat = toRadians(toLat - fromLat);
  const deltaLng = toRadians(toLng - fromLng);
  const latA = toRadians(fromLat);
  const latB = toRadians(toLat);

  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.sin(deltaLng / 2) * Math.sin(deltaLng / 2) * Math.cos(latA) * Math.cos(latB);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusMeters * c;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/i)
    .filter((term) => term.length > 1);
}

function semanticTerms(queryTerms: string[]): string[] {
  const related: Record<string, string[]> = {
    sneaker: ['shoes', 'runner', 'footwear'],
    shoes: ['sneakers', 'footwear', 'oxford', 'canvas'],
    denim: ['jacket', 'jeans', 'vintage'],
    kurta: ['traditional', 'festival', 'handloom'],
    vintage: ['retro', 'thrift', 'thrifted'],
    oxford: ['shirt', 'casual', 'smart'],
    streetwear: ['cargo', 'bomber', 'new', 'drops'],
  };

  return queryTerms.flatMap((term) => related[term] ?? []);
}

function mapMockToSmartProduct(product: MockProduct, userLatitude: number, userLongitude: number): SmartSearchProduct {
  const shop = mockShops.find((candidate) => candidate.id === product.shopId);

  if (!shop) {
    throw new Error(`Missing mock shop for product ${product.id}`);
  }

  return {
    id: product.id,
    name: product.name,
    price: product.price,
    description: product.description,
    imageUrl: null,
    type: product.type,
    condition: product.condition,
    size: product.size,
    category: product.category,
    distanceMeters: calculateDistanceMeters(userLatitude, userLongitude, shop.latitude, shop.longitude),
    shop: {
      id: shop.id,
      name: shop.name,
      address: shop.address,
      latitude: shop.latitude,
      longitude: shop.longitude,
    },
  };
}

function runMockSmartSearch(params: {
  searchQuery: string;
  maxPrice: number;
  radiusKm: number;
  userLatitude: number;
  userLongitude: number;
}): SmartSearchProduct[] {
  const queryTerms = tokenize(params.searchQuery);
  const semantic = semanticTerms(queryTerms);
  const maxDistanceMeters = params.radiusKm * 1000;

  const ranked = mockProducts
    .map((product) => {
      const result = mapMockToSmartProduct(product, params.userLatitude, params.userLongitude);
      const haystackTerms = tokenize(
        [
          product.name,
          product.description,
          product.type,
          product.category,
          result.shop.name,
          result.shop.address,
          ...product.tags,
        ].join(' ')
      );

      const matchCount = queryTerms.filter((term) => haystackTerms.includes(term)).length;
      const semanticCount = semantic.filter((term) => haystackTerms.includes(term)).length;
      const priceScore = Math.max(0, 1 - result.price / Math.max(params.maxPrice, 1));
      const distanceScore = Math.max(0, 1 - result.distanceMeters / Math.max(maxDistanceMeters, 1));

      const score = matchCount * 4 + semanticCount * 2 + priceScore * 1.5 + distanceScore * 2;

      return { result, score };
    })
    .filter(({ result, score }) => {
      const withinPrice = result.price <= params.maxPrice;
      const withinRadius = result.distanceMeters <= maxDistanceMeters;
      const hasQuery = queryTerms.length > 0;
      const hasSignal = score > 0;
      return withinPrice && withinRadius && (!hasQuery || hasSignal);
    })
    .sort((a, b) => b.score - a.score || a.result.distanceMeters - b.result.distanceMeters)
    .slice(0, 12)
    .map((item) => item.result);

  return ranked;
}

function runMockFeaturedRecommendations(params: {
  searchQuery: string;
  maxPrice: number;
  categoryHint?: string;
}): SmartSearchProduct[] {
  const category = inferCategoryFromQuery(params.searchQuery, params.categoryHint);
  const centerLat = 27.7172;
  const centerLng = 85.324;

  return mockProducts
    .map((product) => mapMockToSmartProduct(product, centerLat, centerLng))
    .filter((product) => product.price <= params.maxPrice && (!category || product.category === category))
    .sort((a, b) => a.price - b.price)
    .slice(0, 8);
}

export async function smartSearchProducts(params: {
  searchQuery: string;
  maxPrice: number;
  radiusKm: number;
  userLatitude: number;
  userLongitude: number;
}): Promise<SmartSearchProduct[]> {
  try {
    const { data, error } = await supabase.rpc('smart_search_products', {
      p_search_query: params.searchQuery,
      p_max_price: params.maxPrice,
      p_radius_km: params.radiusKm,
      p_user_lat: params.userLatitude,
      p_user_lng: params.userLongitude,
    });

    if (!error && Array.isArray(data)) {
      return (data as SmartSearchRpcRow[]).map(mapRowToSmartProduct);
    }
  } catch {
    // Fall through to local prototype data.
  }

  return runMockSmartSearch(params);
}

export async function fetchFeaturedRecommendations(params: {
  searchQuery: string;
  maxPrice: number;
  categoryHint?: string;
}): Promise<SmartSearchProduct[]> {
  const inferredCategory = inferCategoryFromQuery(params.searchQuery, params.categoryHint);

  try {
    let query = supabase
      .from('products')
      .select(
        `
        id,
        name,
        price,
        description,
        image_url,
        type,
        condition,
        size,
        categories!inner(name),
        shops!inner(id, name, address, latitude, longitude)
        `
      )
      .lte('price', params.maxPrice)
      .order('created_at', { ascending: false })
      .limit(8);

    if (inferredCategory) {
      query = query.eq('categories.name', inferredCategory);
    }

    const { data, error } = await query;

    if (!error && data) {
      return data.flatMap((item) => {
        const category = Array.isArray(item.categories) ? item.categories[0] : item.categories;
        const shop = Array.isArray(item.shops) ? item.shops[0] : item.shops;

        if (!category || !shop) {
          return [];
        }

        return [
          {
            id: item.id,
            name: item.name,
            price: Number(item.price),
            description: item.description,
            imageUrl: item.image_url,
            type: item.type,
            condition: item.condition,
            size: item.size,
            category: category.name,
            distanceMeters: 0,
            shop: {
              id: shop.id,
              name: shop.name,
              address: shop.address,
              latitude: Number(shop.latitude),
              longitude: Number(shop.longitude),
            },
          } satisfies SmartSearchProduct,
        ];
      });
    }
  } catch {
    // Fall through to local prototype data.
  }

  return runMockFeaturedRecommendations(params);
}

import SmartSearchView from './SmartSearchView';

function parseFirst(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

function normalizePrototypeLocation(value: string | undefined): string {
  const fallback = 'Wonderland City';
  if (!value) return fallback;

  const normalized = value.trim();
  if (!normalized) return fallback;

  if (/kathmandu|nepal/i.test(normalized)) {
    return fallback;
  }

  return normalized;
}

export default async function MapPage({ searchParams }: any) {
  const resolvedSearchParams = await searchParams;

  const category = parseFirst(resolvedSearchParams?.category);
  const searchQuery = parseFirst(resolvedSearchParams?.q) ?? parseFirst(resolvedSearchParams?.type) ?? '';
  const radiusRaw = parseFirst(resolvedSearchParams?.radius);
  const location = normalizePrototypeLocation(parseFirst(resolvedSearchParams?.location));
  const latRaw = parseFirst(resolvedSearchParams?.lat);
  const lngRaw = parseFirst(resolvedSearchParams?.lng);

  const radius = Number.isFinite(Number(radiusRaw)) ? Number(radiusRaw) : 3;
  const latitude = Number.isFinite(Number(latRaw)) ? Number(latRaw) : 27.7172;
  const longitude = Number.isFinite(Number(lngRaw)) ? Number(lngRaw) : 85.324;

  return (
    <main className="max-w-350 mx-auto px-5 py-8">
      <SmartSearchView
        initialCategory={category}
        initialSearchQuery={searchQuery}
        initialRadius={radius}
        initialLocation={location}
        initialLatitude={latitude}
        initialLongitude={longitude}
      />
    </main>
  );
}

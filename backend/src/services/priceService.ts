import { v4 as uuid } from "uuid";

type Offer = {
  id: string;
  productId: string;
  vendor: string;
  price: number;
  currency: string;
  url: string;
  rating?: number;
  scrapedAt: string;
};

type Product = {
  id: string;
  title: string;
  brand?: string;
  category?: string;
  thumbnailUrl?: string;
  offers: Offer[];
};

// --- Mock vendor adapters (replace with real scrapers or APIs) ---
async function vendorA(query: string): Promise<Product[]> {
  return [
    {
      id: uuid(),
      title: `${query} — VendorA Model`,
      brand: "BrandA",
      category: "General",
      thumbnailUrl: "https://placehold.co/400x300",
      offers: [{
        id: uuid(), productId: "temp", vendor: "VendorA", price: 100.99, currency: "USD",
        url: "https://vendor-a.example/item", rating: 4.3, scrapedAt: new Date().toISOString()
      }]
    }
  ];
}

async function vendorB(query: string): Promise<Product[]> {
  return [
    {
      id: uuid(),
      title: `${query} — VendorB Edition`,
      brand: "BrandB",
      category: "General",
      thumbnailUrl: "https://placehold.co/400x300",
      offers: [{
        id: uuid(), productId: "temp", vendor: "VendorB", price: 95.49, currency: "USD",
        url: "https://vendor-b.example/item", rating: 4.5, scrapedAt: new Date().toISOString()
      }]
    }
  ];
}

function normalize(products: Product[]): Product[] {
  // fix offer.productId to match product.id
  return products.map(p => ({
    ...p,
    offers: p.offers.map(o => ({ ...o, productId: p.id }))
  }));
}

// In-memory cache (replace with DB in production)
const productCache = new Map<string, Product>();

export async function aggregateSearch(
  query: string,
  opts: { min?: number; max?: number; sort?: "priceAsc" | "priceDesc" | "rating" }
) {
  const vendors = await Promise.all([vendorA(query), vendorB(query)]);
  let merged: Product[] = normalize(vendors.flat());

  // Create a synthetic "same product" merge if titles match loosely (demo only)
  // In reality, you'd match by GTIN/UPC/MPN or strong heuristics.
  const byTitle = new Map<string, Product>();
  for (const p of merged) {
    const key = p.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (!byTitle.has(key)) {
      byTitle.set(key, { ...p, offers: [...p.offers] });
    } else {
      const existing = byTitle.get(key)!;
      existing.offers.push(...p.offers);
      // prefer lowest price thumb/brand/category if missing
      if (!existing.thumbnailUrl && p.thumbnailUrl) existing.thumbnailUrl = p.thumbnailUrl;
      if (!existing.brand && p.brand) existing.brand = p.brand;
      if (!existing.category && p.category) existing.category = p.category;
    }
  }
  let products = Array.from(byTitle.values());

  // Filter by price range on min offer
  if (opts.min !== undefined || opts.max !== undefined) {
    products = products.filter(p => {
      const minOffer = Math.min(...p.offers.map(o => o.price));
      if (opts.min !== undefined && minOffer < opts.min) return false;
      if (opts.max !== undefined && minOffer > opts.max) return false;
      return true;
    });
  }

  // Sorting
  if (opts.sort === "priceAsc") {
    products.sort((a,b) => Math.min(...a.offers.map(o=>o.price)) - Math.min(...b.offers.map(o=>o.price)));
  } else if (opts.sort === "priceDesc") {
    products.sort((a,b) => Math.min(...b.offers.map(o=>o.price)) - Math.min(...a.offers.map(o=>o.price)));
  } else if (opts.sort === "rating") {
    products.sort((a,b) => (avgRating(b) - avgRating(a)));
  }

  // Cache
  for (const p of products) productCache.set(p.id, p);

  return { query, count: products.length, products };
}

function avgRating(p: Product): number {
  const rs = p.offers.map(o => o.rating ?? 0);
  return rs.length ? rs.reduce((a,b)=>a+b,0)/rs.length : 0;
}

export async function getProductById(id: string) {
  return productCache.get(id);
}

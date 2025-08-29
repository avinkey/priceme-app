export const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:8080";

export async function searchProducts(q: string, opts?: { min?: number; max?: number; sort?: string }) {
  const params = new URLSearchParams({ q });
  if (opts?.min !== undefined) params.set("min", String(opts.min));
  if (opts?.max !== undefined) params.set("max", String(opts.max));
  if (opts?.sort) params.set("sort", opts.sort);
  const res = await fetch(`${API_BASE}/api/products/search?${params.toString()}`);
  if (!res.ok) throw new Error(`Search failed: ${res.status}`);
  return res.json();
}

export async function getProduct(id: string) {
  const res = await fetch(`${API_BASE}/api/products/${id}`);
  if (!res.ok) throw new Error(`Not found`);
  return res.json();
}

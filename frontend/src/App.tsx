import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProductCard from "./components/ProductCard";
import { searchProducts } from "./lib/api";

export default function App() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("priceAsc");
  const [min, setMin] = useState<string>("");
  const [max, setMax] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);

  async function doSearch() {
    setLoading(true); setErr(null);
    try {
      const data = await searchProducts(q, {
        sort,
        min: min ? Number(min) : undefined,
        max: max ? Number(max) : undefined
      });
      setResults(data);
    } catch (e:any) {
      setErr(e.message ?? String(e));
    } finally { setLoading(false); }
  }

  return (
    <div className="container py-8">
      <header className="flex items-center justify-between mb-6">
        <div className="text-2xl font-extrabold">Price<span className="opacity-60">Me</span></div>
        <nav className="text-sm opacity-70">Compare smarter.</nav>
      </header>

      <div className="card mb-4">
        <div className="flex flex-col gap-3">
          <SearchBar value={q} onChange={setQ} onSubmit={doSearch} />
          <div className="flex flex-wrap gap-3 items-center">
            <label className="text-sm">
              Sort
              <select className="input ml-2" value={sort} onChange={(e)=>setSort(e.target.value)}>
                <option value="priceAsc">Price ↑</option>
                <option value="priceDesc">Price ↓</option>
                <option value="rating">Rating</option>
              </select>
            </label>
            <label className="text-sm">Min <input className="input ml-2 w-28" value={min} onChange={(e)=>setMin(e.target.value)} placeholder="0" /></label>
            <label className="text-sm">Max <input className="input ml-2 w-28" value={max} onChange={(e)=>setMax(e.target.value)} placeholder="9999" /></label>
          </div>
        </div>
      </div>

      {loading && <div className="card">Loading...</div>}
      {err && <div className="card text-red-600">Error: {err}</div>}
      {results && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {results.products.map((p:any) => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </div>
  );
}

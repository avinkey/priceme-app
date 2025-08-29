import React from "react";

type Offer = {
  vendor: string;
  price: number;
  currency: string;
  url: string;
  rating?: number;
};

type Product = {
  id: string;
  title: string;
  brand?: string;
  category?: string;
  thumbnailUrl?: string;
  offers: Offer[];
};

export default function ProductCard({ p }: { p: Product }) {
  const minOffer = p.offers.reduce((a,b)=> a.price < b.price ? a : b);
  return (
    <div className="card flex flex-col gap-3">
      <img src={p.thumbnailUrl || "https://placehold.co/600x400"} alt={p.title} className="rounded-xl w-full h-40 object-cover"/>
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{p.title}</h3>
        <p className="text-sm text-gray-500">{p.brand ?? ""} {p.category ? `• ${p.category}` : ""}</p>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-2xl font-bold">{minOffer.currency} {minOffer.price.toFixed(2)}</div>
          {typeof minOffer.rating === "number" && (
            <div className="text-xs opacity-70">Rating ~ {minOffer.rating.toFixed(1)}★</div>
          )}
        </div>
        <a className="btn-primary" href={minOffer.url} target="_blank" rel="noreferrer">View</a>
      </div>
    </div>
  );
}

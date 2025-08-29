import React from "react";

export default function SearchBar({ value, onChange, onSubmit }:{ value:string; onChange:(v:string)=>void; onSubmit:()=>void }) {
  return (
    <div className="flex gap-2">
      <input className="input" placeholder="Search products..." value={value} onChange={(e)=>onChange(e.target.value)} onKeyDown={(e)=>{ if (e.key==='Enter') onSubmit(); }} />
      <button className="btn-primary" onClick={onSubmit}>Search</button>
    </div>
  );
}

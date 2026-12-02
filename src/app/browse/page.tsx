"use client";
import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import type { Listing } from "@/lib/types";
import ListingCard from "@/components/ListingCard";
import { BRANDS, CITIES, PTA_OPTIONS, CONDITIONS } from "@/lib/constants";
export default function BrowsePage({ searchParams }: { searchParams: { q?: string } }) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [brand, setBrand] = useState(""); const [city, setCity] = useState("");
  const [pta, setPta] = useState(""); const [condition, setCondition] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  useEffect(() => {
    if (!supabase) return;
    let query = supabase.from("listings").select("*").eq("status", "published").order("created_at", { ascending: false }).limit(50);
    if (brand) query = query.eq("brand", brand);
    if (city) query = query.eq("city", city);
    if (pta) query = query.eq("pta_status", pta);
    if (condition) query = query.eq("condition", condition);
    if (maxPrice) query = query.lte("price_pkr", Number(maxPrice));
    query.then(({ data }) => setListings((data as Listing[]) || []));
  }, [brand, city, pta, condition, maxPrice]);
  return (
    <div>
      <h1 className="text-2xl font-bold">Browse All Mobiles {searchParams.q ? `- ${searchParams.q}` : ""}</h1>
      {!isSupabaseConfigured && <p className="mt-3 bg-amber-50 border p-3 rounded">Supabase is not connected yet. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local (see README) to load live listings.</p>}
      <div className="flex flex-wrap gap-2 mt-4">
        <select value={brand} onChange={(e) => setBrand(e.target.value)} className="border rounded px-2 py-2"><option value="">All brands</option>{BRANDS.map((b) => <option key={b}>{b}</option>)}</select>
        <select value={city} onChange={(e) => setCity(e.target.value)} className="border rounded px-2 py-2"><option value="">All cities</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select>
        <select value={pta} onChange={(e) => setPta(e.target.value)} className="border rounded px-2 py-2"><option value="">Any PTA status</option>{PTA_OPTIONS.map((p) => <option key={p}>{p}</option>)}</select>
        <select value={condition} onChange={(e) => setCondition(e.target.value)} className="border rounded px-2 py-2"><option value="">Any condition</option>{CONDITIONS.map((c) => <option key={c}>{c}</option>)}</select>
        <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max price PKR" className="border rounded px-2 py-2 w-36" />
      </div>
      {listings.length === 0 ? <p className="mt-6 bg-white p-6 rounded shadow">No listings match yet. Be the first to <a href="/sell">post an ad - it is free</a>.</p> : <div className="grid md:grid-cols-3 gap-4 mt-6">{listings.map((l) => <ListingCard key={l.id} listing={l} />)}</div>}
    </div>
  );
}

"use client";
import { useState } from "react";
export default function SearchBar() {
  const [q, setQ] = useState("");
  return (
    <form action="/browse" className="flex gap-2 w-full max-w-xl">
      <input name="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search iPhone 13, Samsung S23, Pixel 8..." className="flex-1 border rounded px-3 py-2" />
      <button className="bg-brand-600 text-white px-4 py-2 rounded">Search</button>
    </form>
  );
}

"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Listing } from "@/lib/types";
import { supabase } from "@/lib/supabase";

function whatsappNumber(number: string) {
  const digits = number.replace(/\D/g, "");
  if (digits.startsWith("03")) return "92" + digits.slice(1);
  if (digits.startsWith("3")) return "92" + digits;
  return digits;
}

export default function ListingCard({ listing }: { listing: Listing }) {
  const [loggedIn, setLoggedIn] = useState(false);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setLoggedIn(Boolean(data.user)));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setLoggedIn(Boolean(session?.user)));
    return () => listener.subscription.unsubscribe();
  }, []);

  const phone = listing.mobile_number || "";
  const message = encodeURIComponent(`Assalamoalaikum, I want to buy your ${listing.title} listed on MobileBazaar PK for Rs ${listing.price_pkr.toLocaleString("en-PK")}. Is it available?`);

  return (
    <article className="bg-white rounded-lg shadow p-4">
      <p className="text-xs text-slate-500">{listing.brand} - {listing.city} - {listing.pta_status}</p>
      <h3 className="font-semibold mt-1">{listing.title}</h3>
      <p className="text-sm text-slate-600">{listing.condition} {listing.ram_gb ? `| ${listing.ram_gb}GB RAM` : ""} {listing.storage_gb ? `| ${listing.storage_gb}GB` : ""}</p>
      <p className="font-bold text-brand-700 mt-2">Rs {listing.price_pkr.toLocaleString("en-PK")}</p>
      {listing.featured && <span className="text-xs bg-amber-100 px-2 py-1 rounded">Featured</span>}
      {listing.seller_name && <p className="text-sm mt-2">Seller: {listing.seller_name}</p>}

      {!loggedIn ? (
        <Link href="/auth/login" className="block text-center mt-3 bg-brand-600 text-white px-4 py-2 rounded font-semibold">Login to Buy</Link>
      ) : phone ? (
        <div className="mt-3 space-y-2">
          <div className="flex gap-2">
            <a href={`tel:${phone}`} className="flex-1 text-center bg-brand-600 text-white px-3 py-2 rounded font-semibold">Call Seller</a>
            <a href={`https://wa.me/${whatsappNumber(phone)}?text=${message}`} target="_blank" rel="noreferrer" className="flex-1 text-center bg-green-600 text-white px-3 py-2 rounded font-semibold">WhatsApp</a>
          </div>
          <p className="text-sm">Seller number: {phone}</p>
          {listing.payment_jazzcash && <p className="text-sm">JazzCash: {listing.payment_jazzcash}</p>}
          {listing.payment_easypaisa && <p className="text-sm">Easypaisa: {listing.payment_easypaisa}</p>}
          <p className="text-xs text-slate-500">Buy directly from the seller. Meet in a public place and check the phone before paying.</p>
        </div>
      ) : (
        <p className="text-sm mt-3">Seller contact number is not available on this ad.</p>
      )}
    </article>
  );
}

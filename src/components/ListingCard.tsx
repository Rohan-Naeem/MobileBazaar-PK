import Link from "next/link";
import type { Listing } from "@/lib/types";
export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="bg-white rounded-lg shadow p-4">
      <p className="text-xs text-slate-500">{listing.brand} - {listing.city} - {listing.pta_status}</p>
      <h3 className="font-semibold mt-1"><Link href={`/browse?listing=${listing.id}`}>{listing.title}</Link></h3>
      <p className="text-sm text-slate-600">{listing.condition} {listing.ram_gb ? `| ${listing.ram_gb}GB RAM` : ""} {listing.storage_gb ? `| ${listing.storage_gb}GB` : ""}</p>
      <p className="font-bold text-brand-700 mt-2">Rs {listing.price_pkr.toLocaleString("en-PK")}</p>
      {listing.featured && <span className="text-xs bg-amber-100 px-2 py-1 rounded">Featured</span>}
    </article>
  );
}

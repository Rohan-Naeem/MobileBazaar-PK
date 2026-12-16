import type { Metadata } from "next";
export const metadata: Metadata = { title: "New Mobile Phones in Pakistan - MobileBazaar PK", description: "Buy new mobile phones in Pakistan from sellers across the country. Prices in PKR and PTA status on every listing.", alternates: { canonical: "/new" } };
import Link from "next/link";
export default function NewPage() { return (<div><h1 className="text-2xl font-bold">New Mobile Phones in Pakistan</h1><p className="mt-2">Brand new and box-packed phones from dealers and sellers. <Link href="/browse">Browse all new listings</Link></p></div>); }

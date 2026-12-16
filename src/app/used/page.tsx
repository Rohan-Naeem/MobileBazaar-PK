import type { Metadata } from "next";
export const metadata: Metadata = { title: "Used Mobile Phones in Pakistan - MobileBazaar PK", description: "Buy used mobile phones in Pakistan with PTA status, battery health and prices in PKR. Post a free ad to sell your phone.", alternates: { canonical: "/used" } };
import Link from "next/link";
export default function UsedPage() { return (<div><h1 className="text-2xl font-bold">Used Mobile Phones in Pakistan</h1><p className="mt-2">Verified used phones with PTA status, battery health, phone age and photos. <Link href="/browse">Browse all used listings</Link></p></div>); }

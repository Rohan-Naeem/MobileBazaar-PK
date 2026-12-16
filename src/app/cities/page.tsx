import type { Metadata } from "next";
export const metadata: Metadata = { title: "Buy and Sell Mobiles by City in Pakistan", description: "Browse used and new mobiles by city in Pakistan, including Lahore, Karachi, Islamabad and Rawalpindi.", alternates: { canonical: "/cities" } };
import Link from "next/link";
import { CITIES } from "@/lib/constants";
export default function CitiesPage() { return (<div><h1 className="text-2xl font-bold">Mobiles by City</h1><div className="flex flex-wrap gap-2 mt-4">{CITIES.map((c) => (<Link key={c} href={`/cities/${c.toLowerCase()}`} className="bg-white px-3 py-2 rounded shadow">{c}</Link>))}</div><p className="mt-4 text-sm">Admins can add new cities from the admin panel - no code change needed.</p></div>); }

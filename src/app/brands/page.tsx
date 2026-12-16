import type { Metadata } from "next";
export const metadata: Metadata = { title: "Mobile Brands in Pakistan - MobileBazaar PK", description: "Browse mobiles by brand in Pakistan, including Apple, Samsung, Xiaomi, Infinix and Tecno, with PTA status and prices in PKR.", alternates: { canonical: "/brands" } };
import Link from "next/link";
import { BRANDS } from "@/lib/constants";
export default function BrandsPage() { return (<div><h1 className="text-2xl font-bold">Mobile Brands</h1><div className="grid md:grid-cols-3 gap-3 mt-4">{BRANDS.map((b) => (<Link key={b} href={`/brands/${encodeURIComponent(b.toLowerCase().replace(/ /g, "-"))}`} className="bg-white p-4 rounded shadow">{b}</Link>))}</div></div>); }

import type { Metadata } from "next";
export function generateMetadata({ params }: { params: { brand: string } }): Metadata { const brand = decodeURIComponent(params.brand).replace(/-/g, " "); const name = brand.replace(/\b\w/g, (c) => c.toUpperCase()); return { title: `${name} Mobiles in Pakistan - MobileBazaar PK`, description: `Buy and sell ${name} mobiles in Pakistan with PTA status and prices in PKR.`, alternates: { canonical: `/brands/${params.brand}` } }; }
import Link from "next/link";
export default function BrandPage({ params }: { params: { brand: string } }) {
  const brand = decodeURIComponent(params.brand).replace(/-/g, " ");
  return (<div><h1 className="text-2xl font-bold capitalize">{brand} Mobiles in Pakistan</h1><p className="mt-2">All {brand} listings, with PTA status and prices in PKR. <Link href="/browse">Browse all listings</Link></p></div>);
}

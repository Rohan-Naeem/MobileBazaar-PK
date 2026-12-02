import Link from "next/link";
export default function BrandPage({ params }: { params: { brand: string } }) {
  const brand = decodeURIComponent(params.brand).replace(/-/g, " ");
  return (<div><h1 className="text-2xl font-bold capitalize">{brand} Mobiles in Pakistan</h1><p className="mt-2">All {brand} listings, with PTA status and prices in PKR. <Link href="/browse">Browse all listings</Link></p></div>);
}

import Link from "next/link";
export default function CityPage({ params }: { params: { city: string } }) {
  const city = decodeURIComponent(params.city);
  return (<div><h1 className="text-2xl font-bold capitalize">Used Mobiles in {city}</h1><p className="mt-2">Buy and sell mobiles in {city}. Meet in a public place and verify PTA status before paying. <Link href="/browse">Browse all listings</Link></p></div>);
}

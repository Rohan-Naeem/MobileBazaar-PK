import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import { BRANDS, CITIES } from "@/lib/constants";
export default function Home() {
  return (
    <div>
      <section className="bg-white rounded-xl p-6 shadow">
        <h1 className="text-3xl font-bold">Buy &amp; Sell Mobiles in Pakistan</h1>
        <p className="mt-2 text-slate-600">Free ads. PTA Approved, Non-PTA and CPID clearly shown. Prices in PKR. Browse without an account - sign up only when you post an ad or contact a seller.</p>
        <div className="mt-4"><SearchBar /></div>
        <p className="mt-3 text-sm">Popular: <Link href="/browse?q=iPhone%2013">iPhone 13</Link> | <Link href="/browse?q=Samsung%20S23">Samsung S23</Link> | <Link href="/browse?q=Pixel%208">Pixel 8</Link></p>
      </section>
      <section className="mt-8"><h2 className="text-xl font-bold">Browse by Brand</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-3">{BRANDS.map((b) => (<Link key={b} href={`/brands/${encodeURIComponent(b.toLowerCase().replace(/ /g, "-"))}`} className="bg-white p-4 rounded shadow text-center">{b}</Link>))}</div>
      </section>
      <section className="mt-8"><h2 className="text-xl font-bold">Browse by City</h2>
        <div className="flex flex-wrap gap-2 mt-3">{CITIES.map((c) => (<Link key={c} href={`/cities/${c.toLowerCase()}`} className="bg-white px-3 py-2 rounded shadow">{c}</Link>))}</div>
      </section>
      <section className="mt-8 bg-white rounded-xl p-6 shadow"><h2 className="text-xl font-bold">How it works</h2>
        <ol className="list-decimal ml-5 mt-2 space-y-1"><li>Browse listings - no account needed.</li><li>Create a free account to post an ad or contact a seller.</li><li>Check PTA status, IMEI and battery health before paying.</li><li>Pay the seller directly on their JazzCash / Easypaisa number, or Cash on Delivery where offered.</li></ol>
        <p className="mt-3"><Link href="/how-it-works">Read the full guide</Link> | <Link href="/sell">Post your first ad - free</Link></p>
      </section>
    </div>
  );
}

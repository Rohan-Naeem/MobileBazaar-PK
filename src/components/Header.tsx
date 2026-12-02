import Link from "next/link";
export default function Header() {
  return (
    <header className="bg-brand-700 text-white shadow sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4 flex-wrap">
        <Link href="/" className="text-xl font-bold text-white">MobileBazaar PK</Link>
        <nav className="flex gap-4 text-sm flex-wrap">
          <Link href="/browse" className="text-white/90">Browse</Link>
          <Link href="/used" className="text-white/90">Used</Link>
          <Link href="/new" className="text-white/90">New</Link>
          <Link href="/brands" className="text-white/90">Brands</Link>
          <Link href="/cities" className="text-white/90">Cities</Link>
          <Link href="/price-guide" className="text-white/90">Price Guide</Link>
        </nav>
        <div className="ml-auto flex gap-2">
          <Link href="/auth/login" className="px-3 py-2 border border-white/40 text-white rounded">Login</Link>
          <Link href="/sell" className="px-3 py-2 bg-amber-500 text-slate-900 font-semibold rounded">Sell Your Mobile</Link>
        </div>
      </div>
    </header>
  );
}

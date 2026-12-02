import Link from "next/link";
export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4 flex-wrap">
        <Link href="/" className="text-xl font-bold text-brand-700">MobileBazaar PK</Link>
        <nav className="flex gap-4 text-sm flex-wrap">
          <Link href="/browse">Browse</Link>
          <Link href="/used">Used</Link>
          <Link href="/new">New</Link>
          <Link href="/brands">Brands</Link>
          <Link href="/cities">Cities</Link>
          <Link href="/price-guide">Price Guide</Link>
        </nav>
        <div className="ml-auto flex gap-2">
          <Link href="/auth/login" className="px-3 py-2 border rounded">Login</Link>
          <Link href="/sell" className="px-3 py-2 bg-brand-600 text-white rounded">Sell Your Mobile</Link>
        </div>
      </div>
    </header>
  );
}

import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-4 gap-6 text-sm">
        <div><p className="font-bold text-white">MobileBazaar PK</p><p>Buy and sell new and used mobile phones across Pakistan. Free ads. PKR.</p></div>
        <div><p className="font-bold text-white">Marketplace</p><p><Link href="/browse">Browse</Link><br/><Link href="/sell">Sell Your Mobile</Link><br/><Link href="/how-it-works">How It Works</Link></p></div>
        <div><p className="font-bold text-white">Help</p><p><Link href="/faq">FAQ</Link><br/><Link href="/safety">Safety Guidelines</Link><br/><Link href="/contact">Contact Us</Link></p></div>
        <div><p className="font-bold text-white">Legal</p><p><Link href="/privacy">Privacy Policy</Link><br/><Link href="/terms">Terms</Link><br/><Link href="/refund">Refund Policy</Link><br/><Link href="/delivery">Delivery Policy</Link></p></div>
      </div>
      <p className="text-center text-xs pb-6">MobileBazaar PK - meet in a public place, check PTA status and IMEI before paying.</p>
    </footer>
  );
}

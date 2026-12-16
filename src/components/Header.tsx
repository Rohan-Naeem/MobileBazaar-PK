"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Header() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      setLoggedIn(Boolean(user));
      setEmail(user?.email || "");
      if (!user) { setRole(null); setName(""); setAvatar(""); return; }
      const { data: profile } = await supabase.from("profiles").select("role, full_name, avatar_url").eq("id", user.id).single();
      setRole(profile?.role || null);
      setName(profile?.full_name || "");
      setAvatar(profile?.avatar_url || user.user_metadata?.avatar_url || user.user_metadata?.picture || "");
    }
    load();
    const { data: listener } = supabase.auth.onAuthStateChange(() => load());
    return () => listener.subscription.unsubscribe();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    setLoggedIn(false); setRole(null); setEmail(""); setName(""); setAvatar("");
    router.push("/"); router.refresh();
  }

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
        <div className="ml-auto flex gap-2 flex-wrap">
          {role === "admin" && <Link href="/admin" className="px-3 py-2 bg-white text-brand-700 font-semibold rounded">Admin Panel</Link>}
          {loggedIn && (
            <Link href="/dashboard" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-white/10" title={email}>
              {avatar
                ? <img src={avatar} alt="" className="w-9 h-9 rounded-full object-cover border border-white/50" />
                : <span className="w-9 h-9 rounded-full bg-amber-500 text-slate-900 font-bold flex items-center justify-center">{(name || email || "U").trim().charAt(0).toUpperCase()}</span>}
              <span className="block max-w-[130px] sm:max-w-[220px] leading-tight text-left">
                <span className="block truncate text-sm font-semibold text-white">{name || "My Account"}</span>
                <span className="block truncate text-xs text-white/80">{email}</span>
              </span>
            </Link>
          )}
          {loggedIn
            ? <button onClick={logout} className="px-3 py-2 border border-white/40 text-white rounded">Logout</button>
            : <Link href="/auth/login" className="px-3 py-2 border border-white/40 text-white rounded">Login</Link>}
          <Link href="/sell" className="px-3 py-2 bg-amber-500 text-slate-900 font-semibold rounded">Sell Your Mobile</Link>
        </div>
      </div>
    </header>
  );
}

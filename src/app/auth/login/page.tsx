"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return; // one tap only
    setBusy(true); setMsg("Logging in...");
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        if (error.message.includes("Email not confirmed")) { setMsg("Please click the confirmation link in your email first, then login again."); }
        else if (error.message.includes("only request this after") || error.message.includes("rate limit")) { setMsg("Too many tries. Please wait a minute and try once."); }
        else { setMsg(error.message); }
        return;
      }
      const user = data.user;
      let role: string | null = null;
      if (user) {
        const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
        role = profile?.role || null;
        if (!profile) {
          await supabase.from("profiles").insert({
            id: user.id,
            full_name: user.user_metadata?.full_name || user.email?.split("@")[0] || "User",
            email: user.email,
            mobile_number: user.user_metadata?.mobile_number || null,
            role: "buyer",
          });
          role = "buyer";
        }
        await supabase.from("login_events").insert({ user_id: user.id, email: user.email });
      }
      setMsg("Logged in. Opening homepage...");
      void role;
      router.push("/");
      router.refresh();
    } finally { setBusy(false); }
  }
  return (<div className="max-w-md mx-auto bg-white p-6 rounded shadow"><h1 className="text-xl font-bold">Login</h1><form onSubmit={submit} className="space-y-3 mt-4"><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full border rounded px-3 py-2" /><input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full border rounded px-3 py-2" /><button disabled={busy} className="w-full bg-brand-600 text-white py-2 rounded disabled:opacity-50">{busy ? "Please wait..." : "Login"}</button></form>{msg && <p className="mt-3 text-sm">{msg}</p>}<p className="mt-3 text-sm">No account? <Link href="/auth/register">Register free</Link></p></div>);
}

"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
export default function LoginPage() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) { e.preventDefault(); if (!supabase) { setMsg("Supabase is not connected yet. See README."); return; } const { error } = await supabase.auth.signInWithPassword({ email, password }); setMsg(error ? error.message : "Logged in."); }
  return (<div className="max-w-md mx-auto bg-white p-6 rounded shadow"><h1 className="text-xl font-bold">Login</h1><form onSubmit={submit} className="space-y-3 mt-4"><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full border rounded px-3 py-2" /><input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full border rounded px-3 py-2" /><button className="w-full bg-brand-600 text-white py-2 rounded">Login</button></form>{msg && <p className="mt-3 text-sm">{msg}</p>}<p className="mt-3 text-sm">No account? <Link href="/auth/register">Register free</Link></p></div>);
}

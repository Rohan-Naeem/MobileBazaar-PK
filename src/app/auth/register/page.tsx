"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

function friendlyError(message: string) {
  if (message.includes("only request this after") || message.includes("rate limit") || message.includes("For security purposes")) {
    return "We already sent you a confirmation email. Please check your inbox (and spam) and wait a minute before trying again — do not tap Register twice.";
  }
  if (message.includes("already registered") || message.includes("already exists")) {
    return "This email already has an account. Please login instead, or check your inbox for the confirmation email we sent.";
  }
  return message;
}

export default function RegisterPage() {
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [mobile, setMobile] = useState(""); const [password, setPassword] = useState(""); const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return; // one tap only — double taps trigger Supabase's 60-second email limit
    setBusy(true); setMsg("Creating your account...");
    try {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name, mobile_number: mobile } } });
      if (error) { setMsg(friendlyError(error.message)); return; }
      if (data.user) { await supabase.from("profiles").upsert({ id: data.user.id, full_name: name, email, mobile_number: mobile, role: "buyer" }); }
      setMsg("Account created. We sent a confirmation email to " + email + " — please click the link in it, then login. Check spam if you do not see it.");
    } finally { setBusy(false); }
  }
  return (<div className="max-w-md mx-auto bg-white p-6 rounded shadow"><h1 className="text-xl font-bold">Create a free account</h1><p className="text-sm mt-1">Needed to post an ad or contact a seller. Browsing needs no account.</p><form onSubmit={submit} className="space-y-3 mt-4"><input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full border rounded px-3 py-2" /><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full border rounded px-3 py-2" /><input required value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="Mobile number" className="w-full border rounded px-3 py-2" /><input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full border rounded px-3 py-2" /><button disabled={busy} className="w-full bg-brand-600 text-white py-2 rounded disabled:opacity-50">{busy ? "Please wait..." : "Register"}</button></form>{msg && <p className="mt-3 text-sm">{msg}</p>}<p className="mt-3 text-sm">Already have an account? <Link href="/auth/login">Login</Link></p></div>);
}

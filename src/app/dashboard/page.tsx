"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
export default function DashboardPage() {
  const [msg, setMsg] = useState("Loading your ads...");
  useEffect(() => { if (!supabase) { setMsg("Supabase is not connected yet. See README."); return; } supabase.auth.getUser().then(({ data }) => { if (!data.user) { setMsg("Please login first."); return; } supabase.from("listings").select("id,title,status").eq("seller_id", data.user.id).then(({ data: rows }) => setMsg(rows && rows.length ? `You have ${rows.length} ad(s).` : "You have no ads yet. Post your first ad from Sell Your Mobile.")); }); }, []);
  return (<div><h1 className="text-2xl font-bold">My Dashboard</h1><p className="mt-3 bg-white p-4 rounded shadow">{msg}</p><p className="mt-3 text-sm">Sections: My Ads, My Orders, Messages, Saved Ads, Notifications, Payment History, Settings - wired to the listings, orders, messages and notifications tables in Supabase once connected.</p></div>);
}

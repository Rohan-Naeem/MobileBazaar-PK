"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  mobile_number: string | null;
  role: string | null;
  created_at: string | null;
};

export default function AdminPage() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [msg, setMsg] = useState("Checking admin access...");

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { setMsg("Please login first."); return; }
      const { data: profile } = await supabase.from("profiles").select("role").eq("id", data.user.id).single();
      if (profile?.role !== "admin") { setMsg("Admin only. Your account role is not admin."); return; }
      const { data: profiles, error } = await supabase
        .from("profiles")
        .select("id, full_name, email, mobile_number, role, created_at")
        .order("created_at", { ascending: false });
      if (error) { setMsg("Could not load accounts: " + error.message); return; }
      setUsers((profiles as Profile[]) || []);
      setMsg("Admin access confirmed.");
    });
  }, []);

  const today = new Date().toDateString();
  const todayCount = users.filter((u) => u.created_at && new Date(u.created_at).toDateString() === today).length;

  return (
    <div>
      <h1 className="text-2xl font-bold">Admin Panel</h1>
      <p className="mt-2 bg-white p-4 rounded shadow">{msg}</p>

      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <div className="bg-white p-6 rounded shadow text-center">
          <p className="text-sm text-slate-600">Total accounts created</p>
          <p className="text-4xl font-bold text-brand-700 mt-2">{users.length}</p>
        </div>
        <div className="bg-white p-6 rounded shadow text-center">
          <p className="text-sm text-slate-600">New accounts today</p>
          <p className="text-4xl font-bold text-brand-700 mt-2">{todayCount}</p>
        </div>
      </div>

      <h2 className="text-lg font-bold mt-8">Enrolled users</h2>
      {users.length === 0 ? (
        <p className="text-sm mt-2">No accounts yet.</p>
      ) : (
        <div className="mt-3 space-y-2">
          {users.map((u) => (
            <div key={u.id} className="bg-white p-4 rounded shadow flex flex-wrap gap-2 items-center justify-between">
              <div>
                <p className="font-semibold">{u.full_name || "No name"}</p>
                <p className="text-sm text-slate-600">{u.email || "No email"}{u.mobile_number ? ` | ${u.mobile_number}` : ""}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{u.role || "buyer"}</p>
                <p className="text-xs text-slate-500">{u.created_at ? new Date(u.created_at).toLocaleString("en-PK") : ""}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

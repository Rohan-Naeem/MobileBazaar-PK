import type { Metadata } from "next";
export const metadata: Metadata = { title: "Cancellation Information - MobileBazaar PK", description: "Cancellation information for deals agreed directly between buyers and sellers on MobileBazaar PK.", alternates: { canonical: "/cancellation" } };
export default function Page() { return (<div><h1 className="text-2xl font-bold">Cancellation Policy</h1><p className="mt-3">Buyers can cancel before the seller confirms an order. After confirmation, contact the seller and admin. Sellers can reject an order before dispatch.</p></div>); }

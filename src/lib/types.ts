export type PtaStatus = "PTA Approved" | "Non-PTA" | "CPID" | "Unknown";
export type Condition = "Brand New" | "Like New" | "Excellent" | "Good" | "Fair" | "Needs Repair";
export type ListingStatus = "draft" | "pending" | "published" | "rejected" | "expired" | "sold" | "suspended";
export type UserRole = "buyer" | "seller" | "dealer" | "admin";

export interface Listing {
  id: string;
  title: string;
  brand: string;
  model: string;
  price_pkr: number;
  condition: Condition;
  pta_status: PtaStatus;
  ram_gb: number | null;
  storage_gb: number | null;
  city: string;
  area: string | null;
  status: ListingStatus;
  created_at: string;
  seller_name?: string;
  mobile_number?: string | null;
  battery_health?: number | null;
  phone_age_months?: number | null;
  charger_included?: boolean;
  warranty_card_number?: string | null;
  warranty_expiry?: string | null;
  imei_last4?: string | null;
  payment_jazzcash?: string | null;
  payment_easypaisa?: string | null;
  payment_other?: string | null;
  featured?: boolean;
}

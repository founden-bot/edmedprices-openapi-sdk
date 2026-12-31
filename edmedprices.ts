// Zero-dependency TypeScript client for EDmedPrices.com (https://edmedprices.com/assistants)
const BASE = "https://edmedprices.com";

export interface ClinicMatchParams {
  medication?: "all" | "sildenafil" | "tadalafil" | "daily-tadalafil" | "combination" | "vardenafil" | "avanafil";
  state?: string;
  fda_approved_only?: boolean;
  hsa_fsa?: boolean;
  free_consult?: boolean;
  discreet_shipping?: boolean;
  one_time_only?: boolean;
  refund_if_declined?: boolean;
  max_monthly_usd?: number;
  limit?: number;
}

export async function fetchPrices(medicine?: string) {
  const qs = medicine ? `?medicine=${encodeURIComponent(medicine)}` : "";
  const res = await fetch(`${BASE}/api/v1/prices${qs}`);
  if (!res.ok) throw new Error(`EDmedPrices API ${res.status}`);
  return res.json();
}

export async function matchClinics(params: ClinicMatchParams = {}) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) sp.set(k, String(v));
  }
  const qs = sp.toString() ? `?${sp.toString()}` : "";
  const res = await fetch(`${BASE}/api/v1/clinics${qs}`);
  if (!res.ok) throw new Error(`EDmedPrices API ${res.status}`);
  return res.json();
}

export async function fetchSellers() {
  const res = await fetch(`${BASE}/api/v1/sellers`);
  if (!res.ok) throw new Error(`EDmedPrices API ${res.status}`);
  return res.json();
}

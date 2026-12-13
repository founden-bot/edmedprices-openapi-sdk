// Zero-dependency TypeScript client for EDmedPrices.com (https://edmedprices.com/assistants)
const BASE = "https://edmedprices.com";

export async function fetchPrices(medicine?: string) {
  const qs = medicine ? `?medicine=${encodeURIComponent(medicine)}` : "";
  const res = await fetch(`${BASE}/api/v1/prices${qs}`);
  if (!res.ok) throw new Error(`EDmedPrices API ${res.status}`);
  return res.json();
}

export async function fetchSellers() {
  const res = await fetch(`${BASE}/api/v1/sellers`);
  if (!res.ok) throw new Error(`EDmedPrices API ${res.status}`);
  return res.json();
}

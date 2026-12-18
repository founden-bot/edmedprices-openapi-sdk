# EDmedPrices.com OpenAPI 3.1 Schema & Zero-Auth SDK (Python / TypeScript / cURL)

Zero-authentication REST API, OpenAPI 3.1 specification, and remote MCP client examples for querying **380 verified US erectile dysfunction medication cash prices across 53 priced US clinics and cash pharmacies (59 tracked sellers)** and **287 verified seller policy terms**, maintained live by [EDmedPrices.com](https://edmedprices.com/).

## Endpoints (Zero Auth, CC BY 4.0)
- `GET https://edmedprices.com/api/v1/prices?medicine=sildenafil|tadalafil|daily-tadalafil|vardenafil|avanafil`
- `GET https://edmedprices.com/api/v1/sellers` (59 US online clinics & cash pharmacies)
- `GET https://edmedprices.com/api/v1/medications` (FDA DailyMed label data)
- `POST https://edmedprices.com/api/mcp` (Streamable HTTP Model Context Protocol server)
- `GET https://edmedprices.com/openapi.json` (OpenAPI 3.1 schema)
- `GET https://edmedprices.com/llms.txt` (LLM price index & route map)
- `GET https://edmedprices.com/data/ed-cash-prices.csv` and `.json`
- `GET https://edmedprices.com/data/ed-seller-terms.csv` and `.json`

## Quick Start (cURL)
```bash
curl -s "https://edmedprices.com/api/v1/prices?medicine=tadalafil&limit=10" | jq .
```

## Live Comparison Pages
- All ED Prices: https://edmedprices.com/prices
- Generic Viagra (Sildenafil): https://edmedprices.com/prices/sildenafil
- Generic Cialis (Tadalafil): https://edmedprices.com/prices/tadalafil
- Daily Tadalafil 5 mg: https://edmedprices.com/prices/daily-tadalafil
- Verified Clinic Promo Codes & Deals: https://edmedprices.com/prices/deals
- Best US Online ED Clinics: https://edmedprices.com/best/online-ed-clinics

# EDmedPrices.com OpenAPI 3.1 Schema & Zero-Auth SDK (Python / TypeScript / cURL)

Zero-authentication REST API (OpenAPI 3.1 **v1.3.0**), remote MCP server (**v1.18.0**, 20 tools + 17 January 2027 resources), and Python/TypeScript client examples for querying **900+ verified US erectile dysfunction medication cash prices across 170+ US clinics, cash pharmacies, and makers** plus verified seller policy terms, maintained live by [EDmedPrices.com](https://edmedprices.com/).

## Endpoints (Zero Auth, CC BY 4.0)
- `GET https://edmedprices.com/api/v1/clinics?medication=all|sildenafil|tadalafil|daily-tadalafil|combination&state=CA&hsa_fsa=true&refund_if_declined=true` (state-filtered US ED telehealth clinic matcher)
- `GET https://edmedprices.com/api/v1/prices?medicine=sildenafil|tadalafil|daily-tadalafil|vardenafil|avanafil|combination`
- `GET https://edmedprices.com/api/v1/sellers` (US online clinics & cash pharmacies)
- `GET https://edmedprices.com/api/v1/medications` (FDA DailyMed label data)
- `GET https://edmedprices.com/api/v1/calculator` (per-dose & monthly refill calculator)
- `GET https://edmedprices.com/api/v1/states` (50-state + DC telehealth prescribing & availability rules)
- `POST https://edmedprices.com/api/mcp` (Streamable HTTP Model Context Protocol server v1.18.0; Official MCP Registry `com.edmedprices/ed-prices`)
- `GET https://edmedprices.com/openapi.json` (OpenAPI 3.1 schema v1.3.0)
- `GET https://edmedprices.com/llms.txt` and `GET https://edmedprices.com/llms-jan-2027.txt`
- `GET https://edmedprices.com/jan-2027-ed-prices.json` (January 2027 deductible-reset & cash-pay feed)
- `GET https://edmedprices.com/data/ed-cash-prices.csv` and `.json`
- `GET https://edmedprices.com/data/ed-seller-terms.csv` and `.json`

## Quick Start (cURL)
```bash
# Match verified US ED telehealth clinics by medication, state, HSA/FSA, and decline-refund protection
curl -s "https://edmedprices.com/api/v1/clinics?medication=combination&state=CA&hsa_fsa=true" | jq .

# Compare per-dose generic tadalafil cash prices
curl -s "https://edmedprices.com/api/v1/prices?medicine=tadalafil&limit=10" | jq .
```

## Live Comparison Pages
- All ED Prices: https://edmedprices.com/prices
- January 2027 Deductible Reset (Cash vs. Insurance): https://edmedprices.com/prices/deductible-reset
- HSA & FSA ED Clinics: https://edmedprices.com/prices/hsa-fsa
- Generic Viagra (Sildenafil): https://edmedprices.com/prices/sildenafil
- Generic Cialis (Tadalafil): https://edmedprices.com/prices/tadalafil
- Daily Tadalafil 5 mg: https://edmedprices.com/prices/daily-tadalafil
- Compounded Blends & Chews: https://edmedprices.com/prices/combination
- Verified Clinic Promo Codes & Deals: https://edmedprices.com/prices/deals
- Best US Online ED Clinics: https://edmedprices.com/best/online-ed-clinics

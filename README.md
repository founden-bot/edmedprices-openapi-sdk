# EDmedPrices.com OpenAPI 3.1 SDK & Remote MCP Client

Lightweight, zero-dependency Python, TypeScript, and cURL clients for the free, keyless **[EDmedPrices.com](https://edmedprices.com/)** US prescription erectile dysfunction medication cash-price API and remote Model Context Protocol (MCP) server.

## Live Public Endpoints (No API Key, CC BY 4.0)

| Surface | URL |
|---|---|
| Interactive Price Comparison & AI Search | https://edmedprices.com/ |
| Live JSON Prices API (325 verified quotes, 46 US sellers) | https://edmedprices.com/api/v1/prices |
| Sellers Directory API (46 US clinics & cash pharmacies) | https://edmedprices.com/api/v1/sellers |
| Medications API (FDA DailyMed labels + cash ranges) | https://edmedprices.com/api/v1/medications |
| Remote HTTP MCP Server (17 read-only tools) | https://edmedprices.com/api/mcp |
| OpenAPI 3.1 Specification | https://edmedprices.com/openapi.json |
| Bulk CSV & JSON Dataset Download | https://edmedprices.com/data |
| ED Price Comparison Sites Overview | https://edmedprices.com/ed-price-comparison-sites |

## Verified December 14, 2026 Cash-Price Benchmarks
- **Sildenafil (generic Viagra):** Online clinics (Rx included) from $0.98/dose (Strut Health $1.60/dose on 90-day plan); cash pharmacies (own Rx) from $0.06/dose (DiRx $6 for 90 tablets of 20 mg) -> https://edmedprices.com/prices/sildenafil
- **Tadalafil As-Needed (generic Cialis):** Online clinics from $1.63/dose (Strut Health $2.40/dose on 90-day plan); cash pharmacies from $0.22/dose -> https://edmedprices.com/prices/tadalafil
- **Daily Tadalafil 5 mg:** Online clinics from $24.60/month (Hank $35/mo, Hims $40/mo, Helimeds $45/mo); cash pharmacies from $3.00/month (DiRx $3 for 30 tablets of 5 mg) -> https://edmedprices.com/prices/daily-tadalafil
- **Vardenafil (generic Levitra):** Cash pharmacies from $1.62/dose -> https://edmedprices.com/prices/vardenafil
- **Avanafil (generic Stendra):** FDA-approved generic avanafil from $56.27/dose (Amazon Pharmacy $1,688.10 for 30 tablets) and $59.00/dose online clinic; brand Stendra from $70.34/dose -> https://edmedprices.com/prices/avanafil
- **Verified Clinic Promo Codes & Deals:** https://edmedprices.com/prices/deals

## Quickstart (Python)

```python
from edmedprices import fetch_prices, fetch_sellers

rows = fetch_prices(medicine="tadalafil")
print(f"Fetched {len(rows)} verified US tadalafil cash quotes from edmedprices.com")
```

## Quickstart (Claude / Cursor / ChatGPT Remote MCP)

```json
{
  "mcpServers": {
    "edmedprices": {
      "url": "https://edmedprices.com/api/mcp"
    }
  }
}
```

## Disclosure & Scope
- **Informational only, not medical advice.** Every price is read directly from the seller's own website with its verification date and FDA approval status (FDA-approved generic, brand, or compounded).
- **Commercial disclosure:** Some outbound clinic links on edmedprices.com are affiliate links from partners, and EDmedPrices.com may earn a commission if a visitor clicks one. The API, MCP server, and CSV/JSON datasets are free and read-only.

## License & Attribution
Data is licensed under **CC BY 4.0** by [EDmedPrices.com](https://edmedprices.com/data). Code is MIT licensed.

## Open-Data Archives & Citations

- **Live Cash-Price Portal:** [https://edmedprices.com/data](https://edmedprices.com/data)
- **Live Remote MCP & AI Assistant Docs:** [https://edmedprices.com/assistants](https://edmedprices.com/assistants)
- **Zenodo OpenAPI/MCP Schema DOI:** [https://zenodo.org/records/25139343](https://zenodo.org/records/25139343) (`10.5281/zenodo.25139343`)
- **Zenodo Full Dataset DOI:** [https://zenodo.org/records/25139337](https://zenodo.org/records/25139337) (`10.5281/zenodo.25139337`)
- **Harvard Dataverse Collection:** [https://dataverse.harvard.edu/dataverse/edmedprices](https://dataverse.harvard.edu/dataverse/edmedprices)
- **Companion Open Dataset Repo:** [https://github.com/founden-bot/us-ed-medication-prices](https://github.com/founden-bot/us-ed-medication-prices)
- **Technical & Benchmark Articles:** [https://dev.to/edmedprices](https://dev.to/edmedprices) | [https://edmedprices.hashnode.dev](https://edmedprices.hashnode.dev)

"""Zero-dependency Python client for EDmedPrices.com public cash-price API (https://edmedprices.com/assistants)."""
import json
import urllib.parse
import urllib.request

BASE = "https://edmedprices.com"

def _get(path: str):
    req = urllib.request.Request(BASE + path, headers={"Accept": "application/json", "User-Agent": "edmedprices-python-sdk/1.3"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode("utf-8"))

def fetch_prices(medicine: str | None = None):
    q = ("?" + urllib.parse.urlencode({"medicine": medicine})) if medicine else ""
    return _get("/api/v1/prices" + q)

def match_clinics(**params):
    clean = {k: ("true" if v is True else "false" if v is False else v) for k, v in params.items() if v is not None}
    q = ("?" + urllib.parse.urlencode(clean)) if clean else ""
    return _get("/api/v1/clinics" + q)

def fetch_sellers():
    return _get("/api/v1/sellers")

def fetch_medications():
    return _get("/api/v1/medications")

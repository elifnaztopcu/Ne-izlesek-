"""Check catalog poster URLs without downloading image files."""
import concurrent.futures
import csv
import json
import re
import urllib.request
from pathlib import Path

def check(url):
    try:
        request = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(request, timeout=12) as response:
            return response.status == 200 and response.headers.get("Content-Type", "").startswith("image/")
    except Exception:
        return False

def audit(row):
    url = row["Poster_Link"]
    high = re.sub(r"\._V1_[^/]*\.(jpe?g|png)$", r"._V1_QL85_UX600_.\1", url, flags=re.I)
    if check(high) or (high != url and check(url)):
        return None
    return {"title": row["Series_Title"], "year": row["Released_Year"], "poster": url}

with Path("imdb_top_1000_source.csv").open(encoding="utf-8-sig", newline="") as source:
    rows = list(csv.DictReader(source))
with concurrent.futures.ThreadPoolExecutor(max_workers=16) as pool:
    failures = [result for result in pool.map(audit, rows) if result]
Path("poster-audit.json").write_text(json.dumps(failures, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"{len(rows)} checked, {len(failures)} unavailable")

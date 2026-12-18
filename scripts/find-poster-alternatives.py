"""Find film-specific Wikipedia poster links for unavailable catalog images."""
import concurrent.futures
import json
import urllib.parse
import urllib.request
from pathlib import Path

def find(row):
    title, year = row["title"], row["year"]
    for page in (title, f"{title} ({year} film)", f"{title} (film)"):
        try:
            url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(page.replace(" ", "_"), safe="")
            request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(request, timeout=10) as response:
                data = json.load(response)
            description = (data.get("description") or "").lower()
            image = (data.get("originalimage") or data.get("thumbnail") or {}).get("source", "").split("?")[0]
            if "film" not in description or year not in description or not image.startswith("https://upload.wikimedia.org/"):
                continue
            request = urllib.request.Request(image, method="HEAD", headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(request, timeout=10) as response:
                if response.status == 200 and response.headers.get("Content-Type", "").startswith("image/"):
                    return f"{title} ({year})", image
        except Exception:
            continue
    return f"{title} ({year})", None

rows = json.loads(Path("poster-audit.json").read_text(encoding="utf-8"))
output = Path("poster-overrides.js")
existing = {}
if output.exists():
    existing = json.loads(output.read_text(encoding="utf-8").split(" = ", 1)[1].strip().rstrip(";"))
pending = [row for row in rows if f"{row['title']} ({row['year']})" not in existing]
with concurrent.futures.ThreadPoolExecutor(max_workers=1) as pool:
    results = dict(pool.map(find, pending))
found = {**existing, **{key: value for key, value in results.items() if value}}
Path("poster-overrides.js").write_text("window.filmPosterOverrides = " + json.dumps(found, ensure_ascii=False) + ";\n", encoding="utf-8")
print(f"{len(found)} alternatives found; {len(results) - len(found)} still unavailable")
print("\n".join(key for key, value in results.items() if not value))

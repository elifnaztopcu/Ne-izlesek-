"""Run with Playwright installed. Uses the installed Edge browser."""
import functools
import json
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "docs" / "screenshots" / "verification"
OUTPUT.mkdir(parents=True, exist_ok=True)
EDGE = os.environ.get("EDGE_PATH", r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(QuietHandler, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
results = {}

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=EDGE, headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 900}, ignore_https_errors=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(base, wait_until="domcontentloaded")
    page.locator("#apply-prompt").click()
    assert page.locator("#prompt-status").get_attribute("data-state") == "error"
    page.locator("#film-prompt").fill("romantik film")
    page.locator("#apply-prompt").click()
    assert page.locator(".recommendation-card").count() > 0
    page.locator(".watch-toggle").first.click()
    page.locator("#archive-toggle").click()
    assert page.locator(".archive-row").count() == 1
    page.screenshot(path=str(OUTPUT / "arsiv.png"), full_page=True)
    page.locator(".archive-row button").first.click()
    assert page.locator(".archive-empty").count() == 1
    page.locator('a[href="index.html"]').first.click()
    page.locator("#feedback-toggle").click()
    assert page.locator("#feedback-dialog").is_visible()
    page.locator("#feedback-close").click()
    page.locator('[data-language="en"]').click()
    assert page.locator("html").get_attribute("lang") == "en"
    page.locator('[data-language="tr"]').click()
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(base, wait_until="domcontentloaded")
    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
    page.screenshot(path=str(OUTPUT / "mobil.png"), full_page=True)
    results["local"] = {"flow": "pass", "mobile_width": "pass", "page_errors": errors}

    page.set_viewport_size({"width": 1440, "height": 900})
    for name, url in {
        "movie-finder": "https://movie-finder-phi-two.vercel.app/",
        "reelnook": "https://reelnook-dusky.vercel.app/",
        "published": "https://neizlesekfilm.netlify.app/",
    }.items():
        try:
            response = page.goto(url, wait_until="domcontentloaded", timeout=20000)
            page.wait_for_timeout(3000)
            results[name] = {
                "status": response.status if response else None,
                "title": page.title(),
                "mobile_width": page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"),
                "visible_text": page.locator("body").inner_text()[:700],
            }
            if name != "published":
                page.screenshot(path=str(OUTPUT / f"{name}.png"), full_page=False, timeout=10000)
                pick = page.get_by_text("Random pick", exact=False).first
                if pick.count() and pick.is_visible():
                    pick.click(timeout=5000)
                    page.wait_for_timeout(1500)
                    results[name]["random_pick"] = page.url
                if name == "movie-finder":
                    search = page.get_by_placeholder("Buscar películas...").first
                    if search.count() and search.is_visible():
                        search.fill("Interstellar")
                        search.press("Enter")
                        page.wait_for_timeout(2000)
                        results[name]["search"] = {"url": page.url, "text": page.locator("body").inner_text()[:250]}
                        search.fill("")
                page.set_viewport_size({"width": 390, "height": 844})
                results[name]["phone_width"] = page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
                page.set_viewport_size({"width": 1440, "height": 900})
        except Exception as error:
            results[name] = {"error": str(error)[:300]}
    browser.close()
server.shutdown()
(OUTPUT / "sonuclar.json").write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(results, ensure_ascii=False, indent=2))

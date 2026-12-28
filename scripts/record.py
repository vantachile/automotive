"""Records short animated previews of the live site for the README."""
import io
import os
import sys
import time

from PIL import Image
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip("/")
OUT = "assets/preview"
CLIPS = [
    ("01-home", "/", 2400),
    ("02-inventory", "/inventory/", 1600),
    ("03-vehicle", "/inventory/2024-porsche-911-turbo-s/", 1500),
    ("04-services", "/services/", 1800),
    ("05-financing", "/financing/", 1800),
]
SCROLL = "y => window.scrollTo({top: y, behavior: 'instant'})"

os.makedirs(OUT, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1280, "height": 720})
    for name, path, distance in CLIPS:
        response = page.goto(BASE + path, wait_until="networkidle", timeout=60000)
        if response and response.status >= 400:
            sys.exit(f"{BASE + path} returned {response.status}")
        # Scroll once so photos are cached, then start again from a fresh load.
        for y in range(0, distance + 720, 360):
            page.evaluate(SCROLL, y)
            page.wait_for_timeout(350)
        page.evaluate(SCROLL, 0)
        page.reload(wait_until="load", timeout=60000)

        frames, times = [], []
        start = time.monotonic()
        while (now := time.monotonic() - start) < 8:
            k = min(max((now - 2) / 5, 0), 1)
            page.evaluate(SCROLL, distance * k * k * (3 - 2 * k))
            shot = Image.open(io.BytesIO(page.screenshot(type="jpeg", quality=85)))
            frames.append(shot.resize((960, 540), Image.LANCZOS))
            times.append(now)
            page.wait_for_timeout(40)

        durations = [max(20, int((b - a) * 1000)) for a, b in zip(times, times[1:])] + [1200]
        target = f"{OUT}/{name}.webp"
        frames[0].save(target, save_all=True, append_images=frames[1:],
                       duration=durations, loop=0, quality=65, method=4)
        print(name, len(frames), "frames", os.path.getsize(target) // 1024, "KB")
    browser.close()

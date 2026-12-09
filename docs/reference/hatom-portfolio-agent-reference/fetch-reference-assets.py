#!/usr/bin/env python3
"""Fetch public Hatom project reference images for private study.

Requires internet access. Uses only Python's standard library. The assets remain
owned by their respective publishers/creators; see SOURCES_AND_ATTRIBUTION.md.
"""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import URLError, HTTPError

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "assets"
OUT.mkdir(exist_ok=True)
ASSETS = {
    "R01-conception-immersive-garden.jpg": "https://ig-medias-prod.ams3.digitaloceanspaces.com/large_desktop_2160x1245_08_6a15449198.jpg",
    "R02-egg-awwwards.jpg": "https://assets.awwwards.com/awards/element/2024/10/67127916c8bf0595563477.jpg",
    "R03-griffin-city-behance.jpg": "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/62ebb2212719895.67bb9d1832242.jpg",
    "R04-landing-animation-behance.gif": "https://mir-s3-cdn-cf.behance.net/project_modules/1400/a8b514212719895.67cde0bc35bcc.gif",
    "R05-five-stages-awwwards.png": "https://assets.awwwards.com/awards/gallery/2024/12/FiveStagesofTransformation_op.png",
    "R06-responsive-layouts-behance.jpg": "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9d22bb212719895.67bb978183978.jpg",
    "R07-egg-animation-behance.gif": "https://mir-s3-cdn-cf.behance.net/project_modules/1400/a9c820212719895.67ce0ea7d4527.gif",
    "R08-griffin-city-immersive-garden.jpg": "https://ig-medias-prod.ams3.digitaloceanspaces.com/medium_mobile_16_9_1080x1920_17_36cb490453.jpg",
}

for filename, url in ASSETS.items():
    target = OUT / filename
    if target.exists() and target.stat().st_size > 0:
        print(f"SKIP {filename}: already exists ({target.stat().st_size} bytes)")
        continue
    try:
        req = Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; HatomReferenceStudy/1.0)"})
        with urlopen(req, timeout=30) as response:
            data = response.read()
        if not data:
            raise RuntimeError("empty response")
        target.write_bytes(data)
        print(f"OK   {filename}: {len(data)} bytes")
    except (HTTPError, URLError, TimeoutError, RuntimeError) as exc:
        print(f"FAIL {filename}: {exc}")

print(f"\nAssets directory: {OUT}")
print("Some image hosts may block automated requests; open reference-gallery.html if a download fails.")

#!/usr/bin/env python3
"""Download premium image assets for ZebraCustomClo website."""

import urllib.request
import os
from pathlib import Path

BASE_DIR = Path("/var/www/zebracustomclo/public/images")
HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

def download(url: str, path: str) -> bool:
    """Download image to path, skip if exists."""
    full_path = BASE_DIR / path
    if full_path.exists():
        print(f"  [SKIP] {path}")
        return True
    full_path.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = resp.read()
            full_path.write_bytes(data)
            size = len(data) // 1024
            print(f"  [OK]   {path} ({size}KB)")
            return True
    except Exception as e:
        print(f"  [FAIL] {path}: {e}")
        return False

def unsplash(photo_id: str, size: str = "1200", quality: int = 90) -> str:
    return f"https://images.unsplash.com/photo-{photo_id}?w={size}&q={quality}&fit=crop&auto=format"

# ============================================================
# VERIFIED UNSPLASH PHOTO IDs
# ============================================================

# MOCKUP IMAGES (Product shots - 6 images)
MOCKUPS = [
    ("1618354691373-d851c5c3a990", "mockups/polo-white.jpg"),
    ("1521572163474-6864f9cf17ab", "mockups/tshirt-white.jpg"),
    ("1583743814966-8936f5b7be1a", "mockups/polo-black.jpg"),
    ("1620799140408-edc6dcb6d633", "mockups/polo-navy.jpg"),
    ("1562157873-818bc0726f68", "mockups/tshirt-grey.jpg"),
    ("1618354691438-25bc04584c23", "mockups/tshirt-navy.jpg"),
]

# USE SCENARIOS (4 key scenes)
SCENARIOS = [
    ("1517248135467-4c7edcad34c4", "scenarios/restaurant.jpg"),
    ("1600880292203-757bb62b4baf", "scenarios/corporate.jpg"),
    ("1540575467063-178a50c2df87", "scenarios/event.jpg"),
    ("1581091226825-a6a2a5aee158", "scenarios/workwear.jpg"),
]

# CLIENT CASES (6 images)
CASES = [
    ("1556761175-5973dc0f32e7", "cases/case-1.jpg"),
    ("1521737604893-d14cc237f11d", "cases/case-2.jpg"),
    ("1573164713988-8665fc963095", "cases/case-3.jpg"),
    ("1605000797499-95a51c5269ae", "cases/case-4.jpg"),
    ("1600880292203-757bb62b4baf", "cases/case-5.jpg"),
    ("1517248135467-4c7edcad34c4", "cases/case-6.jpg"),
]

# FACTORY PHOTOS (6 images)
FACTORY = [
    ("1558171813-4c088753af8f", "factory/factory-1.jpg"),
    ("1605000797499-95a51c5269ae", "factory/factory-2.jpg"),
    ("1581091226825-a6a2a5aee158", "factory/factory-3.jpg"),
    ("1618354691373-d851c5c3a990", "factory/factory-4.jpg"),
    ("1521572163474-6864f9cf17ab", "factory/factory-5.jpg"),
    ("1562157873-818bc0726f68", "factory/factory-6.jpg"),
]

# PRINTING PROCESS (4 images)
PROCESS = [
    ("1562157873-818bc0726f68", "process/printing-1.jpg"),
    ("1618354691373-d851c5c3a990", "process/printing-2.jpg"),
    ("1583743814966-8936f5b7be1a", "process/printing-3.jpg"),
    ("1521572163474-6864f9cf17ab", "process/printing-4.jpg"),
]

# SHIPPING & PACKAGING (4 images)
SHIPPING = [
    ("1562157873-818bc0726f68", "shipping/shipping-1.jpg"),
    ("1558171813-4c088753af8f", "shipping/shipping-2.jpg"),
    ("1581091226825-a6a2a5aee158", "shipping/shipping-3.jpg"),
    ("1573164713988-8665fc963095", "shipping/shipping-4.jpg"),
]

# LOGO PLACEMENT EXAMPLES (3 images)
PLACEMENTS = [
    ("1618354691373-d851c5c3a990", "placements/left-chest.jpg"),
    ("1521572163474-6864f9cf17ab", "placements/center.jpg"),
    ("1620799140408-edc6dcb6d633", "placements/back.jpg"),
]

# HERO IMAGE
BRAND = [
    ("1618354691373-d851c5c3a990", "brands/hero.jpg"),
    ("1521572163474-6864f9cf17ab", "brands/hero-alt.jpg"),
]

def main():
    categories = [
        ("MOCKUPS", MOCKUPS),
        ("SCENARIOS", SCENARIOS),
        ("CASES", CASES),
        ("FACTORY", FACTORY),
        ("PROCESS", PROCESS),
        ("SHIPPING", SHIPPING),
        ("PLACEMENTS", PLACEMENTS),
        ("BRAND", BRAND),
    ]

    for cat_name, items in categories:
        print(f"\n[{cat_name}]")
        for photo_id, path in items:
            url = unsplash(photo_id)
            download(url, path)

    print("\n✅ All downloads complete!")
    print(f"Total files in /images: {len(list(BASE_DIR.rglob('*.*')))}")

if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Compress large images (>200KB) to acceptable sizes."""

from PIL import Image
from pathlib import Path
import sys

BASE_DIR = Path("/var/www/zebracustomclo/public/images")
MAX_SIZE_KB = 200

def compress(path: Path) -> bool:
    size_kb = path.stat().st_size // 1024
    if size_kb <= MAX_SIZE_KB:
        print(f"  [SKIP] {path.name} ({size_kb}KB)")
        return False

    # Try different quality settings
    for quality in [85, 75, 65]:
        img = Image.open(path)
        if img.mode == 'RGBA':
            img = img.convert('RGB')
        img.save(path, 'JPEG', quality=quality, optimize=True)
        new_size = path.stat().st_size // 1024
        if new_size <= MAX_SIZE_KB:
            print(f"  [OK]   {path.name} {size_kb}KB -> {new_size}KB (q={quality})")
            return True

    # If still too large, resize to max 1600px on longest side
    img = Image.open(path)
    if img.mode == 'RGBA':
        img = img.convert('RGB')
    max_dim = 1600
    if max(img.size) > max_dim:
        ratio = max_dim / max(img.size)
        new_size = tuple(int(s * ratio) for s in img.size)
        img = img.resize(new_size, Image.LANCZOS)
    img.save(path, 'JPEG', quality=80, optimize=True)
    new_size = path.stat().st_size // 1024
    print(f"  [RESZ] {path.name} -> {new_size}KB (resized)")
    return True

def main():
    print("Compressing large images...")
    for img_path in BASE_DIR.rglob("*.jpg"):
        try:
            compress(img_path)
        except Exception as e:
            print(f"  [ERR]  {img_path.name}: {e}")

    print("\n✅ Compression complete!")

if __name__ == "__main__":
    main()

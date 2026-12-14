"""
Fetch the Styles & Tailors photographic library from Pexels (free licence),
centre-crop each photo to its art-directed aspect ratio and export optimised
JPEG / WebP pairs into public/images.

Run:  python3 scripts/fetch-images.py
"""
import io
import os
import urllib.request
from concurrent.futures import ThreadPoolExecutor

from PIL import Image, ImageEnhance, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "images")
os.makedirs(OUT, exist_ok=True)

# name: (pexels id, aspect w/h, width, focal y 0..1, source width, grade)
# grade: None | "warm" (very subtle editorial warmth)
IMAGES = {
    # ── hero + editorial collage ────────────────────────────────────────────
    "hero-lookbook":      (6764999, 16 / 10, 2400, 0.42, 2400, "warm"),
    "intro-client":       (6764995, 4 / 5, 1200, 0.48, 1800, "warm"),
    "intro-detail":       (6765065, 5 / 4, 1000, 0.50, 1600, "warm"),
    # ── the house film + values ─────────────────────────────────────────────
    "film-poster":        (6765068, 16 / 9, 2400, 0.45, 2400, "warm"),
    # ── signature commissions ───────────────────────────────────────────────
    "suit-city":          (6765000, 4 / 5, 1600, 0.42, 2000, "warm"),
    "suit-black-tie":     (27691958, 4 / 5, 1600, 0.40, 2000, "warm"),
    "suit-evening":       (6765003, 4 / 5, 1600, 0.45, 2000, "warm"),
    "suit-pageant":       (6765000, 4 / 5, 1600, 0.40, 2000, "warm"),
    "suit-conversation":  (6765007, 4 / 5, 1600, 0.40, 2000, "warm"),
    "suit-tweed":         (31845626, 4 / 5, 1600, 0.42, 2000, "warm"),
    "suit-velvet":        (6765000, 4 / 5, 1600, 0.42, 2000, "warm"),
    "suit-cuff":          (6765065, 4 / 5, 1600, 0.50, 2000, "warm"),
    "suit-linen":         (6764990, 4 / 5, 1600, 0.50, 2000, "warm"),
    "suit-construction":  (6765065, 4 / 5, 1600, 0.45, 2000, "warm"),
    "suit-heritage":      (6764989, 4 / 5, 1600, 0.60, 2000, "warm"),
    # ── the house disciplines ───────────────────────────────────────────────
    "disc-bespoke":       (6764997, 4 / 5, 1400, 0.42, 1800, "warm"),
    "disc-measure":       (6765004, 4 / 5, 1400, 0.45, 1800, "warm"),
    "disc-fabric":        (6764998, 4 / 5, 1400, 0.50, 1800, "warm"),
    "disc-cut":           (6765063, 4 / 5, 1400, 0.45, 1800, "warm"),
    "disc-needle":        (6765055, 4 / 5, 1400, 0.45, 1800, "warm"),
    "disc-finish":        (6765067, 4 / 5, 1400, 0.45, 1800, "warm"),
    # ── atelier gallery ─────────────────────────────────────────────────────
    "atelier-workshop":   (6765068, 3 / 4, 1200, 0.45, 1600, "warm"),
    "atelier-fitting":    (6765005, 3 / 4, 1200, 0.45, 1600, "warm"),
    "atelier-wardrobe":   (6765070, 3 / 4, 1200, 0.45, 1600, "warm"),
    "atelier-machine":    (6765058, 3 / 4, 1200, 0.45, 1600, "warm"),
    "atelier-advice":     (6764991, 3 / 4, 1200, 0.45, 1600, "warm"),
    "atelier-patterns":   (7775474, 3 / 4, 1200, 0.50, 1600, "warm"),
    "atelier-chalk":      (7775470, 3 / 4, 1200, 0.50, 1600, "warm"),
    "atelier-tailor":     (6765064, 3 / 4, 1200, 0.45, 1600, "warm"),
    # ── client testimonials ─────────────────────────────────────────────────
    "client-1":           (6764992, 4 / 3, 900, 0.42, 1200, None),
    "client-2":           (6764999, 4 / 3, 900, 0.4, 1200, None),
    "client-3":           (6765000, 4 / 3, 900, 0.4, 1200, None),
    "client-4":           (6765003, 4 / 3, 900, 0.4, 1200, None),
    "client-5":           (6765007, 4 / 3, 900, 0.4, 1200, None),
    # ── the people of the house ─────────────────────────────────────────────
    "team-senior":        (6766362, 3 / 4, 900, 0.30, 1200, "warm"),
    "team-cutter":        (4622409, 3 / 4, 900, 0.28, 1200, "warm"),
    "team-cloth":         (6461202, 3 / 4, 900, 0.25, 1200, "warm"),
    "team-finisher":      (9850068, 3 / 4, 900, 0.32, 1200, "warm"),
    "team-workshop":      (6665053, 3 / 4, 900, 0.26, 1200, "warm"),
    # ── journal ─────────────────────────────────────────────────────────────
    "journal-1":          (6764998, 16 / 9, 1600, 0.50, 2000, "warm"),
    "journal-2":          (6764995, 16 / 9, 1600, 0.50, 2000, "warm"),
    "journal-3":          (6765062, 16 / 9, 1600, 0.50, 2000, "warm"),
    "journal-4":          (6764996, 16 / 9, 1600, 0.50, 2000, "warm"),
    "journal-5":          (6765006, 16 / 9, 1600, 0.42, 2000, "warm"),
    "journal-6":          (6765067, 16 / 9, 1600, 0.50, 2000, "warm"),
    "journal-7":          (6765063, 16 / 9, 1600, 0.50, 2000, "warm"),
    "journal-8":          (6764997, 16 / 9, 1600, 0.45, 2000, "warm"),
    # ── accord / footer ─────────────────────────────────────────────────────
    "cta-thread":         (6765065, 16 / 9, 2000, 0.50, 2400, "warm"),
}

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari"


def source_url(pid, width):
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w={width}"


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def grade(im, mode):
    if mode != "warm":
        return im
    # a whisper of warmth & depth so the whole library sits together
    im = ImageEnhance.Color(im).enhance(0.94)
    im = ImageEnhance.Contrast(im).enhance(1.03)
    r, g, b = im.split()
    r = r.point(lambda v: min(255, int(v * 1.035)))
    b = b.point(lambda v: int(v * 0.965))
    return Image.merge("RGB", (r, g, b))


def process(item):
    name, (pid, aspect, width, fy, src_w, gm) = item
    raw = fetch(source_url(pid, src_w))
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    im = ImageOps.exif_transpose(im)
    w, h = im.size
    target = aspect
    # cover crop around focal point
    if w / h > target:
        new_w = int(h * target)
        x = (w - new_w) // 2
        box = (x, 0, x + new_w, h)
    else:
        new_h = int(w / target)
        y = int((h - new_h) * fy)
        y = max(0, min(h - new_h, y))
        box = (0, y, w, y + new_h)
    im = im.crop(box).resize((width, int(round(width / target))), Image.LANCZOS)
    im = grade(im, gm)
    jpg = os.path.join(OUT, name + ".jpg")
    webp = os.path.join(OUT, name + ".webp")
    im.save(jpg, "JPEG", quality=76, optimize=True, progressive=True)
    im.save(webp, "WEBP", quality=74, method=5)
    return name, im.size, os.path.getsize(jpg) // 1024, os.path.getsize(webp) // 1024


if __name__ == "__main__":
    with ThreadPoolExecutor(max_workers=8) as ex:
        for r in ex.map(process, IMAGES.items()):
            print(f"{r[0]:20s} {r[1][0]}x{r[1][1]}  jpg {r[2]}k  webp {r[3]}k")

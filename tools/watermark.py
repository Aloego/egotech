#!/usr/bin/env python3
"""Stamp the website name faintly across product pictures.

Two ways to use it (from the project folder):

1. A whole folder, writing stamped copies somewhere else:
       python3 tools/watermark.py  CLEAN_FOLDER  OUTPUT_FOLDER
   Your clean pictures are never changed.

2. Specific pictures, stamped in place (this is what the GitHub automation uses):
       python3 tools/watermark.py --files  picture1.jpg  picture2.png

Every stamped picture carries a hidden tag saying "already stamped", so a picture is never
stamped twice. Use --force to stamp a picture even if it has the tag.
To change the text later (e.g. a logo or a new name), edit WATERMARK_TEXT below.
"""
import math
import os
import sys

from PIL import Image, ImageDraw, ImageFont
from PIL.PngImagePlugin import PngInfo

WATERMARK_TEXT = "techpoint.name.ng"
# pictures that must never be stamped (logos, banners)
SKIP_NAMES = {"gotechlogo.png", "gotechlogo1.png", "gtechtrans.png", "logo.png", "hotdeal.png"}
EXTENSIONS = (".jpg", ".jpeg", ".png", ".webp")
TAG_NAME = "techpoint-watermark"   # the hidden "already stamped" tag
TAG_VALUE = "1"

TEXT_SIZE = 0.05      # text height as a share of the picture's shorter side
SPACING = 2.6         # gap between marks, as a multiple of the text width / height
ANGLE = 30            # tilt in degrees
WHITE_OPACITY = 95    # 0-255, how strong the white text is
SHADOW_OPACITY = 80   # 0-255, the dark edge that keeps it readable on white backgrounds

FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
    "/Library/Fonts/Arial Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
]


def load_font(size):
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default(size)


def make_mark_layer(width, height):
    """A see-through layer, the size of the picture, covered in tilted marks."""
    short = min(width, height)
    size = max(12, int(short * TEXT_SIZE))
    font = load_font(size)
    left, top, right, bottom = font.getbbox(WATERMARK_TEXT)
    text_w, text_h = right - left, bottom - top

    diag = int(math.hypot(width, height)) + 2 * size
    big = Image.new("RGBA", (diag, diag), (0, 0, 0, 0))
    draw = ImageDraw.Draw(big)
    step_x = int(text_w * SPACING)
    step_y = int(text_h * SPACING * 2.2)
    offset = 0
    shadow = max(1, size // 14)
    for row, y in enumerate(range(0, diag, step_y)):
        offset = (step_x // 2) if row % 2 else 0
        for x in range(-step_x, diag, step_x):
            pos = (x + offset - left, y - top)
            draw.text((pos[0] + shadow, pos[1] + shadow), WATERMARK_TEXT, font=font, fill=(0, 0, 0, SHADOW_OPACITY))
            draw.text(pos, WATERMARK_TEXT, font=font, fill=(255, 255, 255, WHITE_OPACITY))
    big = big.rotate(ANGLE, resample=Image.BICUBIC)
    cx, cy = diag // 2, diag // 2
    return big.crop((cx - width // 2, cy - height // 2, cx - width // 2 + width, cy - height // 2 + height))


def is_stamped(path):
    """Does this picture carry the hidden 'already stamped' tag?"""
    try:
        info = Image.open(path).info
    except Exception:
        return False
    if info.get(TAG_NAME) == TAG_VALUE:
        return True
    comment = info.get("comment")
    if isinstance(comment, bytes):
        comment = comment.decode("utf-8", "ignore")
    return comment == TAG_NAME + "=" + TAG_VALUE


def stamp(src, dst):
    original = Image.open(src)
    exif = original.info.get("exif")
    has_alpha = original.mode in ("RGBA", "LA") or "transparency" in original.info
    base = original.convert("RGBA")
    out = Image.alpha_composite(base, make_mark_layer(*base.size))
    ext = os.path.splitext(dst)[1].lower()
    if ext in (".jpg", ".jpeg"):
        out.convert("RGB").save(dst, quality=90, optimize=True, comment=(TAG_NAME + "=" + TAG_VALUE).encode(),
                                **({"exif": exif} if exif else {}))
    elif ext == ".webp":
        out.save(dst, quality=90)
    else:
        tag = PngInfo()
        tag.add_text(TAG_NAME, TAG_VALUE)
        (out if has_alpha else out.convert("RGB")).save(dst, optimize=True, pnginfo=tag)


def stamp_in_place(paths, force=False):
    done = skipped = 0
    for path in paths:
        name = os.path.basename(path)
        if not os.path.isfile(path) or not name.lower().endswith(EXTENSIONS):
            continue
        if name.lower() in SKIP_NAMES:
            print("skipped (logo/banner):", path)
            skipped += 1
            continue
        if not force and is_stamped(path):
            print("skipped (already stamped):", path)
            skipped += 1
            continue
        temp = path + ".tmp" + os.path.splitext(path)[1]
        stamp(path, temp)
        os.replace(temp, path)
        print("stamped:", path)
        done += 1
    print(f"\nDone. {done} stamped, {skipped} skipped.")


def main():
    args = sys.argv[1:]
    force = "--force" in args
    args = [a for a in args if a != "--force"]
    if args and args[0] == "--files":
        stamp_in_place(args[1:], force)
        return
    if len(args) != 2:
        print(__doc__)
        sys.exit(1)
    clean, output = args
    if os.path.abspath(clean) == os.path.abspath(output):
        print("The output folder must be different from the clean folder.")
        sys.exit(1)
    os.makedirs(output, exist_ok=True)
    done = skipped = 0
    for name in sorted(os.listdir(clean)):
        path = os.path.join(clean, name)
        if not os.path.isfile(path) or not name.lower().endswith(EXTENSIONS):
            continue
        if name.lower() in SKIP_NAMES:
            skipped += 1
            print("skipped (logo/banner):", name)
            continue
        stamp(path, os.path.join(output, name))
        done += 1
        print("stamped:", name)
    print(f"\nDone. {done} stamped, {skipped} skipped. Output: {output}")


if __name__ == "__main__":
    main()

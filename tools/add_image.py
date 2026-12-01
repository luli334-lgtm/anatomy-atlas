"""Convert an image to WebP for the site.  python3 tools/add_image.py path/to/slide.png name-in-site
Saves img/<name>.webp (max 1200px wide) and prints the size line for the DIM table (data/image-sizes.js).
In index.html refer to it as "<name>.jpg" (IMU() maps it to img/<name>.webp)."""
import sys, pathlib
from PIL import Image
src, name = sys.argv[1], sys.argv[2]
im = Image.open(src); im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
if im.width > 1200: im = im.resize((1200, round(im.height * 1200 / im.width)), Image.LANCZOS)
out = pathlib.Path(__file__).resolve().parent.parent / 'img' / f'{name}.webp'
im.save(out, 'WEBP', quality=82, method=6)
print(f'saved {out.name} ({out.stat().st_size//1024} KB)  DIM entry (add to data/image-sizes.js): "{name}.jpg": [{im.width}, {im.height}]')

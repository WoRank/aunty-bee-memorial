from PIL import Image, ImageDraw, ImageFont
import os

IMG_DIR = r"C:\Users\DragonflyG2\Pictures\Dede Bortrabi\images"

def make_icons():
    os.makedirs("public/icons", exist_ok=True)
    for size, out in [
        (192, "public/icons/icon-192.png"),
        (512, "public/icons/icon-512.png"),
        (512, "public/icons/maskable-512.png"),
    ]:
        img = Image.new("RGB", (size, size), "#1B2A4A")
        d = ImageDraw.Draw(img)
        try:
            font = ImageFont.truetype("C:/Windows/Fonts/georgia.ttf", int(size * 0.45))
        except Exception:
            font = ImageFont.load_default()
        text = "AB"
        bbox = d.textbbox((0, 0), text, font=font)
        w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
        d.text(((size - w) / 2, (size - h) / 2 - size * 0.05), text, fill="#C9A227", font=font)
        img.save(out, "PNG")
        print("wrote", out)

def make_portrait(src_name, dst, target_ratio=4/5):
    src = os.path.join(IMG_DIR, src_name)
    img = Image.open(src).convert("RGB")
    w, h = img.size
    if w / h > target_ratio:
        new_w = int(h * target_ratio)
        img = img.crop(((w - new_w) // 2, 0, (w + new_w) // 2, h))
    else:
        new_h = int(w / target_ratio)
        img = img.crop((0, (h - new_h) // 2, w, (h + new_h) // 2))
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    img.save(dst, "WEBP", quality=82)
    print(f"wrote {dst} {img.size}")

if __name__ == "__main__":
    make_icons()
    make_portrait("portrait_navy.jpg", "public/portraits/hero.webp")
    make_portrait("portrait_white.jpg", "public/portraits/portrait.webp")
    print("All done.")

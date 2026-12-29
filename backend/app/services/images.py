import io
from PIL import Image


def to_webp(data: bytes, max_w: int = 1600, quality: int = 80) -> bytes:
    img = Image.open(io.BytesIO(data)).convert("RGB")
    ratio = max_w / img.width
    if ratio < 1:
        img = img.resize((max_w, int(img.height * ratio)))
    buf = io.BytesIO()
    img.save(buf, format="WEBP", quality=quality, method=6)
    return buf.getvalue()


def make_thumb(data: bytes, size: int = 480) -> bytes:
    img = Image.open(io.BytesIO(data)).convert("RGB")
    img.thumbnail((size, size))
    buf = io.BytesIO()
    img.save(buf, format="WEBP", quality=75, method=6)
    return buf.getvalue()
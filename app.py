"""SynthGuard AI: checks whether a small image is a real photo or AI-made.

Run `python app.py`. The page opens at http://127.0.0.1:8000 and works offline.
"""

import base64
import io
import json
import math
import os
import threading
import time
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import torch
import torch.nn.functional as F
from PIL import Image, ImageOps
from torchvision.models import convnext_tiny
from torchvision.transforms.functional import normalize, pil_to_tensor

ROOT = Path(__file__).resolve().parent
SETTINGS = json.loads((ROOT / "models" / "synthguard_model.json").read_text(encoding="utf-8"))
ADDRESS = ("127.0.0.1", 8000)
PHOTO_SIZE = 32  # every CIFAKE image is 32 by 32, so larger ones are shrunk to match
MAX_BYTES = 10 * 1024 * 1024
MAX_PIXELS = 40_000_000

FILES = {
    "/": ("static/index.html", "text/html; charset=utf-8"),
    "/geist.woff2": ("static/geist.woff2", "font/woff2"),
    "/mark.svg": ("website/public/mark.svg", "image/svg+xml"),
}
for kind in ("fake", "real"):
    for number in (1, 2, 3):
        FILES[f"/samples/{kind}-{number}.jpg"] = (f"{kind} {number}.jpg", "image/jpeg")


def read_weights(path):
    """Read a .safetensors file: an 8-byte header length, a JSON header, then the raw numbers."""
    data = bytearray(path.read_bytes())
    start = 8 + int.from_bytes(data[:8], "little")
    header = json.loads(data[8:start])
    header.pop("__metadata__", None)
    types = {"F16": torch.float16, "F32": torch.float32}
    return {
        name: torch.frombuffer(
            data, dtype=types[item["dtype"]], count=math.prod(item["shape"]), offset=start + item["data_offsets"][0]
        ).reshape(item["shape"])
        for name, item in header.items()
    }


def load_model():
    model = convnext_tiny(weights=None)
    model.classifier[2] = torch.nn.Linear(model.classifier[2].in_features, len(SETTINGS["classes"]))
    model.load_state_dict(read_weights(ROOT / "models" / "model.safetensors"))
    return model.eval()


def open_image(data):
    """Return the uploaded image as upright RGB, or raise ValueError with a message for the visitor."""
    try:
        image = Image.open(io.BytesIO(data), formats=("JPEG", "PNG", "WEBP"))
        if image.width * image.height > MAX_PIXELS:
            raise Image.DecompressionBombError
        return ImageOps.exif_transpose(image).convert("RGB")
    except Image.DecompressionBombError:
        raise ValueError("That image has too many pixels. Try a smaller one.") from None
    except (OSError, SyntaxError, ValueError):
        raise ValueError("That file could not be read. Use a JPG, PNG or WEBP image.") from None


def check(model, image):
    """Score one image with the same steps as the training notebook."""
    started = time.perf_counter()
    small = ImageOps.fit(image, (PHOTO_SIZE, PHOTO_SIZE), Image.Resampling.BICUBIC)
    pixels = pil_to_tensor(small).unsqueeze(0).float() / 255
    side = SETTINGS["input_size"]
    pixels = F.interpolate(pixels, size=(side, side), mode="bilinear", align_corners=False)
    pixels = normalize(pixels, [0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
    with torch.inference_mode():
        scores = torch.softmax(model(pixels)[0] / SETTINGS["temperature"], dim=0).tolist()
    fake, real = (scores[SETTINGS["classes"].index(name)] for name in ("FAKE", "REAL"))

    if max(fake, real) < SETTINGS["confidence_limit"]:
        answer = "Not sure"
    else:
        answer = "Real photo" if real > fake else "AI-made"
    seen = io.BytesIO()
    small.save(seen, "PNG")
    return {
        "answer": answer,
        "real": real * 100,
        "fake": fake * 100,
        "width": image.width,
        "height": image.height,
        "seen": "data:image/png;base64," + base64.b64encode(seen.getvalue()).decode(),
        "ms": (time.perf_counter() - started) * 1000,
    }


class Handler(BaseHTTPRequestHandler):
    model = None
    lock = threading.Lock()  # one image at a time keeps memory use low

    def do_GET(self):
        path = self.path.split("?")[0]
        if path not in FILES:
            return self.send_error(404)
        name, content_type = FILES[path]
        body = (ROOT / name).read_bytes()
        if path == "/":
            body = body.replace(b"__SETTINGS__", json.dumps(SETTINGS).encode())
        self.reply(200, body, content_type)

    def do_POST(self):
        if self.path != "/check":
            return self.send_error(404)
        length = self.headers.get("Content-Length", "")
        if not length.isdecimal():
            return self.reply_json(411, {"error": "No image was sent."})
        if int(length) > MAX_BYTES:
            self.close_connection = True
            return self.reply_json(413, {"error": "That file is larger than 10 MB. Try a smaller one."})
        try:
            with self.lock:
                result = check(self.model, open_image(self.rfile.read(int(length))))
        except ValueError as error:
            return self.reply_json(400, {"error": str(error)})
        self.reply_json(200, result)

    def reply_json(self, status, content):
        self.reply(status, json.dumps(content).encode(), "application/json")

    def reply(self, status, body, content_type):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = os.name != "nt"  # on Windows this would let two copies share the port


def main():
    try:
        server = Server(ADDRESS, Handler)
    except OSError:
        raise SystemExit(f"Port {ADDRESS[1]} is in use. Close the other copy of SynthGuard AI and try again.")
    print("Loading the model...")
    Handler.model = load_model()
    url = "http://{}:{}".format(*ADDRESS)
    print(f"SynthGuard AI is running at {url}. Press Ctrl+C to stop.")
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("Stopped.")


if __name__ == "__main__":
    main()

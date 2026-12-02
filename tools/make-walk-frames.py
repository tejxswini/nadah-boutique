"""Turn a store walk-through video into scroll frames for the hero.

Usage (from the project folder):
    python tools/make-walk-frames.py "path/to/walkthrough.mp4" [frames] [width]

Writes public/images/walk/f000.jpg ... and frames.json.
Defaults: 160 frames, 1600 px wide, JPG quality 72.
"""
import json, os, shutil, sys
import cv2

src = sys.argv[1]
count = int(sys.argv[2]) if len(sys.argv) > 2 else 160
width = int(sys.argv[3]) if len(sys.argv) > 3 else 1600
out = os.path.join(os.path.dirname(__file__), "..", "public", "images", "walk")
if os.path.isdir(out):
    shutil.rmtree(out)
os.makedirs(out)

cap = cv2.VideoCapture(src)
total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
if total <= 0:
    sys.exit("Could not read the video: " + src)
count = min(count, total)
h = None
for i in range(count):
    cap.set(cv2.CAP_PROP_POS_FRAMES, round(i * (total - 1) / max(count - 1, 1)))
    ok, frame = cap.read()
    if not ok:
        sys.exit("Stopped at frame %d" % i)
    fh, fw = frame.shape[:2]
    h = round(fh * width / fw)
    frame = cv2.resize(frame, (width, h), interpolation=cv2.INTER_AREA)
    cv2.imwrite(os.path.join(out, "f%03d.jpg" % i), frame, [cv2.IMWRITE_JPEG_QUALITY, 72])
with open(os.path.join(out, "frames.json"), "w") as f:
    json.dump({"count": count, "width": width, "height": h, "pattern": "f%03d.jpg"}, f)
size = sum(os.path.getsize(os.path.join(out, n)) for n in os.listdir(out)) / 1e6
print("Wrote %d frames (%.1f MB) to %s" % (count, size, os.path.abspath(out)))

from PIL import Image
import numpy as np

src = "/Users/mac/Desktop/理光/规则/理光品牌中文组合标识-RGB.png"
out = "/Users/mac/Desktop/理光/public/brand/ricoh-logo-cn-header.png"

img = Image.open(src).convert("RGBA")
arr = np.array(img)
rgb = arr[:, :, :3]
a = arr[:, :, 3]
mask = (a > 0) & ~((rgb > 245).all(axis=2))

step = 2
mask = mask[::step, ::step]
h, w = mask.shape
visited = np.zeros_like(mask, dtype=bool)
components = []

for y in range(h):
    row = mask[y]
    for x in range(w):
        if not row[x] or visited[y, x]:
            continue
        stack = [(y, x)]
        visited[y, x] = True
        minx = maxx = x
        miny = maxy = y
        count = 0
        while stack:
            cy, cx = stack.pop()
            count += 1
            if cx < minx:
                minx = cx
            if cx > maxx:
                maxx = cx
            if cy < miny:
                miny = cy
            if cy > maxy:
                maxy = cy
            for ny in (cy - 1, cy, cy + 1):
                if ny < 0 or ny >= h:
                    continue
                for nx in (cx - 1, cx, cx + 1):
                    if nx < 0 or nx >= w:
                        continue
                    if not visited[ny, nx] and mask[ny, nx]:
                        visited[ny, nx] = True
                        stack.append((ny, nx))
        if count > 40:
            components.append((minx, miny, maxx, maxy))

scaled = []
for x1, y1, x2, y2 in components:
    ox1, oy1, ox2, oy2 = x1 * step, y1 * step, x2 * step, y2 * step
    cx = (ox1 + ox2) / 2
    cy = (oy1 + oy2) / 2
    scaled.append((ox1, oy1, ox2, oy2, cx, cy))

clusters = []
for comp in scaled:
    x1, y1, x2, y2, cx, cy = comp
    placed = False
    for cluster in clusters:
        if abs(cluster["cx"] - cx) < 120 and abs(cluster["cy"] - cy) < 120:
            cluster["minx"] = min(cluster["minx"], x1)
            cluster["miny"] = min(cluster["miny"], y1)
            cluster["maxx"] = max(cluster["maxx"], x2)
            cluster["maxy"] = max(cluster["maxy"], y2)
            cluster["cx"] = (cluster["minx"] + cluster["maxx"]) / 2
            cluster["cy"] = (cluster["miny"] + cluster["maxy"]) / 2
            placed = True
            break
    if not placed:
        clusters.append(
            {"minx": x1, "miny": y1, "maxx": x2, "maxy": y2, "cx": cx, "cy": cy}
        )

img_w, img_h = img.size
choices = []
for c in clusters:
    area = (c["maxx"] - c["minx"]) * (c["maxy"] - c["miny"])
    ratio = (c["maxx"] - c["minx"]) / max(1, (c["maxy"] - c["miny"]))
    if c["miny"] < img_h * 0.6 and area < img_w * img_h * 0.25 and 1.8 <= ratio <= 6:
        choices.append((area, c))

if not choices:
    choices = [( (c["maxx"] - c["minx"]) * (c["maxy"] - c["miny"]), c) for c in clusters]

choices.sort(key=lambda x: x[0], reverse=True)
best = choices[0][1]

pad = 20
minx = max(0, int(best["minx"]) - pad)
miny = max(0, int(best["miny"]) - pad)
maxx = min(img_w, int(best["maxx"]) + pad)
maxy = min(img_h, int(best["maxy"]) + pad)

logo = img.crop((minx, miny, maxx, maxy))
logo.save(out)
print(out, logo.size)

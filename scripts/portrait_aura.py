# Bake a soft halo from the portrait's own alpha, so the light follows the figure.
from PIL import Image, ImageFilter, ImageChops
im = Image.open("public/images/riwa-portrait.png").convert("RGBA")
W = 300; H = round(W * im.height / im.width)
a = im.resize((W, H), Image.LANCZOS).getchannel("A")
px = round(W * 0.25); pt = round(H * 0.20); pb = 90
c = Image.new("L", (W + 2 * px, H + pt + pb), 0)
c.paste(a, (px, pt))
last = a.crop((0, H - 4, W, H - 3))
c.paste(last.resize((W, pb + 3)), (px, pt + H - 3))   # continue the body downwards
near = c.filter(ImageFilter.GaussianBlur(9)).point(lambda v: round(v * 0.55))
far = c.filter(ImageFilter.GaussianBlur(24)).point(lambda v: round(v * 0.85))
out = ImageChops.screen(near, far).crop((0, 0, W + 2 * px, pt + H))
w, h = out.size
data = out.load()
for y in range(h):
    t = min(1.0, (h - 1 - y) / (h * 0.22))
    k = t * t * (3 - 2 * t)
    for x in range(w):
        data[x, y] = round(data[x, y] * k)
res = Image.new("RGBA", out.size, (255, 255, 255, 0)); res.putalpha(out)
res.save("public/images/riwa-aura.png", optimize=True)

import random, sys
from PIL import Image, ImageDraw

W, H, S = 240, 126, 5
img = Image.new("RGB", (W, H), "#120d26")
d = ImageDraw.Draw(img)
def R(x0, y0, x1, y1, c):  # inclusive pixel rect
    d.rectangle([x0, y0, x1, y1], fill=c)

for r, c in [(60, "#1d1438"), (46, "#261a47"), (34, "#2f1f55"), (22, "#3a2566")]:
    d.ellipse([58 - r, 86 - r, 58 + r, 86 + r], fill=c)

F = {
 "M": ["10001","11011","10101","10101","10001","10001","10001"],
 "E": ["11111","10000","10000","11110","10000","10000","11111"],
 "G": ["01110","10001","10000","10111","10001","10001","01111"],
 "A": ["01110","10001","10001","11111","10001","10001","10001"],
 "S": ["01111","10000","10000","01110","00001","00001","11110"],
 "W": ["10001","10001","10001","10101","10101","11011","10001"],
 "R": ["11110","10001","10001","11110","10100","10010","10001"],
 "I": ["11111","00100","00100","00100","00100","00100","11111"],
 "T": ["11111","00100","00100","00100","00100","00100","00100"],
 "!": ["00100","00100","00100","00100","00100","00000","00100"],
 "L": ["10000","10000","10000","10000","10000","10000","11111"],
 "V": ["10001","10001","10001","10001","10001","01010","00100"],
 " ": ["00000"] * 7,
}
def text(s, x, y, sc, c, shadow=None):
    for ch in s:
        g = F[ch]
        for gy, row in enumerate(g):
            for gx, b in enumerate(row):
                if b == "1" and shadow:
                    R(x + gx * sc + sc // 2 + 1, y + gy * sc + sc // 2 + 1,
                      x + gx * sc + sc + sc // 2, y + gy * sc + sc + sc // 2, shadow)
        for gy, row in enumerate(g):
            for gx, b in enumerate(row):
                if b == "1":
                    R(x + gx * sc, y + gy * sc, x + gx * sc + sc - 1, y + gy * sc + sc - 1, c)
        x += 6 * sc
    return x

rng = random.Random(7)
pal = ["#29e6ff", "#ff4fb8", "#9dff3a", "#ffb13b", "#b98cff", "#ff5a4f"]
code = ["#6fe3a3", "#e9e3ff", "#ffd166", "#7cc7ff", "#ff9bd2"]
x0, y0, cw, ch, gap = 104, 4, 18, 13, 1
for row in range(7):
    for col in range(7):
        x = x0 + col * (cw + gap); y = y0 + row * (ch + gap)
        c = rng.choice(pal)
        R(x, y, x + cw - 1, y + ch - 1, c)
        R(x + 1, y + 3, x + cw - 2, y + ch - 2, "#0b0a18")
        R(x + 1, y + 1, x + 2, y + 1, "#0b0a18")
        if rng.random() < 0.3:
            R(x + 6, y + 6, x + 7, y + 7, c); R(x + 11, y + 6, x + 12, y + 7, c)
            R(x + 7, y + 9, x + 11, y + 9, c)
        else:
            for li in range(3):
                ln = rng.randint(4, 13); ind = rng.choice([0, 0, 2, 4])
                R(x + 3 + ind, y + 5 + li * 2, min(x + 2 + ind + ln, x + cw - 3), y + 5 + li * 2, rng.choice(code))

R(204, 3, 236, 15, "#ff2d55")
R(207, 8, 209, 10, "#ffffff")
text("LIVE", 212, 6, 1, "#ffffff")

SK, SKD = "#f3c7a1", "#d9a27c"
HAIR, HAIRD = "#ffd84a", "#e0a915"
HOOD, HOODD = "#2ee07a", "#1aa857"
BLK = "#101018"
R(34, 94, 84, 125, HOOD); R(34, 94, 37, 125, HOODD); R(81, 94, 84, 125, HOODD)
R(54, 94, 64, 99, HOODD)
R(56, 100, 57, 110, "#e9fff2"); R(61, 100, 62, 108, "#e9fff2")
R(52, 88, 64, 94, SKD)
R(45, 62, 71, 89, SK); R(45, 84, 71, 89, SKD)
R(43, 56, 73, 65, HAIR)
for sx, top in [(43, 50), (49, 47), (55, 45), (61, 47), (67, 50)]:
    R(sx, top, sx + 4, 56, HAIR)
R(43, 63, 73, 65, HAIRD); R(43, 56, 45, 70, HAIR); R(71, 56, 73, 70, HAIR)
R(42, 53, 74, 55, BLK); R(40, 55, 43, 60, BLK); R(73, 55, 76, 60, BLK)
R(38, 66, 45, 79, BLK); R(71, 66, 78, 79, BLK)
R(39, 68, 44, 77, "#ff2d55"); R(72, 68, 77, 77, "#ff2d55")
R(42, 79, 43, 84, BLK); R(43, 84, 49, 85, BLK); R(49, 83, 51, 86, "#ff2d55")
R(48, 67, 51, 67, "#5a3a20"); R(51, 68, 55, 68, "#5a3a20")
R(61, 68, 65, 68, "#5a3a20"); R(65, 67, 68, 67, "#5a3a20")
R(49, 70, 54, 74, "#ffffff"); R(62, 70, 67, 74, "#ffffff")
R(52, 71, 53, 73, BLK); R(63, 71, 64, 73, BLK)
R(51, 78, 65, 87, "#5c0f1f"); R(52, 78, 64, 79, "#ffffff")
R(54, 84, 62, 86, "#ff6b81")
R(82, 66, 89, 96, HOOD); R(82, 66, 83, 96, HOODD)
R(80, 54, 91, 66, SK); R(80, 54, 91, 55, SKD)
for k in range(3):
    R(81 + k * 4, 56, 81 + k * 4, 59, SKD)
R(24, 100, 36, 112, HOOD); R(20, 106, 30, 113, SK)

R(88, 74, 150, 88, "#ffffff"); R(87, 75, 151, 87, "#ffffff")
R(81, 82, 88, 84, "#ffffff"); R(78, 83, 82, 84, "#ffffff")
text("SWARM IT!", 92, 78, 1, "#120d26")

R(0, 113, W - 1, H - 1, "#2a2236"); R(0, 113, W - 1, 114, "#3d3150")
for i in range(0, W, 4):
    R(i, 122, i + 1, 122, rng.choice(pal))
R(14, 115, 30, 119, "#1a1424")
for i in range(15, 30, 3):
    R(i, 116, i + 1, 117, rng.choice(pal))

text("MEGA", 4, 5, 3, "#ffd84a", shadow="#ff2d55")
text("SWARM", 4, 28, 3, "#ffffff", shadow="#7a3cff")

out = sys.argv[1]
img.resize((W * S, H * S), Image.NEAREST).save(out)
print("saved", out)


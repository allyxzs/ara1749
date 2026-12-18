#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, deterministic): board on calm water."""
import math, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACCENT = "#facc15"; TITLE = "Stand-Up Paddle Planner"; SUB = "Wind, tide and board — know before you launch."; N = "1749"
def rgb(h): return tuple(int(h[i:i+2], 16) for i in (1, 3, 5))
A = rgb(ACCENT); BG = (20, 16, 5); CARD = (50, 38, 8); TXT = (254, 252, 232); MUT = (217, 197, 138)
def font(s, bold=False):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, s) if os.path.exists(p) else ImageFont.load_default()
def base(d, W, H):
    for i in range(28):
        d.ellipse([W-420+i*6, -260+i*4, W+80-i*2, 240-i*2], fill=A+(7,))
    d.rounded_rectangle([48, 44, W-48, H-44], 32, fill=CARD+(235,), outline=A+(120,), width=2)
    d.text((88, 80), f"ARA {N}", font=font(26, True), fill=A)
    d.text((88, 118), TITLE, font=font(44, True), fill=TXT)
    d.text((88, 182), SUB, font=font(24), fill=MUT)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        x = W-330+i*78; d.rounded_rectangle([x, 78, x+62, 118], 20, fill=A+(255,) if i == 0 else CARD+(255,))
        d.text((x+16, 87), lab, font=font(20, True), fill=BG if i == 0 else TXT)
def metrics(d, W, items):
    for i, (lab, val) in enumerate(items):
        x = 88+i*348; d.rounded_rectangle([x, 612, x+316, 690], 20, fill=BG+(255,), outline=A+(90,))
        d.text((x+22, 626), lab, font=font(19), fill=MUT); d.text((x+22, 650), val, font=font(32, True), fill=TXT)
def frame(t=1.0):
    W, H = 1200, 750; im = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(im, "RGBA")
    base(d, W, H)
    d.ellipse([990,120,1080,210], fill=A+(230,))
    for i in range(3):
        x, y = 140+i*180, 262+(i%2)*30
        d.line([x,y,x+74,y], fill=(253,230,138,210), width=5)
        d.line([x+58,y-11,x+74,y,x+58,y+11], fill=(253,230,138,210), width=5)
    d.polygon([(48,486),(300,462),(560,480),(820,460),(1152,478),(1152,706),(48,706)], fill=(28,25,23,255))
    d.line([(48,486),(300,462),(560,480),(820,460),(1152,478)], fill=A+(170,), width=4)
    cx = 330+540*t; cy = 478-10*math.sin(t*9)
    for i in range(5):
        rx = 60+i*34+18*math.sin(t*6+i)
        d.ellipse([cx-rx,cy+16+i*13,cx+rx,cy+34+i*13], outline=A+(90+i*28,), width=3)
    d.ellipse([cx-215,cy-24,cx+215,cy+20], fill=A+(255,))
    d.ellipse([cx-175,cy-27,cx+175,cy+6], fill=(113,63,18,150))
    bob = 6*math.sin(t*12)
    d.ellipse([cx-16,cy-128+bob,cx+16,cy-96+bob], fill=TXT+(255,))
    d.line([cx,cy-96+bob,cx-6,cy-24], fill=TXT+(255,), width=11)
    d.line([cx-6,cy-24,cx-30,cy-4], fill=TXT+(255,), width=10)
    d.line([cx-6,cy-24,cx+20,cy-4], fill=TXT+(255,), width=10)
    px = cx+86*math.cos(t*12); py = cy-30+34*math.sin(t*12)
    d.line([cx-2,cy-72+bob,px,py], fill=TXT+(255,), width=9)
    d.line([px,py,px+18,py+36], fill=(253,230,138,255), width=9)
    metrics(d, W, [("Session time","1:49"),("Speed","4.4 km/h"),("Score","80/100")])
    return im

if __name__ == "__main__":
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(1.0).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(0.08+0.92*i/13) for i in range(14)] + [frame(1.0)]*4
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True, append_images=frames[1:], duration=140, loop=0)
    print("assets ok")

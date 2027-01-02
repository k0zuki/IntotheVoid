"""Makes the game's versions of the delivered art. Run again at any time:

    python3 godot/tools/make_art.py

It reads art/source/ and the chosen sky in art/concepts/weighhouse-skies/, and writes godot/art/. Nothing is repainted. Layers are only
cropped to what is visible, and art.json records where each crop belongs.
"""
import json, os, shutil
from PIL import Image, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
KIT = os.path.join(ROOT, "art/source/weighhouse-parts")
NEW = os.path.join(ROOT, "art/source/J-017")
SKY = os.path.join(ROOT, "art/concepts/weighhouse-skies")
OUT = os.path.join(ROOT, "godot/art")


def crop(src, name):
    """Saves the visible part and returns [file, x, y, w, h] in source pixels."""
    im = Image.open(src).convert("RGBA")
    box = im.getchannel("A").getbbox()
    dst = os.path.join(OUT, name + ".png")
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.crop(box).save(dst, optimize=True)
    return [name, box[0], box[1], box[2] - box[0], box[3] - box[1]]


def clean_edge(path):
    """The arches and the gate carry a thin cold, light line where they were cut out of their first sky.
    By night it shows. Takes away light points that lie within three points of the cut."""
    im = Image.open(path).convert("RGBA")
    near = im.getchannel("A").point(lambda a: 255 if a < 8 else 0).filter(ImageFilter.MaxFilter(7))
    p, n = im.load(), near.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = p[x, y]
            if a and n[x, y] and min(r, g, b) > 100 and b > r - 12:
                p[x, y] = (r, g, b, 0)
    im.save(path, optimize=True)


def main():
    # The .import files hold Godot's settings and stay.
    for d, _, files in os.walk(OUT):
        for f in files:
            if f.endswith(".png"):
                os.remove(os.path.join(d, f))
    cat = json.load(open(os.path.join(KIT, "catalog.json")))
    lay = json.load(open(os.path.join(NEW, "layout.json")))
    fronts = {}
    art = {"sequence": cat["sequence"], "forms": {}, "buildings": {}, "fittings": {},
           "rooms": {}, "parts": {}}
    for f in cat["forms"]:
        for state in ("working", "unlit"):
            crop_src = os.path.join(KIT, f[state])
            dst = os.path.join(OUT, "moving", f["id"] + "-" + state + ".png")
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copy(crop_src, dst)
        art["forms"][f["id"]] = {"columns": f["columns"], "frame": f["framePx"], "rest": f["restFrame"]}
    for b in cat["buildings"]:
        layers = {k: crop(os.path.join(KIT, p), "buildings/%s-%s" % (b["id"], k))
                  for k, p in b["layers"].items()}
        art["buildings"][b["id"]] = {
            "name": b["name"], "cells": b["cells"], "size": b["imagePx"], "door_x": b["doorAtPx"][0],
            "socket": b["socketPx"], "motion": b["motion"]["boxPx"], "step": b["motion"]["stepMs"],
            "layers": layers}
        # Door and moving part in slots from the bottom left, for the rule about lifts.
        fronts[b["id"]] = [
            [round(r[1] / 192, 3), round((b["imagePx"][1] - r[2] - r[4]) / 192, 3),
             round(r[3] / 192, 3), round(r[4] / 192, 3)] for r in (layers["door"], layers["mechanism"])]
    json.dump(fronts, open(os.path.join(ROOT, "godot/rules/fronts.json"), "w"), indent=1)
    for f in lay["fittings"]:
        key = f["host"] + "--" + f["part"]
        art["fittings"][key] = {
            k: crop(os.path.join(NEW, f[k]), "fittings/%s-%s" % (key, k)) for k in ("shell", "light")}
    add = os.path.join(KIT, "additions/layers")
    for p in ("side-room-a", "side-room-b", "small-bed-a", "small-bed-b", "akhu-academy-a", "akhu-academy-b"):
        art["rooms"][p] = {k: crop(os.path.join(add, "%s-%s.png" % (p, k)), "rooms/%s-%s" % (p, k))
                           for k in ("shell", "light")}
    con = os.path.join(KIT, "connectors")
    for name, src in {
        "deck": "deck-a", "bridge": "bridge-b", "stair": "stair-b",
        "pier-head": "pier-b/head", "pier-shaft": "pier-b/shaft", "pier-foot": "pier-b/foot",
        "lift-guide": "lift-a/guide", "lift-head": "lift-a/head", "lift-foot": "lift-a/foot",
        "lift-stop": "lift-a/stop", "lift-car": "lift-a/car", "lift-car-light": "lift-a/car-light",
        "lift-cable": "lift-a/cable"}.items():
        os.makedirs(os.path.join(OUT, "parts"), exist_ok=True)
        shutil.copy(os.path.join(con, src + ".png"), os.path.join(OUT, "parts", name + ".png"))
        art["parts"][name] = list(Image.open(os.path.join(con, src + ".png")).size)
    # What fills and trims a grown city: masonry, edges of the floors, the growth at the gate.
    for folder in ("masonry", "edges", "shoulders"):
        for f in ("gallery", "side-arch", "terrace", "stairfront", "landing", "cascade", "landing-arch",
                  "pylon-gallery", "spillway", "furnace-vents", "bearing/wheel", "bearing/bracket", "balance"):
            src = os.path.join(KIT, folder, f + ".png")
            if os.path.exists(src):
                os.makedirs(os.path.join(OUT, "trim"), exist_ok=True)
                shutil.copy(src, os.path.join(OUT, "trim", f.replace("/", "-") + ".png"))
    for f in ("stair", "stair-glow"):
        os.makedirs(os.path.join(OUT, "light"), exist_ok=True)
        shutil.copy(os.path.join(NEW, "light", f + ".png"), os.path.join(OUT, "light", f + ".png"))
    shutil.copytree(os.path.join(NEW, "street"), os.path.join(OUT, "street"), dirs_exist_ok=True)
    # The sky called Last light, and its weather.
    os.makedirs(os.path.join(OUT, "sky"), exist_ok=True)
    for f in ("sky-d.png", "gate-dim.png", "gate-lit.png", "cloud-sea.webp", "mist.webp", "current.webp",
              "wind-0.webp", "wind-1.webp", "wind-2.webp", "wind-3.webp"):
        Image.open(os.path.join(SKY, f)).save(os.path.join(OUT, "sky", os.path.splitext(f)[0] + ".png"), optimize=True)
    for f in ("street/old-vaults", "sky/gate-dim", "sky/gate-lit"):
        clean_edge(os.path.join(OUT, f + ".png"))
    art["inlays"] = crop(os.path.join(KIT, "threshold/inlays.png"), "street/inlays")
    json.dump(art, open(os.path.join(OUT, "art.json"), "w"), indent=1)


main()

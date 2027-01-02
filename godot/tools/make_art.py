"""Makes the game's versions of the delivered art. Run again at any time:

    python3 godot/tools/make_art.py

It reads art/source/ and writes godot/art/. Nothing is repainted. Layers are only
cropped to what is visible, and art.json records where each crop belongs.
"""
import json, os, shutil
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
KIT = os.path.join(ROOT, "art/source/weighhouse-parts")
NEW = os.path.join(ROOT, "art/source/J-017")
OUT = os.path.join(ROOT, "godot/art")


def crop(src, name):
    """Saves the visible part and returns [file, x, y, w, h] in source pixels."""
    im = Image.open(src).convert("RGBA")
    box = im.getchannel("A").getbbox()
    dst = os.path.join(OUT, name + ".png")
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.crop(box).save(dst, optimize=True)
    return [name, box[0], box[1], box[2] - box[0], box[3] - box[1]]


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
    shutil.copy(os.path.join(KIT, "shoulders/landing-arch.png"), os.path.join(OUT, "parts/landing-arch.png"))
    for folder in ("light", "street", "clouds"):
        os.makedirs(os.path.join(OUT, folder), exist_ok=True)
        for f in sorted(os.listdir(os.path.join(NEW, folder))):
            shutil.copy(os.path.join(NEW, folder, f), os.path.join(OUT, folder, f))
    art["inlays"] = crop(os.path.join(KIT, "threshold/inlays.png"), "street/inlays")
    json.dump(art, open(os.path.join(OUT, "art.json"), "w"), indent=1)


main()

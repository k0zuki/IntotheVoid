#!/usr/bin/env python3
"""Exports the base: a Windows program and a browser page.

    python3 tools/export.py <godot program> <empty or earlier output folder>

Needs Godot 4.8 with its export templates. The page's data is written as text,
because the place where the director opens it does not serve Godot's .pck files.
"""
import base64
import os
import pathlib
import subprocess
import sys
import zipfile

PROJECT = pathlib.Path(__file__).resolve().parent.parent
godot, out = sys.argv[1], pathlib.Path(sys.argv[2]).resolve()
win, web, page = out / "win", out / "web", out / "page"
for folder in (win, web, page):
    folder.mkdir(parents=True, exist_ok=True)


def run(*words):
    done = subprocess.run([godot, "--headless", "--path", str(PROJECT), *words], capture_output=True, text=True)
    wrong = [line for line in (done.stdout + done.stderr).splitlines() if "ERROR" in line]
    if done.returncode or wrong:
        sys.exit("\n".join(wrong) or f"Godot stopped with {done.returncode}")


run("--import")
run("--export-release", "Windows", str(win / "Into the Void.exe"))
run("--export-release", "Web", str(web / "index.html"))

with zipfile.ZipFile(out / "Into-the-Void-base-Windows.zip", "w", zipfile.ZIP_DEFLATED) as pack:
    pack.write(win / "Into the Void.exe", "Into the Void.exe")

text = base64.b64encode((web / "index.pck").read_bytes()).decode()
size = (len(text) // 3 + 3) // 4 * 4
parts = [text[i:i + size] for i in range(0, len(text), size)]
names = [f"city-{i + 1}.txt" for i in range(len(parts))]
for name, part in zip(names, parts):
    (page / name).write_text(part)
for name in ("index.js", "index.wasm", "index.audio.worklet.js", "index.audio.position.worklet.js"):
    (page / name).write_bytes((web / name).read_bytes())
html = (PROJECT / "tools" / "page.html").read_text()
html = html.replace("PARTS", str(names)).replace("SIZES", str([len(p) for p in parts]))
html = html.replace("PROGRAM", str(os.path.getsize(web / "index.wasm")))
(page / "index.html").write_text(html)
print("Windows:", out / "Into-the-Void-base-Windows.zip")
print("Browser:", page)

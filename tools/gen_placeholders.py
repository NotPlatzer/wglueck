"""Erzeugt Platzhalter-Fotos (TODO: eigenes Foto) für assets/img/.

Die Platzhalter werden später durch eigene Aufnahmen von Felix Platzer ersetzt
(Credits: „Eigene Aufnahme, © Felix Platzer“). Dateinamen bitte beibehalten.
Aufruf: python tools/gen_placeholders.py   (benötigt Pillow)
"""
import pathlib

from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img"
FONT = ROOT / "node_modules" / "@fontsource" / "atkinson-hyperlegible" / "files"

PHOTOS = [
    ("foto-kueche.jpg", "WG-Küche", "z. B. aufgeräumte Küche mit Putzplan am Kühlschrank"),
    ("foto-einkauf.jpg", "Gemeinsamer Einkauf", "z. B. Einkaufstasche mit Lebensmitteln auf dem Tisch"),
    ("foto-wohnzimmer.jpg", "WG-Wohnzimmer", "z. B. gemütliches Wohnzimmer, keine erkennbaren Personen"),
]


def font(size: int, bold: bool = False):
    try:
        # woff wird von Pillow nicht gelesen – Fallback auf Standardschrift
        return ImageFont.truetype("arialbd.ttf" if bold else "arial.ttf", size)
    except OSError:
        return ImageFont.load_default()


for name, title, hint in PHOTOS:
    img = Image.new("RGB", (1200, 800), "#E4EEEC")
    d = ImageDraw.Draw(img)
    for x in range(-800, 1200, 80):  # diagonale Schraffur = eindeutig Platzhalter
        d.line([(x, 0), (x + 800, 800)], fill="#D3E2DF", width=18)
    d.rounded_rectangle([150, 220, 1050, 580], radius=32, fill="#FFFFFF", outline="#0A6B5E", width=6)
    d.text((600, 300), "TODO: eigenes Foto", font=font(64, True), fill="#8A4A0B", anchor="mm")
    d.text((600, 400), title, font=font(48, True), fill="#17201F", anchor="mm")
    d.text((600, 480), hint, font=font(30), fill="#45524F", anchor="mm")
    img.save(IMG / name, "JPEG", quality=82)
    print("Platzhalter:", name)

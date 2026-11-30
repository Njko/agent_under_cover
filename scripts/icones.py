"""Icônes de l'application installée (PWA) et logo de l'image d'aperçu des liens, dessinés d'après le
logo icons/icon.svg (« masque circuit ») :

- icons/icon-192.png, icons/icon-512.png : icônes standard (coins arrondis, fond transparent autour) ;
- icons/icon-maskable-512.png : icône « adaptative » Android, fond plein et logo dans la zone de
  sécurité (cercle central de 80 %), que le système découpe en cercle, carré arrondi… ;
- icons/apple-touch-icon.png (180 × 180) : écran d'accueil iPhone et iPad, fond plein (iOS arrondit
  lui-même les coins et refuse le SVG) ;
- scripts/apercu-logo.png (170 × 170) : logo en couleurs inversées de l'image d'aperçu des liens
  (puis npm run apercu).

À relancer si le logo change :

    npm run icones

Outil nécessaire, sans dépendance ajoutée au projet : Python avec Pillow.
"""

from pathlib import Path

from PIL import Image, ImageDraw

RACINE = Path(__file__).resolve().parent.parent
HAUT, BAS = (91, 43, 224), (0, 0, 143)  # dégradé du fond, du coin haut gauche au coin bas droit
BLEU = (0, 0, 143)  # --primary
BLANC = (255, 255, 255)
ACCENT = (25, 181, 214)  # --accent : yeux et circuit
SURECH = 8  # sur-échantillonnage, pour des bords lisses une fois réduit

# Géométrie de icons/icon.svg (viewBox 64) : courbes de Bézier cubiques (départ, puis triplets de points).
MASQUE = [(6, 29), [(8, 20), (20, 18), (32, 24)], [(44, 18), (56, 20), (58, 29)], [(58, 39), (46, 43), (38, 37)],
          [(35, 35), (29, 35), (26, 37)], [(18, 44), (6, 39), (6, 29)]]
OEIL = [(14, 30.5), [(14, 27), (18.5, 25.5), (25, 27.5)], [(27, 30), (26, 34), (21, 34.5)], [(17, 35), (14, 33.5), (14, 30.5)]]
PISTES = [[(26, 39), (26, 47), (18, 47)], [(38, 39), (38, 47), (46, 47)], [(32, 36), (32, 50)]]
PLOTS = [(16, 47), (48, 47), (32, 52)]
PIXELS = [(18, 28), (41.5, 28)]  # coin haut gauche, côté 4,5


def bezier(p0, p1, p2, p3, n=48):
    """Points d'une courbe de Bézier cubique."""
    pts = []
    for i in range(n + 1):
        t = i / n
        u = 1 - t
        pts.append(tuple(u**3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t**3 * d for a, b, c, d in zip(p0, p1, p2, p3)))
    return pts


def contour(chemin):
    pts, depart = [], chemin[0]
    for c1, c2, fin in chemin[1:]:
        pts += bezier(depart, c1, c2, fin)
        depart = fin
    return pts


def miroir(points):
    return [(64 - x, y) for x, y in points]


def logo(taille, echelle=1.0, coins=True, inverse=False):
    """Logo « masque circuit » (géométrie de icons/icon.svg) sur une image carrée de « taille » px.

    echelle < 1 réduit le dessin autour du centre, sans réduire le fond.
    coins=False : fond plein jusqu'aux bords (icônes maskable et Apple).
    inverse=True : fond blanc et masque bleu (image d'aperçu des liens, posée sur fond bleu).
    """
    s = taille * SURECH
    u = s / 64  # une unité du viewBox
    k = u * echelle

    # Fond : dégradé en diagonale (ou blanc), découpé en carré arrondi.
    if inverse:
        fond = Image.new("RGBA", (s, s), BLANC + (255,))
    else:
        diag = Image.new("L", (256, 256))
        diag.putdata([(x + y) // 2 for y in range(256) for x in range(256)])
        fond = Image.composite(Image.new("RGBA", (s, s), BAS + (255,)), Image.new("RGBA", (s, s), HAUT + (255,)), diag.resize((s, s)))
    forme = Image.new("L", (s, s), 0)
    if coins:
        ImageDraw.Draw(forme).rounded_rectangle([0, 0, s - 1, s - 1], radius=14 * u, fill=255)
    else:
        forme.paste(255, (0, 0, s, s))
    image = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    image.paste(fond, (0, 0), forme)

    # Le dessin occupe y 18 → 55 : centré sur y = 35 (décalage de 3 unités, comme dans le SVG).
    def p(x, y):
        return (32 * u + (x - 32) * k, 32 * u + (y - 35) * k)

    # Masque percé de deux yeux : dessiné sur un calque, les yeux remis à transparent.
    calque = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(calque)
    d.polygon([p(*q) for q in contour(MASQUE)], fill=(BLEU if inverse else BLANC) + (255,))
    for oeil in (contour(OEIL), miroir(contour(OEIL))):
        d.polygon([p(*q) for q in oeil], fill=(0, 0, 0, 0))
    image.alpha_composite(calque)

    d = ImageDraw.Draw(image)
    for x, y in PIXELS:
        d.rectangle([*p(x, y), *p(x + 4.5, y + 4.5)], fill=ACCENT)
    for piste in PISTES:
        d.line([p(*q) for q in piste], fill=ACCENT, width=round(2.6 * k), joint="curve")
    for x, y in PLOTS:
        cx, cy = p(x, y)
        d.ellipse([cx - 2.8 * k, cy - 2.8 * k, cx + 2.8 * k, cy + 2.8 * k], fill=ACCENT)
    return image.resize((taille, taille), Image.LANCZOS)


def enregistrer(image, chemin, fond_plein=False):
    chemin = RACINE / chemin
    if fond_plein:
        image = image.convert("RGB")  # pas de transparence : iOS la remplirait de noir
    image.save(chemin, optimize=True)
    print(f"{chemin.relative_to(RACINE)} : {image.size[0]} × {image.size[1]}")


enregistrer(logo(192), "icons/icon-192.png")
enregistrer(logo(512), "icons/icon-512.png")
# Zone de sécurité maskable : le dessin (52 × 37 unités) doit tenir dans le cercle central de 80 %
# (rayon 25,6 unités) : 0,84 garde une marge.
enregistrer(logo(512, echelle=0.84, coins=False), "icons/icon-maskable-512.png", fond_plein=True)
enregistrer(logo(180, echelle=0.92, coins=False), "icons/apple-touch-icon.png", fond_plein=True)
# Logo de l'image d'aperçu des liens (scripts/apercu.py), en couleurs inversées sur le fond bleu.
enregistrer(logo(170, inverse=True), "scripts/apercu-logo.png")

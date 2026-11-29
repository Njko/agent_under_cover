"""Icônes de l'application installée (PWA), dessinées d'après le logo icons/icon.svg :

- icons/icon-192.png, icons/icon-512.png : icônes standard (coins arrondis, fond transparent autour) ;
- icons/icon-maskable-512.png : icône « adaptative » Android, fond plein et logo dans la zone de
  sécurité (cercle central de 80 %), que le système découpe en cercle, carré arrondi… ;
- icons/apple-touch-icon.png (180 × 180) : écran d'accueil iPhone et iPad, fond plein (iOS arrondit
  lui-même les coins et refuse le SVG).

À relancer si le logo change :

    npm run icones

Outil nécessaire, sans dépendance ajoutée au projet : Python avec Pillow.
"""

from pathlib import Path

from PIL import Image, ImageDraw

RACINE = Path(__file__).resolve().parent.parent
FOND = (0, 0, 143)  # --primary, fond du logo
BLANC = (255, 255, 255)
ACCENT = (25, 181, 214)  # --accent, lunettes
SURECH = 8  # sur-échantillonnage, pour des bords lisses une fois réduit


def bezier(p0, p1, p2, p3, n=48):
    """Points d'une courbe de Bézier cubique."""
    pts = []
    for i in range(n + 1):
        t = i / n
        u = 1 - t
        pts.append(tuple(u**3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t**3 * d for a, b, c, d in zip(p0, p1, p2, p3)))
    return pts


def logo(taille, echelle=1.0, coins=True):
    """Logo (géométrie de icons/icon.svg, viewBox 64) dessiné sur une image carrée de « taille » px.

    echelle < 1 réduit le dessin (chapeau et lunettes) autour du centre, sans réduire le fond.
    coins=False : fond plein jusqu'aux bords (icônes maskable et Apple).
    """
    s = taille * SURECH
    image = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(image)
    u = s / 64  # une unité du viewBox
    if coins:
        d.rounded_rectangle([0, 0, s - 1, s - 1], radius=14 * u, fill=FOND)
    else:
        d.rectangle([0, 0, s, s], fill=FOND)

    # Le dessin occupe x 10 → 54, y 18 → 48 : on le recentre verticalement (centre 33) puis on l'échelonne.
    def p(x, y):
        return (32 * u + (x - 32) * u * echelle, 32 * u + (y - 33) * u * echelle)

    k = u * echelle
    # Chapeau : M14 30 c4-12 32-12 36 0 z, puis le bord (rect x10 y29 w44 h4 rx2).
    d.polygon([p(x, y) for x, y in bezier((14, 30), (18, 18), (46, 18), (50, 30))], fill=BLANC)
    d.rounded_rectangle([*p(10, 29), *p(54, 33)], radius=2 * k, fill=BLANC)
    # Lunettes : deux cercles (r 6, trait 4) reliés par un pont (M30 42 h4).
    for cx in (24, 40):
        x, y = p(cx, 42)
        r_ext, r_int = 8 * k, 4 * k
        d.ellipse([x - r_ext, y - r_ext, x + r_ext, y + r_ext], fill=ACCENT)
        d.ellipse([x - r_int, y - r_int, x + r_int, y + r_int], fill=FOND)
    d.rectangle([*p(30, 40), *p(34, 44)], fill=ACCENT)
    return image.resize((taille, taille), Image.LANCZOS)


def enregistrer(image, nom, fond_plein=False):
    chemin = RACINE / "icons" / nom
    if fond_plein:
        image = image.convert("RGB")  # pas de transparence : iOS la remplirait de noir
    image.save(chemin, optimize=True)
    print(f"{chemin.relative_to(RACINE)} : {image.size[0]} × {image.size[1]}")


enregistrer(logo(192), "icon-192.png")
enregistrer(logo(512), "icon-512.png")
# Zone de sécurité maskable : le dessin (44 × 32 unités) doit tenir dans le cercle central de 80 %
# (rayon 25,6 unités), soit une échelle de 0,94 au plus ; 0,85 garde une marge.
enregistrer(logo(512, echelle=0.85, coins=False), "icon-maskable-512.png", fond_plein=True)
enregistrer(logo(180, echelle=0.95, coins=False), "apple-touch-icon.png", fond_plein=True)

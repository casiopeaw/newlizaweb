"""Contrôle qualité statique du site Lizarmonia (sans dépendance externe)."""
import json
import os
import re
import sys
from html.parser import HTMLParser

RACINE = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(RACINE)  # remonte de _outils/ vers la racine du site

VIDES = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link",
         "meta", "param", "source", "track", "wbr"}


class Verificateur(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.pile = []
        self.erreurs = []
        self.ids = {}
        self.liens = []
        self.images = []
        self.scripts_ld = []
        self._en_ld = False
        self._tampon = ""
        self.labels_for = []
        self.inputs = []
        self.headings = []
        self._dans_heading = None

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if "id" in d:
            self.ids.setdefault(d["id"], 0)
            self.ids[d["id"]] += 1
        if tag == "a" and d.get("href"):
            self.liens.append(d["href"])
        if tag == "img":
            self.images.append(d)
        if tag == "label" and d.get("for"):
            self.labels_for.append(d["for"])
        if tag in ("input", "select", "textarea"):
            self.inputs.append(d)
        if tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.headings.append(int(tag[1]))
            self._dans_heading = tag
        if tag == "script" and d.get("type") == "application/ld+json":
            self._en_ld = True
            self._tampon = ""
        if tag not in VIDES:
            self.pile.append((tag, self.getpos()))

    def handle_startendtag(self, tag, attrs):
        d = dict(attrs)
        if "id" in d:
            self.ids.setdefault(d["id"], 0)
            self.ids[d["id"]] += 1
        if tag == "img":
            self.images.append(d)

    def handle_endtag(self, tag):
        if tag in VIDES:
            return
        if tag == "script" and self._en_ld:
            self._en_ld = False
            self.scripts_ld.append(self._tampon)
        if not self.pile:
            self.erreurs.append(f"</{tag}> sans ouverture ligne {self.getpos()[0]}")
            return
        attendu, pos = self.pile.pop()
        if attendu != tag:
            self.erreurs.append(
                f"attendu </{attendu}> (ouvert ligne {pos[0]}) mais trouvé </{tag}> ligne {self.getpos()[0]}"
            )

    def handle_data(self, data):
        if self._en_ld:
            self._tampon += data


def controler(nom_fichier):
    chemin = os.path.join(RACINE, nom_fichier)
    with open(chemin, encoding="utf-8") as f:
        html = f.read()
    p = Verificateur()
    p.feed(html)
    p.close()

    problemes = []
    if p.pile:
        problemes.append("balises non fermées : " + ", ".join(t for t, _ in p.pile))
    problemes.extend(p.erreurs)

    # ids uniques
    doublons = [i for i, n in p.ids.items() if n > 1]
    if doublons:
        problemes.append("ids dupliqués : " + ", ".join(doublons))

    # alt sur les images
    for img in p.images:
        if "alt" not in img:
            problemes.append(f"<img> sans alt : {img.get('src')}")
        elif not img["alt"].strip():
            problemes.append(f"<img> alt vide (décoratif ?) : {img.get('src')}")

    # labels reliés à un champ
    for lab in p.labels_for:
        if lab not in p.ids:
            problemes.append(f"label for=\"{lab}\" sans champ correspondant")

    # JSON-LD
    for i, bloc in enumerate(p.scripts_ld):
        try:
            json.loads(bloc)
        except json.JSONDecodeError as e:
            problemes.append(f"JSON-LD n°{i+1} invalide : {e}")

    # liens et ressources internes (résolus depuis le dossier du fichier,
    # ou depuis la racine du site pour les chemins absolus commençant par /)
    dossier_fichier = os.path.dirname(chemin)
    for href in p.liens:
        if href.startswith(("http", "mailto:", "tel:", "#")):
            continue
        if href.startswith("/"):
            base, chemin_lien = RACINE, href[1:]
        else:
            base, chemin_lien = dossier_fichier, href
        cible = os.path.normpath(os.path.join(base, chemin_lien.split("#")[0]))
        if not os.path.exists(cible):
            problemes.append(f"lien cassé : {href}")

    # ancres internes
    for href in p.liens:
        if href.startswith("#") and len(href) > 1:
            if href[1:] not in p.ids:
                problemes.append(f"ancre introuvable : {href}")

    # ressources référencées dans le <head>
    for m in re.finditer(r'(?:src|href)="((?:\.\./)*assets/[^"]+)"', html):
        cible = os.path.normpath(os.path.join(os.path.dirname(chemin), m.group(1)))
        if not os.path.exists(cible):
            problemes.append(f"ressource manquante : {m.group(1)}")

    # titres : un seul h1, pas de saut de niveau
    if p.headings.count(1) != 1:
        problemes.append(f"nombre de h1 = {p.headings.count(1)}")
    precedent = 0
    for n in p.headings:
        if precedent and n > precedent + 1:
            problemes.append(f"saut de niveau de titre h{precedent} -> h{n}")
        precedent = n

    return problemes, len(p.ids), len(p.liens)


fichiers = []
for dossier, sous_dossiers, noms in os.walk(RACINE):
    sous_dossiers[:] = sorted(
        d for d in sous_dossiers if d != "_outils" and not d.startswith(".")
    )
    for nom in sorted(noms):
        if nom.endswith(".html"):
            chemin_relatif = os.path.relpath(os.path.join(dossier, nom), RACINE)
            fichiers.append(chemin_relatif.replace(os.sep, "/"))

total = 0
for f in fichiers:
    problemes, n_ids, n_liens = controler(f)
    total += len(problemes)
    etat = "OK" if not problemes else f"{len(problemes)} problème(s)"
    print(f"{f:34} {etat:20} ids={n_ids:3} liens={n_liens:3}")
    for pb in problemes:
        print("    -", pb)

print()
print("TOTAL problemes :", total)
sys.exit(0 if total == 0 else 1)

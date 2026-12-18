# Lizarmonia — site web de Lise Brincard

Site vitrine professionnel pour **Lise Brincard**, thérapeute holistique et
magnétiseuse à Toulouse (magnétisme, massages de bien-être, tirage de cartes).

- **Technique** : HTML, CSS et JavaScript natifs. Aucun framework, aucun build,
  aucune dépendance, aucun cookie, aucun appel à un service tiers.
- **Public** : responsive dès 320 px, mobile first, accessible (WCAG 2.2 AA).
- **Contenu** : rédigé sans inventer aucune donnée — voir `CONTENU-A-COMPLETER.md`.

---

## 1. Aperçu du site

```
lizarmonia/
├── index.html                    Page d'accueil (page unique à sections)
├── mentions-legales.html
├── politique-confidentialite.html
├── 404.html                      Page d'erreur
├── en/                           Version anglaise (mêmes pages, mêmes classes CSS)
│   ├── index.html
│   ├── legal-notice.html
│   ├── privacy-policy.html
│   └── 404.html
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── README.md                     Ce fichier
├── CONTENU-A-COMPLETER.md        Liste des informations à renseigner (FR + EN)
├── assets/
│   ├── css/styles.css            Feuille de style unique (~40 Ko)
│   ├── js/main.js                Interactions (~12 Ko)
│   ├── fonts/                    3 fichiers WOFF2 auto-hébergés (88 Ko)
│   └── img/                      Portrait (WebP + JPEG), icônes, image de partage
└── _outils/                      Outils de fabrication (non publiés)
    ├── og-card.html              Gabarit de l'image de partage 1200×630
    └── verifier.py               Contrôle qualité statique du HTML
```

### Sections de la page d'accueil

Accueil (hero) · Bandeau de réassurance · À propos · Prestations · Approche holistique ·
Tarifs et réservation · Témoignages · FAQ · Contact et localisation · Pied de page.

---

## 2. Prévisualiser le site en local

Le site est entièrement statique. Un simple serveur de fichiers suffit :

```bash
cd lizarmonia
python3 -m http.server 8123
# puis ouvrir http://127.0.0.1:8123/
```

Alternative avec Node.js :

```bash
npx serve .
```

> Ouvrir `index.html` directement par double-clic fonctionne aussi, mais un serveur local
> reproduit fidèlement les conditions réelles (chemins, en-têtes, polices).

---

## 3. Modifier le contenu

Tout le texte est **dans les fichiers HTML**, à l'endroit où il s'affiche. Il n'y a pas de
base de données ni de back-office : c'est volontaire, pour la rapidité et la simplicité.

| Ce que vous voulez changer | Où |
|---|---|
| Textes de présentation, prestations, FAQ (français) | `index.html` |
| Textes de présentation, prestations, FAQ (anglais) | `en/index.html` |
| Couleurs, polices, espacements | `assets/css/styles.css`, bloc `:root` en haut du fichier |
| Titre et description pour Google | balises `<title>` et `<meta name="description">` dans chaque page |
| Adresse, téléphone, e-mail | `index.html` (section Contact) **et** `mentions-legales.html` (+ leurs équivalents dans `en/`) |
| Informations non encore fournies | voir `CONTENU-A-COMPLETER.md` |

### Version anglaise

Le site existe en deux langues, sur des URL distinctes :

| Français | Anglais |
|---|---|
| `/` | `/en/` |
| `/mentions-legales.html` | `/en/legal-notice.html` |
| `/politique-confidentialite.html` | `/en/privacy-policy.html` |
| `/404.html` | `/en/404.html` |

- **Même structure, mêmes classes CSS, mêmes `id`** : seule la langue du contenu change.
  Les deux versions partagent `assets/` et restent donc à jour ensemble.
- **Sélecteur FR / EN** dans l'en-tête de chaque page (et dans le menu mobile), plus un
  lien en pied de page.
- **`hreflang`** : chaque page déclare ses équivalents (`fr`, `en`, `x-default`) et
  `sitemap.xml` reprend ces correspondances, pour que Google serve la bonne langue.
- **Traductions juridiques** : les pages anglaises portent la mention « traduction
  fournie à titre indicatif, la version française prévaut ».
- **Textes générés par le script** (libellé du menu, messages du formulaire) : ils sont
  dans l'objet `TEXTES` en tête de `assets/js/main.js`. La langue est lue sur l'attribut
  `lang` de la page, rien d'autre à faire.
- **Ajouter une information** : la renseigner dans les deux langues (une pastille
  `data-a-completer` existe dans chaque version, avec la même clé).
- Une troisième langue demanderait un dossier `xx/` sur le même modèle ; le sélecteur
  `langues` et les `hreflang` sont les seuls endroits à compléter.

Les couleurs se règlent en un seul endroit :

```css
:root {
  --c-creme: #fdfaf4;      /* fond général */
  --c-creme-2: #f7f0e5;    /* fonds alternés */
  --c-beige: #efe4d5;
  --c-sauge: #7c9075;
  --c-sauge-fonce: #4a5c46;
  --c-sauge-nuit: #35422f; /* sections sombres */
  --c-or: #b58a4e;         /* accents dorés */
  --c-encre: #2b2823;      /* texte principal */
}
```

> Si vous changez une couleur de texte ou de fond, vérifiez le contraste
> (minimum 4,5:1 pour le texte courant) sur <https://webaim.org/resources/contrastchecker/>.

---

## 4. Remplacer la photo

Le portrait fourni mesure **200 × 200 px** — c'est peu pour un affichage de 416 px de
large (832 px sur écran Retina). Le site fonctionne, mais un original plus grand serait
nettement meilleur.

Avec une photo d'au moins 1 200 px de large, régénérez les fichiers :

```bash
# 1. Placer l'original dans assets/img/portrait-source.jpg
# 2. Générer les tailles utiles
ffmpeg -i assets/img/portrait-source.jpg -vf "scale=800:800:flags=lanczos" -q:v 82 assets/img/lise-brincard-800.webp
ffmpeg -i assets/img/portrait-source.jpg -vf "scale=400:400:flags=lanczos" -q:v 82 assets/img/lise-brincard-400.webp
ffmpeg -i assets/img/portrait-source.jpg -vf "scale=800:800:flags=lanczos" -q:v 4  assets/img/lise-brincard-800.jpg
ffmpeg -i assets/img/portrait-source.jpg -vf "scale=400:400:flags=lanczos" -q:v 4  assets/img/lise-brincard-400.jpg
```

Les noms de fichiers ne changent pas : aucune modification du HTML n'est nécessaire.
Conservez un cadrage **carré** (le site recadre automatiquement en arche 5:6).

Après remplacement, mettez à jour l'image de partage :

```bash
# avec le site servi en local sur le port 8123
# ouvrir http://127.0.0.1:8123/_outils/og-card.html puis capturer en 1200×630
```

---

## 5. Connecter le formulaire de contact

Par défaut, le formulaire **valide** les champs mais n'envoie rien : il affiche un message
honnête invitant à utiliser le téléphone ou l'e-mail. Aucune donnée n'est perdue ni
transmise à un tiers.

### Option A — Formspree (le plus simple, sans serveur)

1. Créez un compte sur <https://formspree.io> et un formulaire : vous obtenez une URL du
   type `https://formspree.io/f/xxxxxxxx`.
2. Dans `index.html`, ajoutez l'attribut `data-endpoint` au formulaire :

```html
<form class="formulaire" id="formulaire-contact" action="#" method="post" novalidate
      data-endpoint="https://formspree.io/f/xxxxxxxx" aria-labelledby="titre-formulaire">
```

3. Ajoutez la mention du prestataire dans `politique-confidentialite.html`
   (clé `service-formulaire`) : c'est une obligation RGPD (sous-traitant).
4. Vérifiez la localisation des serveurs et, si besoin, la clause de transfert hors UE
   (clé `transferts`).

### Option B — Netlify Forms (si le site est hébergé chez Netlify)

Ajoutez `data-netlify="true"` et un champ caché `form-name` au formulaire, puis retirez
l'attribut `novalidate` uniquement si vous acceptez la validation native du navigateur.

### Option C — votre propre point d'entrée

Le JavaScript envoie un `POST` `multipart/form-data` (objet `FormData`) à l'URL indiquée,
avec l'en-tête `Accept: application/json`. Un statut HTTP 2xx déclenche le message de
confirmation. Pensez à valider les données **côté serveur** également.

### Protection anti-robot

Un champ piège (`name="site-web"`) est présent : s'il est rempli, l'envoi est ignoré
silencieusement. Pour un volume important, ajoutez un vrai captcha côté service d'envoi.

---

## 6. Mettre le site en ligne

### Domaine

Avant publication, remplacez `https://www.lizarmonia.fr/` par votre domaine définitif
dans : `index.html` (balise `canonical`, Open Graph, JSON-LD), `mentions-legales.html`,
`politique-confidentialite.html`, `sitemap.xml`, `robots.txt`.

```bash
grep -rl "lizarmonia.fr" . | xargs sed -i 's|https://www.lizarmonia.fr|https://VOTRE-DOMAINE.fr|g'
```

### Hébergement

| Solution | Comment |
|---|---|
| **Netlify** | Glisser-déposer le dossier sur <https://app.netlify.com/drop>. HTTPS automatique. |
| **Vercel** | `npx vercel --prod` dans le dossier. |
| **Cloudflare Pages** | Connecter le dépôt Git, aucune commande de build, dossier de sortie `.` |
| **OVHcloud / o2switch** | Envoyer le contenu par FTP dans `www/`, activer le certificat Let's Encrypt. |

Le fichier `404.html` est détecté automatiquement par Netlify, Vercel et Cloudflare Pages.
Sur un hébergement mutualisé, configurez la page d'erreur 404 dans le panneau.

### Après la mise en ligne

1. Forcer HTTPS et rediriger `http://` et le domaine sans `www` vers une seule version.
2. Déclarer le site dans [Google Search Console](https://search.google.com/search-console)
   et soumettre `sitemap.xml`.
3. Créer ou mettre à jour la fiche **Google Business Profile** (nom, adresse, téléphone
   identiques à ceux du site — c'est le premier levier du référencement local).
4. Inscrire l'adresse sur OpenStreetMap si ce n'est pas déjà fait.

### Référencement local — ce qui est déjà en place

- Titre et description uniques par page, avec « Toulouse ».
- URL canonique, Open Graph et carte de partage 1200×630.
- Données structurées `HealthAndBeautyBusiness` (adresse, ville desservie, fondatrice,
  spécialités) et `FAQPage` pour les questions fréquentes.
- Structure de titres cohérente (un seul `h1` par page), texte réel dans le HTML.
- `robots.txt` et `sitemap.xml`.
- Adresse postale complète et lien d'itinéraire.

---

## 7. Accessibilité

Cible : **WCAG 2.2 niveau AA**.

- Audit **axe-core 4.10** (règles WCAG 2.0/2.1/2.2 A + AA et bonnes pratiques) :
  **0 violation** sur les trois pages.
- Contrastes vérifiés par calcul (rapport ≥ 4,5:1 pour le texte, ≥ 3:1 pour les
  éléments d'interface) ; anneau de focus dédié à 5,1:1.
- Navigation clavier complète : lien d'évitement, menu mobile avec `aria-expanded`,
  fermeture par `Échap` et retour du focus, FAQ en `<details>` natif.
- Formulaires : étiquettes reliées, `aria-invalid`, messages d'erreur explicites,
  focus placé sur le premier champ en erreur, zone de statut en `aria-live`.
- Respect de `prefers-reduced-motion` et de `prefers-contrast`.
- Fonctionne sans JavaScript (le contenu et le menu restent accessibles).

Points à contrôler manuellement avant publication : lecture avec un lecteur d'écran
(NVDA ou VoiceOver), zoom navigateur à 200 %, et navigation clavier de bout en bout.

---

## 8. Performances

Mesures réelles sur la version actuelle (serveur local, cache vidé, 1440 × 900) :

| Indicateur | Valeur |
|---|---|
| Requêtes au premier chargement | 10 |
| Poids total | ≈ 219 Ko (dont 51 Ko de HTML) |
| `load` | ≈ 200 ms |
| LCP (plus grand élément peint) | ≈ 250–350 ms |
| Débordement horizontal | aucun, de 320 px à 1920 px |

Leviers déjà appliqués : aucune dépendance externe, polices auto-hébergées et préchargées,
image en WebP avec `srcset`, dimensions intrinsèques (pas de décalage de mise en page),
CSS et JS uniques et minifiables, animations limitées à `transform`/`opacity`.

Pour aller plus loin en production : activer la compression Brotli et un cache long sur
`/assets/` côté hébergeur, et vérifier les Core Web Vitals réels dans Search Console.

---

## 9. RGPD

- **Aucun cookie**, aucun traceur, aucune mesure d'audience : pas de bandeau de
  consentement nécessaire.
- **Polices auto-hébergées** : l'adresse IP du visiteur n'est transmise à aucun tiers.
- Le formulaire ne collecte que le nécessaire, avec une case de consentement explicite
  et un lien vers la politique de confidentialité.
- La politique de confidentialité couvre : responsable de traitement, finalités, bases
  légales, durées, destinataires, transferts, droits, CNIL.
- Les mentions légales identifient l'éditeur et l'hébergeur (LCEN).

À compléter avant publication : les 52 emplacements listés dans `CONTENU-A-COMPLETER.md`,
dont le SIRET, l'hébergeur et le médiateur de la consommation.

---

## 10. Contrôle qualité

```bash
python3 _outils/verifier.py
```

Vérifie : équilibre des balises, identifiants uniques, `alt` des images, étiquettes de
formulaire, liens et ressources internes, ancres, validité du JSON-LD, un seul `h1` par
page et absence de saut de niveau de titre. Le script parcourt désormais aussi les
sous-dossiers : la version anglaise (`en/`) est contrôlée comme le reste.

Résultat actuel : **0 problème** sur les 8 pages (4 en français, 4 en anglais).

---

## 11. Limites connues

1. **Photo en 200 × 200 px** — agrandie proprement, mais un original haute résolution
   améliorerait nettement le rendu du hero.
2. **Formulaire non connecté** — comportement volontaire et explicite tant qu'aucun
   service d'envoi n'est configuré (voir section 5).
3. **Contenu à compléter** — 52 emplacements par langue (104 au total, avec la version
   anglaise), dont les tarifs et les témoignages. Aucune donnée n'a été inventée.
4. **Aucune donnée structurée de note moyenne** (`aggregateRating`) : à n'ajouter que si
   de vrais avis vérifiables existent, sinon Google peut sanctionner le site.
5. **Pas de carte interactive intégrée** — un simple lien d'itinéraire évite tout traceur
   tiers. Une carte peut être ajoutée avec consentement préalable si souhaité.

# Contenu à compléter — Lizarmonia

Ce site a été construit **sans inventer aucune donnée** : ni diplôme, ni certification,
ni tarif, ni témoignage, ni coordonnée. Tout ce qui manquait apparaît sous la forme
d'une pastille encadrée en pointillés :

> Exemple : <kbd>à compléter</kbd>

Il y a **52 emplacements** de ce type en français (répartis sur 3 pages) et **52 autres**
dans la version anglaise (`en/`), soit 104 au total. Les clés sont identiques d'une langue
à l'autre : renseigner une information, c'est la mettre à jour **dans les deux langues**.
Ce document les liste tous (les clés sont les mêmes pour `en/`).

---

## Comment procéder

1. Ouvrez le fichier HTML concerné dans un éditeur de texte (VS Code, Notepad++…).
2. Cherchez la clé indiquée, par exemple : `data-a-completer="tarif-magnetisme"`.
3. Remplacez tout l'élément `<span class="a-completer" …>…</span>` par votre texte,
   **sans garder la balise** :

   ```html
   <!-- Avant -->
   <span class="a-completer" data-a-completer="tarif-magnetisme">à compléter</span>

   <!-- Après -->
   65 €
   ```

4. Si l'information ne s'applique pas (par exemple « certifications » : vous n'en avez
   pas), supprimez la ligne entière plutôt que d'écrire « aucun ».
5. Enregistrez, rechargez la page : la pastille a disparu.

> **Règle importante** : n'indiquez que des informations exactes et vérifiables.
> En France, une mention de diplôme ou de certification inexacte peut être qualifiée de
> pratique commerciale trompeuse (article L121-2 du Code de la consommation).

---

## 1. Page d'accueil — `index.html`

### Parcours et formations (section « À propos »)

| Clé | Ce qu'il faut écrire |
|---|---|
| `formations` | Intitulés des formations réellement suivies, avec l'organisme et l'année. Ex. : « Magnétisme — École X, 2019 ». |
| `certification` | Certification ou agrément, si vous en avez un. Sinon : supprimez la ligne. |
| `experience` | Nombre d'années de pratique (ex. « 6 ans »). |
| `specialites` | Spécialités complémentaires, si applicable. Sinon : supprimez la ligne. |

### Cartes de prestations

| Clé | Ce qu'il faut écrire |
|---|---|
| `duree-magnetisme` | Durée d'une séance de magnétisme (ex. « 1 h »). |
| `tarif-magnetisme` | Tarif de la séance de magnétisme (ex. « 60 € »). |
| `duree-massage` | Durée du massage de bien-être. |
| `tarif-massage` | Tarif du massage de bien-être. |
| `duree-cartes` | Durée du tirage de cartes. |
| `tarif-cartes` | Tarif du tirage de cartes. |

### Tableau des tarifs

Les clés `-2` correspondent à la même information dans le tableau récapitulatif :
`duree-magnetisme-2`, `tarif-magnetisme-2`, `duree-massage-2`, `tarif-massage-2`,
`duree-cartes-2`, `tarif-cartes-2`, plus `tarif-combine` (séance combinée).

**Pensez à mettre les deux endroits à jour** (carte + tableau), sinon les informations
se contrediront.

| Clé | Ce qu'il faut écrire |
|---|---|
| `paiement` | Moyens de paiement acceptés (espèces, CB, virement…). |
| `annulation` | Conditions d'annulation (délai, frais éventuels). |
| `acompte` | Acompte éventuel, ou supprimez la mention. |
| `horaires` | Jours et horaires d'ouverture du cabinet. |

### Témoignages

| Clé | Ce qu'il faut écrire |
|---|---|
| `temoignage-1` / `-2` / `-3` | Le texte du témoignage, entre guillemets. |
| `temoignage-1-auteur` / `-2` / `-3` | Prénom (ou initiale) et ville. |

> Ne publiez un témoignage qu'avec **l'accord écrit** de la personne (un e-mail suffit).
> Évitez les témoignages qui promettent une guérison ou un résultat thérapeutique.
> Si vous n'avez pas encore de témoignages, supprimez les trois cartes et le paragraphe
> d'introduction de la section.

### FAQ et contact

| Clé | Ce qu'il faut écrire |
|---|---|
| `acces` | Modalités d'accès au cabinet (interphone, étage, ascenseur…). |
| `annulation-faq` | Conditions d'annulation ou de report d'un rendez-vous. |
| `telephone` | Votre numéro de téléphone. |
| `email` | Votre adresse e-mail. |
| `horaires-2` | Jours et horaires (bloc Contact). |
| `acces-2` | Accès, interphone et stationnement (bloc Contact). |

Une fois le téléphone et l'e-mail renseignés, transformez-les en liens cliquables :

```html
<a href="tel:+33612345678">06 12 34 56 78</a>
<a href="mailto:contact@lizarmonia.fr">contact@lizarmonia.fr</a>
```

---

## 2. Mentions légales — `mentions-legales.html`

| Clé | Ce qu'il faut écrire |
|---|---|
| `telephone` | Numéro de téléphone professionnel. |
| `email` | Adresse e-mail de contact. |
| `statut-juridique` | Micro-entreprise, EI, EURL… selon votre situation réelle. |
| `siret` | Numéro SIRET (14 chiffres). |
| `tva` | Numéro de TVA intracommunautaire, ou « non assujetti » si vous relevez de la franchise en base. |
| `hebergeur-nom` | Nom de l'hébergeur (ex. Netlify, OVHcloud, o2switch). |
| `hebergeur-adresse` | Adresse postale de l'hébergeur. |
| `hebergeur-tel` | Téléphone de l'hébergeur. |
| `assurance` | Assureur, numéro de contrat et étendue de la couverture RC professionnelle. |
| `mediateur` | Médiateur de la consommation désigné (nom, adresse, site). Obligatoire pour les professionnels vendant à des particuliers. |

---

## 3. Politique de confidentialité — `politique-confidentialite.html`

| Clé | Ce qu'il faut écrire |
|---|---|
| `email` / `email-2` | Adresse e-mail pour l'exercice des droits RGPD. |
| `telephone` | Téléphone de contact. |
| `duree-contact` | Durée de conservation des demandes de contact (12 mois est une base courante). |
| `duree-seances` | Durée de conservation des données de suivi (3 ans après le dernier contact est une base courante). |
| `duree-logs` | Durée de conservation des journaux de l'hébergeur. |
| `hebergeur-nom` | Nom de l'hébergeur. |
| `service-formulaire` | Nom du service d'envoi du formulaire, s'il est activé (ex. Formspree). |
| `transferts` | Indiquez « Aucun transfert hors UE » ou les garanties mises en place. |

> Les durées proposées sont des recommandations, pas des obligations légales.
> Faites-les valider par un professionnel si votre activité se développe.

---

## 4. Deux points à ne pas oublier

### La photographie

Le fichier fourni mesure **200 × 200 pixels**, ce qui est très petit pour un portrait de
page d'accueil. Le site fonctionne (l'image a été agrandie proprement et s'affiche dans
une arche de 416 px de large), mais un original **d'au moins 1 200 px de large** rendrait
le résultat nettement plus net, notamment sur les écrans haute définition.

Pour remplacer la photo, voir la section « Remplacer la photo » du `README.md`.

### Les mentions de la pratique

Le site précise déjà, en plusieurs endroits, que les pratiques proposées sont des
pratiques de bien-être et ne remplacent pas un suivi médical. **Conservez ces mentions** :
elles protègent autant le public que vous.

Si vous possédez un titre réglementé (psychologue, psychothérapeute, kinésithérapeute…),
dites-le moi : la formulation devra être adaptée, car ces titres sont protégés par la loi.

---

## Vérification finale

Après avoir tout complété, assurez-vous qu'il ne reste plus aucune pastille :

```bash
grep -rc "a-completer" *.html en/*.html
```

Chaque ligne doit afficher `0`. (La chaîne `a-completer` reste présente dans le CSS et
dans le JavaScript : c'est normal, c'est le style et le repère de recherche.)

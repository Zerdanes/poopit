# Poopit

Web app iPhone pour noter ses repas et ses symptômes, et repérer ce que le ventre n'aime pas. Une goose donne des conseils.

- **Où commencer** : repas doux, assiette à composer, effets possibles de plus de 750 aliments.
- **Repas** : saisie libre avec propositions ; les aliments et les plats sont reconnus et colorés par catégorie. Un mot inconnu se classe d'un appui et reste en mémoire. Aliments et catégories s'ajoutent aussi depuis les réglages.
- **Symptômes** : un appui note l'heure, autant de fois que nécessaire.
- **Historique** : par jour, avec pastilles de couleur et export PDF.
- **Corrélations** : part des repas suivis d'un symptôme avec et sans chaque aliment, dans les 6, 24 ou 48 h.

Toutes les données restent sur le téléphone (`localStorage`). Rien n'est envoyé sur internet. Le bouton **Sauvegarder** des réglages crée un fichier à garder dans Fichiers ou iCloud.

Poopit ne remplace pas un avis médical.

## Installation sur iPhone

Ouvrir <https://zerdanes.github.io/poopit/> dans **Safari** → bouton Partager → **« Sur l'écran d'accueil »**. Toujours noter depuis l'icône : le stockage de l'app installée est séparé de celui de Safari.

## Développement

HTML, CSS et JavaScript, sans dépendance ni compilation. GitHub Pages publie la racine de la branche `main`.

```
npm test                      # tests de la logique
python -m http.server 8000    # puis http://localhost:8000
```

| Fichier | Rôle |
| --- | --- |
| `js/data.js` | catégories, aliments, plats décomposés, repas doux |
| `js/tips.js` | conseil propre à chaque aliment |
| `js/texts.js` | phrases de la goose et conseils généraux |
| `js/detect.js` | reconnaissance des aliments dans un texte |
| `js/stats.js` | rapprochements aliments / symptômes |
| `js/store.js` | enregistrement, sauvegarde et restauration |
| `js/pdf.js`, `js/report.js` | création du PDF |
| `js/views.js`, `js/sheets.js` | pages et panneaux |
| `sw.js` | fonctionnement hors ligne (y ajouter tout nouveau fichier) |

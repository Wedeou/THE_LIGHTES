# Le Gourmet - Site Restaurant (minimal)

Ce petit projet fournit une version statique et minimaliste d'un site web pour un restaurant, construit avec HTML, CSS et Vue 3 via CDN.

Structure:

- index.html - page unique (SPA simple pilotée par Vue)
- assets/styles.css - styles
- assets/app.js - application Vue (setup)
- assets/images/* - images SVG placeholders

Comment ouvrir:

1. Ouvrez `index.html` dans votre navigateur (double-clic ou glisser-déposer). Aucun serveur requis.

Personnalisation:

- Remplacez les SVG dans `assets/images/` par vos photos (conserver ou adapter les noms) et ajustez les textes dans `assets/app.js`.
- Pour production, ouvrez un petit serveur (ex: `npx http-server` ou `python -m http.server`) si besoin de fetchs.

Fonctionnalités incluses (simulation):

- Page d'accueil avec types de cuisine
- Page Menu avec onglets (petit-déjeuner, dîner, boissons, spécialités)
- Page À propos
- Formulaires Contact & Réservation (simulation, sans backend)
- Footer avec infos de contact

Licence: MIT

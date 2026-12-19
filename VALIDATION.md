# Validation technique — 18 décembre 2026

- `npm run build` : OK (compilation TypeScript et bundle Vite de production).
- Contrôle sur Chromium headless, version de production : largeurs 320, 390, 768, 1 440 px, sans débordement horizontal.
- Images visibles : chargement et décodage contrôlés ; aucune requête échouée ni erreur JavaScript détectée sur les pages testées.
- Menu mobile : ouverture, navigation et fermeture vérifiées.
- Galerie : filtre Créations, ouverture de l’aperçu, navigation au clavier et fermeture Échap vérifiées.
- Français/anglais : bascule et attribut `lang` vérifiés.
- Aperçus de l’accueil : dossier `apercus/`.

Les vérifications n’incluent pas tous les appareils ou navigateurs physiques (notamment Safari iOS) ni un test de réception d’e-mail. Les boutons e-mail et téléphone utilisent les applications du visiteur. Aucune mise en ligne n’a été effectuée.

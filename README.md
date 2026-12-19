# Portfolio — Mamy Hana Soumah

Portfolio mobile-first en React 19, TypeScript et Vite, conçu pour présenter les activités de Mamy Hana Soumah sans inventer de réalisations, de chiffres ni de partenariats. L’interface est en français et en anglais.

## 1. Lancement dans Visual Studio Code

1. Décompresser le ZIP, puis ouvrir le dossier `portfolio-hana` dans VS Code.
2. Installer Node.js 22.12+ (ou 24 LTS) si nécessaire.
3. Ouvrir le terminal intégré et exécuter :

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Sur macOS/Linux, remplacer `Copy-Item .env.example .env.local` par `cp .env.example .env.local`.

Ouvrir l’adresse HTTP affichée par Vite, généralement `http://localhost:5173`.

## 2. Personnalisation

- `src/data.ts` : profil, parcours, projets, compétences, formations, langues, légendes des images. Les textes français et anglais sont centralisés sous forme `{fr,en}`.
- `src/App.tsx` : structure, composants et interactions.
- `src/styles.css` : charte visuelle, responsive mobile-first, typographie et animations.
- `src/imageWidths.ts` : dimensions réelles des images adaptatives.
- `public/images/` : images WebP en deux formats. Modifier les noms dans les données si vous changez les images.
- `.env.local` : coordonnées et paramètres publics, chargés par Vite. Une valeur vide pour email ou téléphone masque le moyen de contact correspondant. Redémarrer Vite après toute modification.
- `resources/` : CV original, inclus dans la compilation. Les coordonnées par défaut proviennent du CV transmis ; les valider avant publication.

La charte bleu électrique / encre / ivoire est une proposition originale adaptée à la communication sportive. Les boutons, cartes, étiquettes et champs utilisent une géométrie asymétrique inspirée de `8px 0 8px 0`.

### Télécharger le CV

Le bouton utilise le fichier Word de resources/. VITE_SHOW_CV=false masque les liens mais le document reste inclus dans le site.

### Contact

Les boutons utilisent des liens `mailto:` et `tel:` : aucun message n'est envoyé automatiquement, aucun service externe n’est requis. Le bouton de copie fonctionne en HTTPS et sur localhost lorsque le navigateur autorise l’accès au presse-papiers. Aucun système de stockage de messages et aucune collecte de données n’ont été ajoutés.

## 3. Vérifier la version de production

```bash
npm run typecheck
npm run build
npm run preview
```

Le résultat est généré dans `dist/`. Il s’agit d’un site statique, sans serveur de données.

## 4. Déployer (à votre initiative)

Sur Vercel ou Netlify, importer le dossier en tant que projet Vite, commande de compilation `npm run build`, répertoire de sortie `dist`. Reconfigurer les variables `VITE_*` dans l’hébergement et définir l’URL finale via `VITE_SITE_URL`. Vérifier les métadonnées de `index.html` et définir une URL absolue pour `og:image` et une URL canonique dans le HTML pour les robots et réseaux sociaux.

Aucun déploiement n’a été effectué. Avant publication, confirmer les coordonnées du CV, les droits d’utilisation des photos et des visuels de tiers, la période exacte de 2K STUDIO et l’accord de la titulaire pour la diffusion de son image et de ses coordonnées.

## 5. Fonctionnalités

- Navigation responsive, menu mobile, accès clavier et lien d’évitement du menu.
- Bascule FR/EN mémorisée localement, aucun service de traduction requis.
- Galerie filtrable, visionneuse plein écran avec clavier et boutons.
- Images WebP optimisées, chargement différé hors écran, fontes locales.
- Prise en compte des préférences de réduction des animations.
- Coordonnées configurables, liens directs et option CV activée par défaut.

Les descriptions du CV et les légendes ont été reformulées et traduites. La période de 2K STUDIO est laissée sans année, conformément au CV. Les photographies n’ont pas reçu de dates, lieux ou noms d'événements non établis.

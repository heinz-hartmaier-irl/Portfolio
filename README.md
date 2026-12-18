# Portfolio créatif — Next.js

Portfolio personnel construit avec Next.js, React, TypeScript, Tailwind CSS et Framer Motion. L'accueil utilise une direction éditoriale / studio créatif ; les pages internes partagent la même palette, les mêmes composants et la même navigation.

## Prérequis

- Node.js 20.9 ou supérieur (Node.js 22 LTS recommandé pour le CI)
- npm

## Installation locale

```powershell
npm.cmd ci
npm.cmd run dev
```

Le site est disponible sur `http://localhost:3000`.

## Vérification avant déploiement

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

## Organisation du contenu

- `lib/content.ts` contient les données principales en français (profil, projets, compétences et chronologie).
- `lib/site-content.ts` assemble ces données et fournit les libellés / contenus traduits en anglais ainsi que la navigation localisée.
- `lib/locale.ts` et `lib/server-locale.ts` gèrent la langue choisie via le cookie `portfolio-locale`.
- La navigation principale, y compris le menu mobile, donne accès aux projets, aux créations graphiques, au profil, aux compétences, aux expériences, au CV et au contact.

Pour éviter les divergences, ne duplique pas une seconde version française dans `lib/site-content.ts` : importe les données depuis `lib/content.ts` et réserve ce fichier à la couche de traduction anglaise.

## Contact

Le formulaire ouvre l'application de messagerie par défaut avec un email prérempli. Le visiteur doit encore cliquer sur Envoyer dans son application. Il n'y a pas de serveur mail ni d'envoi automatique côté site.

## URL publique, sitemap et robots

La valeur `NEXT_PUBLIC_SITE_URL` alimente les métadonnées du site, `sitemap.xml` et `robots.txt`. Copie `.env.example` vers `.env.local` et renseigne l'adresse exacte du domaine réellement utilisé en production. Sans valeur, le projet retombe sur `http://localhost:3000`, adapté au développement local mais pas à l'indexation du site déployé.

## CV

Les routes `/api/cv` et `/api/download-cv` servent `public/cv.pdf` lorsqu'il existe. Si ce fichier est absent, elles génèrent un PDF depuis le contenu du site. Le générateur gère maintenant plusieurs pages.

## Déploiement

Le projet peut être déployé sur Vercel avec les commandes Next.js habituelles. La GitHub Action `.github/workflows/ci.yml` vérifie le typage, ESLint et le build sur les pull requests et les pushs vers `main`.

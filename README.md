# MaVoie

Application web progressive d’orientation scolaire et professionnelle, pensée pour le mobile et destinée aux jeunes filles.

MaVoie aide à découvrir ses talents et ses dons cachés, à explorer des métiers, des formations et des bourses, puis à avancer avec une feuille de route et des marraines.

Les données personnelles restent dans le navigateur, via `localStorage`. Aucune base de données externe n’est nécessaire.

## Lancer en local

```bash
npm install
npm run dev
```

L’application est servie sur `http://localhost:3000`.

Dans un navigateur classique, l’accès est bloqué tant que l’application n’est pas installée. Pour une vérification d’aperçu uniquement, ouvrir `/?standalone=1`. L’espace équipe est sur `/admin`.

## Production

```bash
npm run typecheck
npm run build
npm start
```

Sur Vercel, la commande de build est `npm run build`. Aucune variable d’environnement n’est requise.

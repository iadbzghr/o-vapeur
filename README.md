# O Vapeur Casablanca

Site vitrine premium (one-page) pour **O Vapeur**, boutique de cigarettes électroniques, puffs, e-liquides et accessoires à Casablanca.

Ce n'est **pas** un site e-commerce : aucun paiement, panier ni compte. L'objectif est de maximiser les clics vers **Glovo** et les appels téléphoniques.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, export statique)
- TypeScript
- Tailwind CSS v4
- Framer Motion (animations)
- Lucide Icons

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Commande        | Description                                  |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Serveur de développement                     |
| `npm run build` | Build de production + export statique (`out/`) |
| `npm run lint`  | Lint ESLint                                  |

## Configuration

Les informations de la boutique (téléphone, liens Glovo / Google Maps / WhatsApp) sont centralisées dans [`src/lib/site.ts`](src/lib/site.ts).

L'URL canonique du site est lue depuis la variable d'environnement `NEXT_PUBLIC_SITE_URL` (défaut : `https://o-vapeur.vercel.app`). Définissez-la pour les balises SEO / Open Graph / sitemap :

```bash
NEXT_PUBLIC_SITE_URL=https://votre-domaine.com
```

## Déploiement

Le projet est configuré en **export statique** (`output: "export"`) et se déploie tel quel sur Vercel, Netlify ou tout hébergeur de fichiers statiques. Le dossier généré est `out/`.

Sur Vercel : importez le dépôt, le build se fait automatiquement (`next build`).

## SEO

- Métadonnées complètes + Open Graph + Twitter Card
- Image OG générée dynamiquement (`src/app/opengraph-image.tsx`)
- `sitemap.xml` et `robots.txt` générés
- Données structurées JSON-LD (`Store`)

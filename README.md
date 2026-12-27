# Ibadat Khana - Association Musulmane Sunnite de Plateau Caillou

Site web de l'Association Musulmane Sunnite de Plateau Caillou (AMSPC) à Saint-Paul, La Réunion.

## Technologies utilisées

- **Next.js 16** - Framework React avec App Router
- **TypeScript** - Typage statique
- **TailwindCSS** - Framework CSS utilitaire
- **shadcn/ui** - Composants UI réutilisables
- **Lucide React** - Icônes

## Structure du projet

```
ibadatkhanapc/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout principal avec Header et Footer
│   │   ├── page.tsx             # Page d'accueil
│   │   ├── madrassah/
│   │   │   └── page.tsx         # Page de la Madrassah
│   │   └── globals.css          # Styles globaux
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx       # En-tête du site
│   │   │   └── Footer.tsx       # Pied de page
│   │   └── ui/
│   │       └── button.tsx       # Composant Button
│   └── lib/
│       └── utils.ts             # Utilitaires (cn)
├── public/
│   └── images/                  # Images du site
├── tailwind.config.ts           # Configuration TailwindCSS
├── tsconfig.json                # Configuration TypeScript
└── package.json                 # Dépendances du projet
```

## Installation

1. Installer les dépendances :
```bash
pnpm install
```

2. Lancer le serveur de développement :
```bash
pnpm run dev
```

3. Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Scripts disponibles

- `pnpm run dev` - Lance le serveur de développement
- `pnpm run build` - Crée une version de production
- `pnpm start` - Lance le serveur de production
- `pnpm run lint` - Vérifie le code avec ESLint

## Pages

### Page d'accueil (/)
- Section héro avec titre et bouton de don
- Informations générales sur l'association
- Présentation de l'AMSPC
- Appel au don
- Widget Facebook (à intégrer avec EmbedSocial)

### Page La Madrassah (/madrassah)
- Présentation de l'enseignement
- Informations sur l'imam
- Horaires des cours
- Formulaire d'inscription
- Lien vers le parrainage HelloAsso

### Événements (/evenements)
- Liste des événements, puis une page par événement (descriptif et carousel de photos et vidéos)
- Les 3 derniers événements apparaissent sur l'accueil
- Contenu lu dans Google Drive (voir ci-dessous)

## Événements (Google Drive)

### Publier un événement
Dans le dossier racine Drive, créer un dossier par événement :

```
Événements du site/
└── 2026-03-20 Aïd el-Fitr/
    ├── description.txt
    ├── 01.jpg
    ├── 02.jpg
    └── 03.mp4
```

- **Nom du dossier** : `AAAA-MM-JJ Nom de l'événement`. Sans date, l'événement est accepté et trié par date de création du dossier. Renommer le dossier change l'adresse de la page.
- **Descriptif** : un fichier `.txt`, ou à défaut un Google Doc. Seul le texte brut est affiché.
- **Photos** : triées par nom de fichier, la première sert de couverture. Les autres types de fichiers sont ignorés.
- **Vidéos** : MP4 ou MOV, triées avec les photos et lues dans le lecteur Google Drive. Après le dépôt, Drive doit traiter la vidéo avant qu'elle soit lisible. Sa miniature sert de couverture si l'événement n'a pas de photo.
- **Délai** : les changements apparaissent après 10 minutes environ, lors d'une visite. Une photo supprimée peut rester en cache un jour environ.
- **Brouillons** : les préparer hors du dossier racine, car tout son contenu est public.

Les photos et vidéos sont publiques : obtenir l'accord des personnes reconnaissables, et des parents pour les enfants.

### Configuration
1. Partager le dossier racine : « Tous les utilisateurs disposant du lien », rôle Lecteur.
2. Dans Google Cloud Console, activer **Google Drive API** et créer une clé API restreinte à cette API.
3. Renseigner les variables de `.env.example` dans `.env.local` et chez l'hébergeur, puis redéployer :
   - `GOOGLE_DRIVE_API_KEY` : la clé API
   - `GOOGLE_DRIVE_EVENTS_FOLDER_ID` : la fin de l'URL du dossier racine

## Personnalisation

### Couleurs
Les couleurs du thème sont définies dans `tailwind.config.ts` :
- **gold** (#d6a70e) - Couleur principale
- **darkGray** (#161616) - Texte principal
- **lightGray** (#f6f6f6) - Arrière-plans secondaires

### Logo
Pour ajouter votre logo, placez l'image dans `public/images/` et modifiez le composant `Header.tsx`.

### Widget Facebook EmbedSocial
Pour intégrer le widget Facebook, ajoutez le code fourni par EmbedSocial dans `src/app/page.tsx` à l'emplacement indiqué.

### Google Maps
L'iframe Google Maps dans le Footer peut nécessiter une mise à jour de l'URL pour correspondre exactement à l'adresse : 14 rue Paul Ferrand, 97460 Saint Paul.

### Numéros de téléphone
Mettez à jour les numéros de téléphone du président et de l'imam dans `src/components/layout/Footer.tsx`.

## Déploiement

Le site peut être déployé sur :
- **Vercel** (recommandé pour Next.js)
- **Netlify**
- **AWS Amplify**
- Tout hébergeur supportant Node.js

Pour déployer sur Vercel :
```bash
npm install -g vercel
vercel
```

## Licence

© 2026 Association Musulmane Sunnite de Plateau Caillou. Tous droits réservés.

# Portfolio Personnel - Ouiam El Kansouli

[![Next.js](https://img.shields.io/badge/Next.js-13.5.4-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.3-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.16.4-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

Bienvenue sur mon portfolio personnel, une application web moderne et réactive développée avec Next.js 13, TypeScript, Tailwind CSS et Framer Motion. Ce projet met en valeur mes compétences, mon expérience et mes projets en tant que développeuse Full Stack.

## ✨ Fonctionnalités

- 🌓 Mode clair/sombre avec persistance
- 🚀 Chargement optimisé des images et des polices
- 📱 Design entièrement réactif
- 🎨 Animations fluides avec Framer Motion
- ⚡ Optimisation des performances (Lazy Loading, Code Splitting)
- 🔍 Référencement SEO optimisé
- 📱 PWA (Progressive Web App)
- 🔒 En-têtes de sécurité avancés

## 🛠️ Technologies utilisées

- **Framework** : Next.js 13 (App Router)
- **Langage** : TypeScript 5.2
- **Styling** : Tailwind CSS 3.3
- **Animations** : Framer Motion 10.16
- **Icônes** : React Icons
- **Validation de formulaire** : React Hook Form + Zod
- **Gestion d'état** : React Context API
- **Internationalisation** : Prise en charge multilingue (i18n)
- **Tests** : Jest, React Testing Library
- **Linting** : ESLint + Prettier

## 🚀 Démarrage rapide

### Prérequis

- Node.js 18+ et npm/yarn/pnpm
- Compte GitHub (pour l'authentification si nécessaire)

### Installation

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/votre-utilisateur/portfolio.git
   cd portfolio
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   # ou
   yarn
   # ou
   pnpm install
   ```

3. **Configurer les variables d'environnement**
   Créez un fichier `.env.local` à la racine du projet avec les variables suivantes :
   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   NEXT_PUBLIC_GA_TRACKING_ID=your-ga-tracking-id
   ```

4. **Démarrer le serveur de développement**
   ```bash
   npm run dev
   # ou
   yarn dev
   # ou
   pnpm dev
   ```

5. **Ouvrir dans le navigateur**
   Allez sur [http://localhost:3000](http://localhost:3000) pour voir le résultat.

## 📦 Scripts disponibles

- `dev` - Lance le serveur de développement
- `build` - Compile l'application pour la production
- `start` - Lance le serveur de production
- `lint` - Exécute ESLint
- `test` - Lance les tests
- `format` - Formate le code avec Prettier
- `analyze` - Analyse le bundle avec @next/bundle-analyzer

## 🎨 Personnalisation

### Couleurs

Le thème de couleur est défini dans `tailwind.config.ts`. Vous pouvez facilement le personnaliser en modifiant les couleurs dans la section `theme.extend.colors`.

### Polices

Les polices sont chargées via `next/font` pour des performances optimales. Vous pouvez les modifier dans `app/layout.tsx`.

### Animations

Les animations sont gérées par Framer Motion. Vous pouvez les ajuster dans les composants individuels.

## 📄 Structure du projet

```
my-next-app/
├── app/                    # Dossier principal de l'application
│   ├── components/         # Composants réutilisables
│   ├── styles/             # Fichiers de style globaux
│   ├── layouts/            # Layouts de l'application
│   ├── pages/              # Pages de l'application
│   ├── lib/                # Utilitaires et fonctions partagées
│   ├── public/             # Fichiers statiques
│   └── ...
├── .github/               # Fichiers de configuration GitHub
├── .husky/               # Hooks Git
├── public/               # Fichiers statiques
├── scripts/              # Scripts utilitaires
├── tests/                # Tests
├── .env.local            # Variables d'environnement (à créer)
├── next.config.js        # Configuration Next.js
├── tailwind.config.ts    # Configuration Tailwind CSS
├── tsconfig.json         # Configuration TypeScript
└── package.json          # Dépendances et scripts
```

## 🤝 Contribution

Les contributions sont les bienvenues ! Voici comment contribuer :

1. Forkez le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Poussez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Contact

- 📧 Email: votre.email@example.com
- 💼 LinkedIn: [Votre Profil LinkedIn](https://linkedin.com/in/votre-profil)
- 🐦 Twitter: [@votrecompte](https://twitter.com/votrecompte)
- 🌐 Site Web: https://votresite.com

## 🙏 Remerciements

- [Next.js](https://nextjs.org/) - Le framework React pour la production
- [Tailwind CSS](https://tailwindcss.com/) - Un framework CSS utilitaire
- [Framer Motion](https://www.framer.com/motion/) - Bibliothèque d'animations
- [React Icons](https://react-icons.github.io/react-icons/) - Icônes populaires

---

<p align="center">
  Fait avec ❤️ par Ouiam El Kansouli
</p>

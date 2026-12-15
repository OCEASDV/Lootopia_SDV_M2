# Contribuer à Lootopia

## Branches et pull requests

Partez de `develop` à jour. Utilisez une branche par changement et ajoutez la référence Jira si un ticket existe.

```bash
git switch develop
git pull --ff-only
git switch -c feature/LOOTOPIA-42-hunt-list
```

Ouvrez une pull request vers `develop`. Indiquez le besoin, le ticket associé, les vérifications effectuées et une capture pour une modification visuelle. Réservez les pull requests de `develop` vers `main` aux versions à livrer.

## Commits

Rédigez le code, les noms de branches et les messages de commit en anglais. Conservez les textes de l’interface et la documentation en français. Chaque commit couvre un changement identifiable.

Utilisez le format Conventional Commits `type(scope): description`. Le périmètre est facultatif. Un point d’exclamation avant les deux-points indique une rupture de compatibilité.

```text
feat(hunts): list available hunts
fix(api): reject invalid coordinates
docs: explain how to run Expo
```

## Code et dépendances

- Utilisez `camelCase` pour les fonctions et variables, `PascalCase` pour les composants et `UPPER_SNAKE_CASE` pour les variables d’environnement.
- Côté serveur, séparez la création du serveur de son démarrage pour tester les routes sur un port libre.
- Installez les dépendances depuis la racine avec `npm install -w backend <paquet>` ou, pour une bibliothèque Expo, depuis `frontend/` avec `npx expo install <paquet>`. Versionnez le fichier `package-lock.json` commun.
- Placez les tests de l’API dans `backend/tests/` avec le suffixe `.test.ts`.

## Vérifications

La commande `npm run check` enchaîne `npm run lint`, `npm run typecheck` et `npm test`. Pour exécuter uniquement les tests de l’API, utilisez `npm test -w backend`.

Sur GitHub, la CI vérifie les pushes vers `main`, `develop`, `feature/**`, `fix/**` et `chore/**`, ainsi que les pull requests vers `develop` et `main`. Les tâches Linux exportent les bundles Web et Android. Les pull requests vers `develop` passent aussi sous Windows et macOS.

Un workflow distinct vérifie la première ligne des messages de chaque commit hors fusion dans les pull requests. Le titre de la pull request reste libre.

# Lootopia — Application mobile

## Prérequis

- Node.js 24
- npm
- Expo Go pour tester l’application sur un téléphone, ou un émulateur Android/iOS

## Installation et démarrage

Depuis la racine du dépôt, installez les dépendances puis démarrez le projet :

```bash
npm ci
npm start
```

`npm ci` installe également les polices déjà déclarées parmi les dépendances du projet. Pour ajouter une police Google Fonts, utilisez son paquet Expo depuis `frontend/` (ici, Inter est donné en exemple) :

```bash
npx expo install expo-font @expo-google-fonts/inter
```

Remplacez `inter` par le nom de la famille souhaitée et importez ensuite la police dans l’application. Pour lancer Expo directement depuis `frontend/`, exécutez :

```bash
npx expo start
```

## Tester l’application

- **Téléphone** — Connectez le téléphone et l’ordinateur au même Wi-Fi, puis scannez le QR code avec Expo Go.
- **Émulateur** — Appuyez sur `a` pour Android ou sur `i` pour iOS (macOS).

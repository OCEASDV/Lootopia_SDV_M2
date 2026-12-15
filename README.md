# Lootopia

Lootopia est un prototype de plateforme de chasses au trésor réalisé en M2 à Sup de Vinci pour le client fictif Out of Cache.

## Installation

Avec Node.js 24 et npm, exécutez `npm ci` à la racine du dépôt.

## Démarrage

Les deux applications démarrent indépendamment.

| Commande | Rôle |
| --- | --- |
| `npm run api` | Lancer le serveur Node.js |
| `npm start` | Lancer Expo pour le développement mobile |
| `npm run web` | Lancer Expo dans le navigateur |

Le [point d’entrée Expo](frontend/index.ts) ne rend aucune interface et ne contacte pas le serveur. Une page blanche est attendue.

## API

Par défaut, le serveur écoute sur `127.0.0.1:3000`. Les variables `HOST` et `PORT` permettent de changer cette adresse. [GET /health](http://127.0.0.1:3000/health) renvoie un statut HTTP 200 et le corps suivant.

```json
{ "service": "lootopia", "status": "ok" }
```

Une méthode non autorisée sur cette route renvoie 405. Une route inconnue renvoie 404. Aucune base de données ni clé externe n’est requise.

## Contribuer

Exécutez `npm run check` à la racine pour lancer ESLint, TypeScript et les tests. Consultez le [guide de contribution](CONTRIBUTING.md) pour les branches, les commits et les contrôles GitHub Actions.

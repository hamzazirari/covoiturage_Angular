# Frontend Angular — Covoiturage

Application Angular standalone destinée au backend Spring Boot du projet.

## Prérequis

- Node.js compatible avec Angular 21
- npm

## Installation et lancement

Depuis ce dossier (`frontend/`) :

```bash
npm install
npm start
```

`npm start` lance `ng serve` sur le port 4200. Le proxy est configuré dans
`angular.json` pour utiliser `proxy.conf.json`; les appels vers `/api` sont
transmis à `http://localhost:8080`. Le backend doit être démarré séparément.
Il est également possible de lancer explicitement le proxy avec
`ng serve --proxy-config proxy.conf.json`.

## Commandes Angular CLI équivalentes

Pour créer la base du projet depuis la racine du dépôt :

```bash
ng new frontend --standalone --routing --style=scss
cd frontend
ng generate component layout/header --standalone --style=scss --skip-tests
ng generate component features/trajets/components/liste-trajets --standalone --style=scss --skip-tests
ng generate component features/trajets/components/carte-trajet --standalone --style=scss --skip-tests
ng generate component features/trajets/components/detail-trajet --standalone --style=scss --skip-tests
ng generate service core/services/trajet --skip-tests
ng generate pipe shared/pipes/statut-trajet --standalone --skip-tests
```

Les fichiers de ce dépôt sont déjà générés et complétés par le squelette décrit
ci-dessous; ces commandes servent de référence pour reproduire le scaffold.

## Structure

```text
src/app/
  core/
    models/       Interfaces TypeScript
    services/     Services partagés et appels HTTP
  features/
    trajets/
      components/
        carte-trajet/
        detail-trajet/
        liste-trajets/
  layout/         En-tête commun
  shared/
    pipes/        Pipes réutilisables
```

## Choix techniques

- **Standalone** : composants, pipe et configuration sans `NgModule`.
- **Signals** : état des trajets, du chargement et des erreurs encapsulé dans
  `TrajetService`, avec des signaux en lecture seule exposés aux composants.
- **Proxy de développement** : `proxy.conf.json` redirige `/api` vers le backend
  local pour éviter les appels directs au port Spring Boot depuis le navigateur.

Les modèles définissent la forme souhaitée côté interface. Il faudra les ajuster
ou ajouter une adaptation si les réponses DTO du backend diffèrent.

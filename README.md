# Pokedex — TD Individuel Angular

**Nom et prénom :** MONTHE ELAKE Leroy Salomon

## Description du projet

Application Angular consommant l'API publique **PokeAPI** pour afficher une liste de Pokémon sous forme de cartes, avec une recherche en direct par nom. Une page de détail (bonus) permet de cliquer sur un Pokémon pour voir ses statistiques de base, son image et ses types, via le routage Angular.

Le projet respecte une architecture en trois couches :
- **Service** (`pokemon.ts`) — seul point d'appel à l'API via `HttpClient`
- **Composants** (`pokemon-list`, `pokemon-card`, `pokemon-detail`) — affichage uniquement
- **Modèle** (`pokemon.model.ts`) — typage TypeScript des données utilisées

## Installation et lancement

```bash
npm install
ng serve
```

Puis ouvrir [http://localhost:4200](http://localhost:4200) dans le navigateur.

## Fonctionnalités

### Obligatoires
- Récupération de la liste des Pokémon (`/pokemon?limit=20`) via un service Angular dédié
- Affichage sous forme de cartes (un composant `PokemonCard` réutilisable) avec image
- Recherche par nom, filtrage en direct pendant la saisie
- Architecture propre : service / composants / modèle strictement séparés, aucun `any`

### Bonus
- Page de détail par Pokémon (`/pokemon/:id`) via Angular Router et `ActivatedRoute`
- Indicateur de chargement pendant les appels API
- Gestion d'une erreur réseau avec message affiché à l'utilisateur

## Choix techniques et difficultés rencontrées

- **Images sans appel API supplémentaire** : l'endpoint liste ne renvoie qu'un nom et une URL par Pokémon. L'identifiant est extrait directement du dernier segment de cette URL, puis utilisé pour construire l'URL du sprite sur le dépôt GitHub officiel de PokeAPI (`raw.githubusercontent.com/PokeAPI/sprites`), évitant ainsi 20 requêtes détaillées superflues.

- **Recherche en direct avec RxJS** : utilisation d'un `Subject` combiné à `debounceTime(300)` et `distinctUntilChanged()` pour limiter les recalculs de la liste filtrée pendant la frappe de l'utilisateur.
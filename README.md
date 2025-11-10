# Projet GraphQL Todos & Users

Ce projet est une API GraphQL construite avec Node.js, TypeScript, Apollo Server et MongoDB. Elle permet de gérer des utilisateurs (`User`) et des tâches (`Todo`) à travers un schéma GraphQL typé et des résolveurs robustes.

## Fonctionnalités

- **CRUD Tâches (Todos) :**
  - Créer, lire, mettre à jour et supprimer des tâches.
  - Chaque tâche appartient à un utilisateur.

- **CRUD Utilisateurs (Users) :**
  - Créer, lire, mettre à jour et supprimer des utilisateurs.
  - Un utilisateur peut avoir plusieurs tâches associées.

## Démarrage rapide

1. **Installation des dépendances**

```bash
npm install
```

2. **Configuration**

Créer un fichier `.env` à la racine du projet avec les variables suivantes :
```
MONGO_URI=your_mongo_connection_string
DB_NAME=your_db_name
PORT=4000
```

3. **Lancer le serveur**

```bash
npm start
```

Le serveur sera disponible par défaut sur le port 4000.

## Structure du schéma GraphQL

### Types principaux

- **User**
  - id
  - login
  - firstName
  - lastName
  - todos

- **Todo**
  - id
  - title
  - user

### Opérations disponibles

**Query**
- `users`: Liste tous les utilisateurs
- `user(id: ID!)`: Détail d’un utilisateur
- `todos`: Liste toutes les tâches
- `todo(id: ID!)`: Détail d’une tâche

**Mutation**
- `addUser(user: UserInput!)`: Ajouter un utilisateur
- `updateUser(id: ID!, user: EditUserInput!)`: Modifier un utilisateur
- `deleteUser(id: ID!)`: Supprimer un utilisateur
- `addTodo(todo: TodoInput!)`: Ajouter une tâche
- `updateTodo(id: ID!, todo: EditTodoInput!)`: Modifier une tâche
- `deleteTodo(id: ID!)`: Supprimer une tâche

## Modèles de données (MongoDB Mongoose)

- `User`: login, firstName, lastName
- `Todo`: title, user (référence à User)

## Technologies utilisées

- Node.js
- TypeScript
- Apollo Server (GraphQL)
- Mongoose (MongoDB)
- dotenv

---

> Ce projet offre une base solide pour une application de gestion de tâches multi-utilisateurs en GraphQL, facilement extensible selon vos besoins.


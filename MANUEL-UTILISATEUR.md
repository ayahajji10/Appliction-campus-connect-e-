# 👥 Manuel Utilisateur - Campus Connecté

## 📋 Table des Matières

1. [Introduction](#introduction)
2. [Inscription et Connexion](#inscription-et-connexion)
3. [Gestion des Clubs](#gestion-des-clubs)
4. [Gestion des Événements](#gestion-des-événements)
5. [Gestion du Profil](#gestion-du-profil)
6. [Notifications](#notifications)
7. [Rôles et Permissions](#rôles-et-permissions)

---

## 🎯 Introduction

**Campus Connecté** est une plateforme de gestion de la vie universitaire permettant de :
- Gérer les clubs universitaires
- Organiser des événements
- S'inscrire aux clubs et événements
- Recevoir des notifications

---

## 🔐 Inscription et Connexion

### Inscription

1. **Endpoint** : `POST /api/users/register`
2. **Données requises** :
   ```json
   {
     "email": "etudiant@universite.com",
     "password": "motdepasse123",
     "firstName": "Jean",
     "lastName": "Dupont"
   }
   ```
3. **Résultat** : Compte créé avec le rôle **USER** (étudiant) par défaut

### Connexion

1. **Endpoint** : `POST /api/users/login`
2. **Données requises** :
   ```json
   {
     "email": "etudiant@universite.com",
     "password": "motdepasse123"
   }
   ```
3. **Réponse** : Token JWT à utiliser pour les requêtes suivantes
   ```json
   {
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
     "tokenType": "Bearer",
     "role": "USER"
   }
   ```

### Utiliser le Token

Pour toutes les requêtes authentifiées, ajoutez dans les headers :
```
Authorization: Bearer <votre-token>
```

---

## 🏛️ Gestion des Clubs

### Pour les Étudiants (USER)

#### Voir tous les clubs
- **GET** `/api/clubs`
- **Headers** : `Authorization: Bearer <token>`
- **Résultat** : Liste de tous les clubs

#### Voir un club spécifique
- **GET** `/api/clubs/{id}`
- **Résultat** : Détails du club

#### S'inscrire à un club
- **POST** `/api/clubs/{clubId}/members/{userId}`
- **Résultat** : Confirmation d'inscription

#### Voir les activités d'un club
- **GET** `/api/clubs/{clubId}/activities`
- **Résultat** : Liste des activités

### Pour les Responsables de Club (CLUB)

#### Créer un club
- **POST** `/api/clubs`
- **Body** :
  ```json
  {
    "name": "Club Informatique",
    "description": "Club dédié à la programmation",
    "responsable": "Jean Dupont"
  }
  ```

#### Modifier un club
- **PUT** `/api/clubs/{id}`
- **Body** : Données à modifier

#### Ajouter une activité
- **POST** `/api/clubs/{clubId}/activities`
- **Body** : `"Atelier Java"`

### Pour les Administrateurs (ADMIN)

- Tous les droits des autres rôles
- **Supprimer un club** : `DELETE /api/clubs/{id}`

---

## 📅 Gestion des Événements

### Voir les événements

#### Tous les événements
- **GET** `/api/events`

#### Par date
- **GET** `/api/events/by-date?date=2024-12-01T10:00:00`

#### Par club
- **GET** `/api/events/by-club/{clubId}`

#### Avec informations du club (FeignClient)
- **GET** `/api/events/{id}/with-club`

### Créer un événement

- **POST** `/api/events`
- **Body** :
  ```json
  {
    "title": "Conférence sur l'IA",
    "description": "Présentation des dernières avancées",
    "eventDate": "2024-12-15T14:00:00",
    "location": "Amphithéâtre A",
    "clubId": 1,
    "organizer": "Club Informatique",
    "maxParticipants": 100
  }
  ```

### Modifier un événement

- **PUT** `/api/events/{id}`
- **Body** : Données à modifier

### Associer un événement à un club

- **PUT** `/api/events/{eventId}/club/{clubId}`

### Supprimer un événement

- **DELETE** `/api/events/{id}`

---

## 👤 Gestion du Profil

### Voir son profil

- **GET** `/api/users/{id}`
- **Headers** : `Authorization: Bearer <token>`

### Modifier son profil

- **PUT** `/api/users/{id}`
- **Body** :
  ```json
  {
    "firstName": "Nouveau Prénom",
    "lastName": "Nouveau Nom",
    "phone": "0612345678"
  }
  ```

### Changer le mot de passe

- **PUT** `/api/users/{id}`
- **Body** :
  ```json
  {
    "password": "nouveaumotdepasse"
  }
  ```

---

## 🔔 Notifications

### Recevoir une notification

Les notifications sont envoyées automatiquement lors de :
- Inscription (email de bienvenue)
- Modification de profil
- Changement de rôle

### Envoyer une notification manuelle (ADMIN)

- **POST** `/api/users/{id}/notify`
- **Body** :
  ```json
  {
    "message": "Votre événement a été approuvé",
    "type": "email",
    "subject": "Notification Campus Connecté"
  }
  ```

**Types disponibles** :
- `email` : Notification par email
- `push` : Notification push (simulé)

---

## 🔑 Rôles et Permissions

### USER (Étudiant)

**Peut** :
- ✅ Voir les clubs et événements
- ✅ S'inscrire à un club
- ✅ Modifier son propre profil
- ✅ Recevoir des notifications

**Ne peut pas** :
- ❌ Créer/modifier/supprimer des clubs
- ❌ Créer/modifier/supprimer des événements
- ❌ Modifier les rôles

### CLUB (Responsable de Club)

**Peut** :
- ✅ Tout ce qu'un USER peut faire
- ✅ Créer et modifier des clubs
- ✅ Créer et modifier des événements
- ✅ Gérer les membres de son club

**Ne peut pas** :
- ❌ Supprimer des clubs
- ❌ Modifier les rôles

### ADMIN (Administrateur)

**Peut** :
- ✅ Tout faire
- ✅ Supprimer des clubs et événements
- ✅ Modifier les rôles des utilisateurs
- ✅ Gérer tous les utilisateurs

---

## 📱 Exemples d'Utilisation

### Scénario 1 : Étudiant s'inscrit et rejoint un club

1. **Inscription**
   ```bash
   POST /api/users/register
   ```

2. **Connexion**
   ```bash
   POST /api/users/login
   # Récupérer le token
   ```

3. **Voir les clubs**
   ```bash
   GET /api/clubs
   Authorization: Bearer <token>
   ```

4. **S'inscrire à un club**
   ```bash
   POST /api/clubs/1/members/1
   Authorization: Bearer <token>
   ```

### Scénario 2 : Responsable crée un événement

1. **Connexion** (avec rôle CLUB)
2. **Créer un événement**
   ```bash
   POST /api/events
   Authorization: Bearer <token>
   {
     "title": "Atelier Spring Boot",
     "eventDate": "2024-12-20T10:00:00",
     "clubId": 1
   }
   ```

3. **Associer à un club**
   ```bash
   PUT /api/events/1/club/1
   Authorization: Bearer <token>
   ```

---

## 🔗 URLs Utiles

- **Eureka Dashboard** : http://localhost:8761
- **Gateway** : http://localhost:8080
- **Swagger Club** : http://localhost:8081/swagger-ui.html
- **Swagger Event** : http://localhost:8082/swagger-ui.html
- **Swagger User** : http://localhost:8083/swagger-ui.html

---

## ⚠️ Notes Importantes

- **Token JWT** : Expire après 24 heures (par défaut)
- **Sécurité** : Ne partagez jamais votre token
- **Mots de passe** : Utilisez des mots de passe forts
- **Rôles** : Seul un ADMIN peut modifier les rôles

---

## 🆘 Aide

En cas de problème :
1. Vérifiez que vous êtes connecté (token valide)
2. Vérifiez vos permissions (rôle)
3. Consultez les logs dans la console
4. Vérifiez la documentation Swagger







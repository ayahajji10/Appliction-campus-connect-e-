# 📚 Guide Complet - Campus Connecté

## 🏗️ Architecture Complète

### Services d'Infrastructure

1. **discovery-service** (Port 8761) - Eureka Server
2. **gateway-service** (Port 8080) - Spring Cloud Gateway
3. **config-service** (Port 8888) - Spring Cloud Config

### Services Métier

1. **club-service** (Port 8081) - Spring Data REST
2. **event-service** (Port 8082) - Spring Boot + FeignClient
3. **user-service** (Port 8083) - WebClient

---

## 🚀 Ordre de Démarrage

### 1. Infrastructure (dans l'ordre)

```bash
# Terminal 1
discovery-service → Port 8761

# Terminal 2
config-service → Port 8888

# Terminal 3
gateway-service → Port 8080
```

### 2. Services Métier (peuvent démarrer en parallèle)

```bash
# Terminal 4
club-service → Port 8081

# Terminal 5
event-service → Port 8082

# Terminal 6
user-service → Port 8083
```

---

## 📊 Fonctionnalités Implémentées

### Module Club (club-service)

- ✅ **F1** : Créer, modifier, supprimer un club
- ✅ **F2** : Lister tous les clubs
- ✅ **F3** : Inscrire un utilisateur à un club
- ✅ **F4** : Voir les activités d'un club

**Endpoints** :
- `GET /api/clubs` - Lister tous les clubs
- `POST /api/clubs` - Créer un club
- `GET /api/clubs/{id}` - Récupérer un club
- `PUT /api/clubs/{id}` - Modifier un club
- `DELETE /api/clubs/{id}` - Supprimer un club
- `POST /api/clubs/{clubId}/members/{userId}` - Inscrire un utilisateur
- `GET /api/clubs/{clubId}/activities` - Voir les activités

### Module Événement (event-service)

- ✅ **F5** : Créer, modifier, supprimer un événement
- ✅ **F6** : Lister les événements par date / club
- ✅ **F7** : Associer un événement à un club
- ✅ **F8** : Consommer les données des clubs via FeignClient

**Endpoints** :
- `GET /api/events` - Lister tous les événements
- `POST /api/events` - Créer un événement
- `GET /api/events/{id}` - Récupérer un événement
- `PUT /api/events/{id}` - Modifier un événement
- `DELETE /api/events/{id}` - Supprimer un événement
- `GET /api/events/by-date?date=...` - Événements par date
- `GET /api/events/by-club/{clubId}` - Événements d'un club
- `PUT /api/events/{eventId}/club/{clubId}` - Associer à un club
- `GET /api/events/{id}/with-club` - Événement avec infos club (FeignClient)

### Module Utilisateurs (user-service)

- ✅ **F9** : Inscription et connexion des utilisateurs
- ✅ **F10** : Gérer les rôles (étudiant / admin / club)
- ✅ **F11** : Modifier les informations d'un utilisateur
- ✅ **F12** : Envoyer des notifications (email ou push)

**Endpoints** :
- `POST /api/users/register` - Inscription
- `POST /api/users/login` - Connexion
- `GET /api/users` - Lister tous les utilisateurs
- `GET /api/users/{id}` - Récupérer un utilisateur
- `PUT /api/users/{id}` - Modifier un utilisateur
- `PUT /api/users/{id}/role` - Modifier le rôle
- `GET /api/users/by-role/{role}` - Utilisateurs par rôle
- `POST /api/users/{id}/notify` - Envoyer une notification

---

## 🗄️ Bases de Données

Chaque service possède sa propre base de données MySQL :

- **club-service** → `clubdb`
- **event-service** → `eventdb`
- **user-service** → `userdb`

### Configuration MySQL

Par défaut, la configuration utilise :
- **Host** : localhost:3306
- **Username** : root
- **Password** : root

**⚠️ Important** : Modifiez les credentials dans chaque `application.yml` selon votre configuration MySQL.

---

## 🔐 Sécurité (À Implémenter)

La sécurité avec Spring Security + JWT sera ajoutée dans une prochaine étape.

Pour l'instant, les endpoints sont accessibles sans authentification.

---

## 📝 Prochaines Étapes

1. ✅ Services métier créés
2. ⏳ Configuration des bases de données MySQL
3. ⏳ Implémentation Spring Security + JWT
4. ⏳ Tests des microservices
5. ⏳ Documentation API complète

---

## 🧪 Tests Rapides

### Tester club-service

```bash
# Créer un club
curl -X POST http://localhost:8080/api/clubs \
  -H "Content-Type: application/json" \
  -d '{"name":"Club Test","description":"Description","responsable":"Responsable"}'

# Lister les clubs
curl http://localhost:8080/api/clubs
```

### Tester event-service

```bash
# Créer un événement
curl -X POST http://localhost:8080/api/events \
  -H "Content-Type: application/json" \
  -d '{"title":"Événement Test","description":"Description","eventDate":"2024-12-01T10:00:00"}'

# Lister les événements
curl http://localhost:8080/api/events
```

### Tester user-service

```bash
# Inscription
curl -X POST http://localhost:8080/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","firstName":"John","lastName":"Doe"}'

# Connexion
curl -X POST http://localhost:8080/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

---

## 📚 Documentation

- **README.md** - Vue d'ensemble du projet
- **GUIDE-COMPLET.md** - Ce guide
- **Cahier des Charges** - Spécifications complètes







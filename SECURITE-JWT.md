# 🔐 Sécurité JWT - Implémentation

## ✅ Ce qui a été implémenté

### 1. JWT dans user-service

- ✅ **JwtUtil** : Génération et validation des tokens JWT
- ✅ **JwtAuthenticationFilter** : Filtre pour valider les tokens dans les requêtes
- ✅ **SecurityConfig** : Configuration Spring Security
- ✅ **PasswordEncoder** : Encodage BCrypt des mots de passe
- ✅ **Login retourne un token JWT** : Le endpoint `/api/users/login` génère maintenant un token

### 2. Sécurité dans les autres services

- ✅ **club-service** : Configuration Spring Security (endpoints protégés)
- ✅ **event-service** : Configuration Spring Security (endpoints protégés)

---

## 🔑 Utilisation

### 1. Inscription

```bash
POST http://localhost:8080/api/users/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "USER"
}
```

### 2. Connexion (obtenir le token)

```bash
POST http://localhost:8080/api/users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Réponse** :
```json
{
  "id": 1,
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "USER",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tokenType": "Bearer"
}
```

### 3. Utiliser le token pour les requêtes

```bash
GET http://localhost:8080/api/clubs
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 🛡️ Rôles et Autorisations

### Rôles disponibles

- **USER** : Étudiant (par défaut)
- **ADMIN** : Administrateur
- **CLUB** : Responsable de club

### Endpoints protégés

- **Public** :
  - `POST /api/users/register`
  - `POST /api/users/login`
  - `/actuator/**`

- **Authentifié requis** :
  - Tous les autres endpoints nécessitent un token JWT valide

- **ADMIN uniquement** :
  - `PUT /api/users/{id}/role` (modifier le rôle d'un utilisateur)

---

## ⚙️ Configuration

### JWT Secret

Par défaut dans `user-service/src/main/resources/application.yml` :
```yaml
jwt:
  secret: mySecretKeyForJWTTokenGenerationMustBeAtLeast256BitsLongForSecurity
  expiration: 86400000 # 24 heures
```

**⚠️ Important** : Changez le secret en production !

---

## 📝 Notes

- Les mots de passe sont maintenant encodés avec BCrypt
- Les tokens JWT expirent après 24 heures (configurable)
- Le token doit être inclus dans le header `Authorization: Bearer <token>`
- Les services club et event sont protégés mais valident le token via le gateway

---

## 🔄 Prochaines Améliorations

- [ ] Valider le token JWT dans le gateway-service
- [ ] Ajouter le refresh token
- [ ] Implémenter la révocation de tokens
- [ ] Ajouter plus de granularité dans les autorisations par rôle







# 📊 Diagrammes UML - Campus Connecté

## 1. Diagramme de Cas d'Utilisation (Use Case)

```
┌─────────────────────────────────────────────────────────────┐
│                    Campus Connecté                           │
│                  Système de Gestion                          │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  Étudiant    │    │ Responsable  │    │  Admin       │
│   (USER)     │    │   Club       │    │  (ADMIN)     │
└──────────────┘    │   (CLUB)     │    └──────────────┘
        │           └──────────────┘            │
        │                   │                   │
        └───────────────────┼───────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌─────────────────────────────────────────────────────────┐
│                    CAS D'UTILISATION                     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Module Club :                                          │
│  • S'inscrire à un club (USER)                         │
│  • Voir les clubs (USER, CLUB, ADMIN)                  │
│  • Créer un club (CLUB, ADMIN)                          │
│  • Modifier un club (CLUB, ADMIN)                       │
│  • Supprimer un club (ADMIN)                            │
│  • Voir les activités d'un club (USER, CLUB, ADMIN)     │
│                                                          │
│  Module Événement :                                     │
│  • Voir les événements (USER, CLUB, ADMIN)              │
│  • Créer un événement (CLUB, ADMIN)                     │
│  • Modifier un événement (CLUB, ADMIN)                  │
│  • Supprimer un événement (CLUB, ADMIN)                 │
│  • Associer un événement à un club (CLUB, ADMIN)        │
│  • Filtrer par date/club (USER, CLUB, ADMIN)            │
│                                                          │
│  Module Utilisateur :                                   │
│  • S'inscrire (PUBLIC)                                  │
│  • Se connecter (PUBLIC)                                │
│  • Modifier son profil (USER, CLUB, ADMIN)              │
│  • Voir les utilisateurs (ADMIN)                        │
│  • Modifier les rôles (ADMIN)                           │
│  • Recevoir des notifications (USER, CLUB, ADMIN)       │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 2. Diagramme de Classes

```
┌─────────────────────────────────────────────────────────────┐
│                        CLUB SERVICE                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────┐                                       │
│  │      Club        │                                       │
│  ├──────────────────┤                                       │
│  │ - id: Long       │                                       │
│  │ - name: String   │                                       │
│  │ - description    │                                       │
│  │ - responsable    │                                       │
│  │ - dateCreation   │                                       │
│  │ - nombreMembres  │                                       │
│  │ - activities     │                                       │
│  │ - members        │                                       │
│  ├──────────────────┤                                       │
│  │ + addMember()    │                                       │
│  │ + removeMember() │                                       │
│  │ + addActivity()  │                                       │
│  └──────────────────┘                                       │
│           │                                                  │
│           │ uses                                              │
│           ▼                                                  │
│  ┌──────────────────┐                                       │
│  │ ClubRepository   │                                       │
│  ├──────────────────┤                                       │
│  │ + findAll()      │                                       │
│  │ + findById()     │                                       │
│  │ + save()         │                                       │
│  │ + delete()       │                                       │
│  └──────────────────┘                                       │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                       EVENT SERVICE                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────┐                                       │
│  │      Event       │                                       │
│  ├──────────────────┤                                       │
│  │ - id: Long       │                                       │
│  │ - title: String  │                                       │
│  │ - description    │                                       │
│  │ - eventDate      │                                       │
│  │ - location       │                                       │
│  │ - clubId: Long   │◄───┐                                  │
│  │ - organizer      │    │                                  │
│  └──────────────────┘    │                                  │
│           │              │                                  │
│           │ uses          │                                  │
│           ▼               │                                  │
│  ┌──────────────────┐    │                                  │
│  │ EventRepository  │    │                                  │
│  └──────────────────┘    │                                  │
│           │               │                                  │
│           │               │                                  │
│           ▼               │                                  │
│  ┌──────────────────┐    │                                  │
│  │EventController   │    │                                  │
│  └──────────────────┘    │                                  │
│           │               │                                  │
│           │ uses          │                                  │
│           ▼               │                                  │
│  ┌──────────────────┐    │                                  │
│  │ClubServiceClient │────┘                                  │
│  │ (FeignClient)    │                                       │
│  └──────────────────┘                                       │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                       USER SERVICE                           │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────┐                                       │
│  │      User        │                                       │
│  ├──────────────────┤                                       │
│  │ - id: Long       │                                       │
│  │ - email: String  │                                       │
│  │ - password       │                                       │
│  │ - firstName      │                                       │
│  │ - lastName       │                                       │
│  │ - role: Role     │                                       │
│  │ - isActive       │                                       │
│  └──────────────────┘                                       │
│           │                                                  │
│           │ uses                                              │
│           ▼                                                  │
│  ┌──────────────────┐                                       │
│  │ UserRepository   │                                       │
│  └──────────────────┘                                       │
│           │                                                  │
│           │ uses                                              │
│           ▼                                                  │
│  ┌──────────────────┐                                       │
│  │UserController    │                                       │
│  └──────────────────┘                                       │
│           │                                                  │
│           │ uses                                              │
│           ▼                                                  │
│  ┌──────────────────┐    ┌──────────────────┐             │
│  │    JwtUtil       │    │NotificationService│             │
│  │                  │    │                  │             │
│  │ + generateToken()│    │ + sendEmail()    │             │
│  │ + validateToken()│    │ + sendPush()     │             │
│  └──────────────────┘    └──────────────────┘             │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Diagramme de Séquence - Inscription et Connexion

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  Client  │    │ Gateway  │    │UserService│   │   MySQL  │
└────┬─────┘    └────┬─────┘    └────┬─────┘    └────┬─────┘
     │               │               │               │
     │ POST /register│               │               │
     │──────────────>│               │               │
     │               │ POST /register│               │
     │               │──────────────>│               │
     │               │               │ Vérifier email│
     │               │               │──────────────>│
     │               │               │<──────────────│
     │               │               │ Encoder pwd   │
     │               │               │ Save user     │
     │               │               │──────────────>│
     │               │               │<──────────────│
     │               │               │ Send email    │
     │               │<──────────────│               │
     │<──────────────│               │               │
     │  201 Created  │               │               │
     │               │               │               │
     │               │               │               │
     │ POST /login   │               │               │
     │──────────────>│               │               │
     │               │ POST /login   │               │
     │               │──────────────>│               │
     │               │               │ Find by email │
     │               │               │──────────────>│
     │               │               │<──────────────│
     │               │               │ Verify pwd   │
     │               │               │ Generate JWT  │
     │               │<──────────────│               │
     │<──────────────│               │               │
     │ 200 + Token   │               │               │
```

---

## 4. Diagramme de Séquence - Créer un Événement avec FeignClient

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  Client  │    │ Gateway  │    │EventService│  │ClubService│
└────┬─────┘    └────┬─────┘    └────┬─────┘    └────┬─────┘
     │               │               │               │
     │ POST /events  │               │               │
     │ (avec token)  │               │               │
     │──────────────>│               │               │
     │               │ POST /events  │               │
     │               │──────────────>│               │
     │               │               │ Validate token│
     │               │               │               │
     │               │               │ Get club info │
     │               │               │ (FeignClient)│
     │               │               │──────────────>│
     │               │               │<──────────────│
     │               │               │               │
     │               │               │ Save event    │
     │               │               │──────────────>│
     │               │               │<──────────────│
     │               │<──────────────│               │
     │<──────────────│               │               │
     │ 201 Created   │               │               │
```

---

## 5. Diagramme d'Architecture Microservices

```
                    ┌─────────────────┐
                    │   Frontend      │
                    │  (Angular/React)│
                    └────────┬────────┘
                             │
                             │ HTTP
                             ▼
                    ┌─────────────────┐
                    │ Gateway Service │
                    │   (Port 8080)   │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│Club Service  │    │Event Service │    │User Service  │
│  (8081)      │    │  (8082)      │    │  (8083)      │
└──────┬───────┘    └──────┬───────┘    └──────┬───────┘
       │                   │                    │
       │                   │ FeignClient       │
       │                   │──────────>         │
       │                   │                    │
       └───────────────────┼────────────────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │Eureka Discovery  │
                  │   (Port 8761)    │
                  └─────────────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │ Config Service   │
                  │   (Port 8888)    │
                  └─────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  MySQL       │  │  MySQL       │  │  MySQL       │
│  ClubDB      │  │  EventDB     │  │  UserDB      │
└──────────────┘  └──────────────┘  └──────────────┘
```

---

## 6. Diagramme de Classes - Sécurité JWT

```
┌─────────────────────────────────────────────────────────┐
│                    USER SERVICE                          │
│                  (Sécurité JWT)                          │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────┐                                   │
│  │   JwtUtil        │                                   │
│  ├──────────────────┤                                   │
│  │ - secret         │                                   │
│  │ - expiration     │                                   │
│  ├──────────────────┤                                   │
│  │ + generateToken()│                                   │
│  │ + validateToken()│                                   │
│  │ + extractUsername│                                   │
│  │ + extractRole()  │                                   │
│  └──────────────────┘                                   │
│           │                                              │
│           │ used by                                       │
│           ▼                                              │
│  ┌──────────────────┐                                   │
│  │JwtAuthFilter     │                                   │
│  ├──────────────────┤                                   │
│  │ + doFilter()     │                                   │
│  └──────────────────┘                                   │
│           │                                              │
│           │                                              │
│           ▼                                              │
│  ┌──────────────────┐                                   │
│  │ SecurityConfig   │                                   │
│  ├──────────────────┤                                   │
│  │ + securityFilter │                                   │
│  │ + passwordEncoder│                                   │
│  └──────────────────┘                                   │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 📝 Notes sur les Diagrammes

Ces diagrammes représentent :
1. **Use Case** : Les interactions entre les acteurs et le système
2. **Classes** : La structure des entités et leurs relations
3. **Séquence** : Le flux d'exécution des opérations principales
4. **Architecture** : L'organisation des microservices

Pour des diagrammes visuels complets, utilisez des outils comme :
- **PlantUML** (format texte)
- **Draw.io** / **Lucidchart**
- **Visual Paradigm**







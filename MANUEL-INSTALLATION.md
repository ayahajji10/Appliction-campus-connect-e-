# 📖 Manuel d'Installation - Campus Connecté

## 📋 Table des Matières

1. [Prérequis](#prérequis)
2. [Installation des Outils](#installation-des-outils)
3. [Configuration de la Base de Données](#configuration-de-la-base-de-données)
4. [Installation du Projet](#installation-du-projet)
5. [Configuration](#configuration)
6. [Démarrage](#démarrage)
7. [Vérification](#vérification)
8. [Dépannage](#dépannage)

---

## 🔧 Prérequis

### Logiciels Requis

- **Java 17** ou supérieur
- **Maven 3.6+** (ou utilisez le Maven Wrapper inclus)
- **MySQL 8.0+**
- **IntelliJ IDEA** (recommandé) ou Eclipse**
- **Git** (pour cloner le projet)

### Vérification des Prérequis

```bash
# Vérifier Java
java -version
# Doit afficher : openjdk version "17.x.x" ou supérieur

# Vérifier Maven (optionnel si vous utilisez le wrapper)
mvn -version

# Vérifier MySQL
mysql --version
```

---

## 💾 Installation des Outils

### 1. Installation de Java 17

#### Windows

1. Téléchargez depuis : https://adoptium.net/temurin/releases/?version=17
2. Sélectionnez : Windows, x64, JDK
3. Installez le fichier `.msi`
4. Vérifiez : `java -version`

#### Linux

```bash
sudo apt update
sudo apt install openjdk-17-jdk
java -version
```

#### Mac

```bash
brew install openjdk@17
java -version
```

---

### 2. Installation de MySQL

#### Windows

1. Téléchargez MySQL Installer : https://dev.mysql.com/downloads/installer/
2. Installez MySQL Server 8.0
3. Configurez :
   - **Port** : 3306 (par défaut)
   - **Root password** : Notez-le (par défaut : `root`)
   - **Service Windows** : Démarrage automatique

#### Linux

```bash
sudo apt update
sudo apt install mysql-server
sudo mysql_secure_installation
```

#### Mac

```bash
brew install mysql
brew services start mysql
```

---

### 3. Installation d'IntelliJ IDEA

1. Téléchargez : https://www.jetbrains.com/idea/download/
2. Installez IntelliJ IDEA Community (gratuit)
3. Ouvrez IntelliJ et configurez le JDK :
   - **File → Project Structure → Project**
   - **SDK** : Sélectionnez Java 17

---

## 🗄️ Configuration de la Base de Données

### 1. Démarrer MySQL

#### Windows
- MySQL démarre automatiquement comme service
- OU : Services → MySQL → Démarrer

#### Linux/Mac
```bash
sudo systemctl start mysql
# OU
brew services start mysql
```

### 2. Créer les Bases de Données

Les bases de données seront créées automatiquement au premier démarrage des services grâce à `createDatabaseIfNotExist=true`.

**OU** créez-les manuellement :

```sql
CREATE DATABASE IF NOT EXISTS clubdb;
CREATE DATABASE IF NOT EXISTS eventdb;
CREATE DATABASE IF NOT EXISTS userdb;
```

### 3. Vérifier la Connexion

```bash
mysql -u root -p
# Entrez le mot de passe
```

---

## 📥 Installation du Projet

### 1. Cloner ou Télécharger le Projet

```bash
git clone <url-du-repo>
cd "Application Campus Connecté"
```

### 2. Ouvrir dans IntelliJ IDEA

1. **File → Open**
2. Sélectionnez le dossier du projet
3. IntelliJ détectera automatiquement le projet Maven

### 3. Configurer Maven dans IntelliJ

1. **File → Settings → Build Tools → Maven**
2. **Maven home path** : Sélectionnez **"Bundled (Maven 3)"**
3. Cliquez **OK**

### 4. Recharger le Projet Maven

1. **Clic droit** sur `pom.xml` à la racine
2. **Maven → Reload Project**
3. Attendez que les dépendances se téléchargent

---

## ⚙️ Configuration

### 1. Configuration MySQL

Modifiez les fichiers `application.yml` de chaque service si nécessaire :

**club-service/src/main/resources/application.yml** :
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/clubdb?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
    username: root
    password: root  # Changez selon votre configuration
```

**event-service/src/main/resources/application.yml** :
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/eventdb?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
    username: root
    password: root
```

**user-service/src/main/resources/application.yml** :
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/userdb?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
    username: root
    password: root
```

### 2. Configuration JWT (Optionnel)

**user-service/src/main/resources/application.yml** :
```yaml
jwt:
  secret: votre-secret-super-securise-minimum-256-bits
  expiration: 86400000  # 24 heures en millisecondes
```

**⚠️ Important** : Changez le secret en production !

---

## 🚀 Démarrage

### Méthode 1 : IntelliJ IDEA (Recommandé)

#### Ordre de Démarrage

1. **Discovery Service**
   - Ouvrez : `discovery-service/src/main/java/com/campus/discovery/DiscoveryServiceApplication.java`
   - Cliquez sur **▶️ Run**
   - Attendez : `Started DiscoveryServiceApplication`

2. **Config Service**
   - Ouvrez : `config-service/src/main/java/com/campus/config/ConfigServiceApplication.java`
   - Cliquez sur **▶️ Run**

3. **Gateway Service**
   - Ouvrez : `gateway-service/src/main/java/com/campus/gateway/GatewayServiceApplication.java`
   - Cliquez sur **▶️ Run**

4. **Club Service**
   - Ouvrez : `club-service/src/main/java/com/campus/club/ClubServiceApplication.java`
   - Cliquez sur **▶️ Run**

5. **Event Service**
   - Ouvrez : `event-service/src/main/java/com/campus/event/EventServiceApplication.java`
   - Cliquez sur **▶️ Run**

6. **User Service**
   - Ouvrez : `user-service/src/main/java/com/campus/user/UserServiceApplication.java`
   - Cliquez sur **▶️ Run**

---

### Méthode 2 : Ligne de Commande

Si vous avez Maven installé :

```bash
# Terminal 1
cd discovery-service
mvn spring-boot:run

# Terminal 2
cd config-service
mvn spring-boot:run

# Terminal 3
cd gateway-service
mvn spring-boot:run

# Terminal 4
cd club-service
mvn spring-boot:run

# Terminal 5
cd event-service
mvn spring-boot:run

# Terminal 6
cd user-service
mvn spring-boot:run
```

---

## ✅ Vérification

### 1. Vérifier Eureka Dashboard

Ouvrez : **http://localhost:8761**

Vous devriez voir tous les services enregistrés :
- CONFIG-SERVICE
- GATEWAY-SERVICE
- CLUB-SERVICE
- EVENT-SERVICE
- USER-SERVICE

### 2. Vérifier les Services

#### Gateway
- **http://localhost:8080**

#### Swagger/OpenAPI Documentation

- **Club Service** : http://localhost:8081/swagger-ui.html
- **Event Service** : http://localhost:8082/swagger-ui.html
- **User Service** : http://localhost:8083/swagger-ui.html

### 3. Tester les APIs

#### Inscription
```bash
curl -X POST http://localhost:8080/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","firstName":"John","lastName":"Doe"}'
```

#### Connexion
```bash
curl -X POST http://localhost:8080/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

#### Lister les Clubs (avec token)
```bash
curl http://localhost:8080/api/clubs \
  -H "Authorization: Bearer <votre-token>"
```

---

## 🔍 Dépannage

### Problème : Port déjà utilisé

**Solution** :
- Fermez l'application qui utilise le port
- OU modifiez le port dans `application.yml`

### Problème : MySQL connection refused

**Solution** :
1. Vérifiez que MySQL est démarré
2. Vérifiez les credentials dans `application.yml`
3. Vérifiez que le port 3306 est accessible

### Problème : Service ne s'enregistre pas dans Eureka

**Solution** :
1. Vérifiez que discovery-service est démarré en premier
2. Attendez quelques secondes (enregistrement asynchrone)
3. Vérifiez les logs pour des erreurs

### Problème : Erreur de compilation Java 17

**Solution** :
1. **File → Project Structure → Project**
2. Vérifiez que **SDK** = Java 17
3. **Language level** = 17

### Problème : Dépendances Maven non téléchargées

**Solution** :
1. **Clic droit** sur `pom.xml` → **Maven → Reload Project**
2. **File → Invalidate Caches / Restart**

---

## 📝 Notes Importantes

- **Ordre de démarrage** : Toujours démarrer discovery-service en premier
- **MySQL** : Les bases de données sont créées automatiquement
- **JWT** : Le secret par défaut doit être changé en production
- **Ports** : Vérifiez qu'aucun autre service n'utilise les mêmes ports

---

## 🎯 Prochaines Étapes

Après l'installation :
1. Consultez le **Manuel Utilisateur** pour utiliser l'application
2. Consultez la **Documentation API** (Swagger)
3. Testez les fonctionnalités

---

## 📞 Support

Pour toute question ou problème :
- Consultez les logs dans la console IntelliJ
- Vérifiez le dashboard Eureka : http://localhost:8761
- Consultez la documentation dans le projet







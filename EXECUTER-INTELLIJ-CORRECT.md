# ✅ Comment Exécuter Correctement dans IntelliJ IDEA

## ❌ Erreur : ASMifier exécuté par erreur

Vous avez exécuté `ASMifier` au lieu du service Spring Boot. Voici comment corriger.

---

## ✅ Solution : Exécuter les Services Correctement

### Pour chaque service, suivez ces étapes :

#### 1. Discovery Service

1. **Ouvrez** le fichier :
   ```
   discovery-service/src/main/java/com/campus/discovery/DiscoveryServiceApplication.java
   ```

2. **Trouvez** la ligne avec `public static void main(String[] args) {`

3. **À gauche de cette ligne**, vous verrez une **flèche verte ▶️**

4. **Cliquez** sur cette flèche verte

5. **OU** faites un **clic droit** sur le nom de la classe `DiscoveryServiceApplication`
   - Sélectionnez **"Run 'DiscoveryServiceApplication'"**

6. ✅ Le service démarre ! Vous verrez les logs dans la console

---

#### 2. Config Service

1. **Ouvrez** : `config-service/src/main/java/com/campus/config/ConfigServiceApplication.java`
2. **Cliquez** sur **▶️ Run** à côté de `main()`

---

#### 3. Gateway Service

1. **Ouvrez** : `gateway-service/src/main/java/com/campus/gateway/GatewayServiceApplication.java`
2. **Cliquez** sur **▶️ Run** à côté de `main()`

---

#### 4. Club Service

1. **Ouvrez** : `club-service/src/main/java/com/campus/club/ClubServiceApplication.java`
2. **Cliquez** sur **▶️ Run** à côté de `main()`

---

#### 5. Event Service

1. **Ouvrez** : `event-service/src/main/java/com/campus/event/EventServiceApplication.java`
2. **Cliquez** sur **▶️ Run** à côté de `main()`

---

#### 6. User Service

1. **Ouvrez** : `user-service/src/main/java/com/campus/user/UserServiceApplication.java`
2. **Cliquez** sur **▶️ Run** à côté de `main()`

---

## 🔍 Comment Reconnaître la Bonne Classe

### ✅ BON - Classe à exécuter :

```java
@SpringBootApplication
public class DiscoveryServiceApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(DiscoveryServiceApplication.class, args);
    }
}
```

**Cette classe a** :
- L'annotation `@SpringBootApplication`
- Une méthode `main()` avec `SpringApplication.run()`
- Le nom se termine par `Application`

### ❌ MAUVAIS - Ne pas exécuter :

- Les classes qui commencent par `ASMifier`
- Les classes de test
- Les classes utilitaires

---

## 📝 Ordre de Démarrage

**Démarrez dans cet ordre** (dans des fenêtres Run séparées) :

1. ✅ **DiscoveryServiceApplication** (Port 8761)
2. ✅ **ConfigServiceApplication** (Port 8888)
3. ✅ **GatewayServiceApplication** (Port 8080)
4. ✅ **ClubServiceApplication** (Port 8081)
5. ✅ **EventServiceApplication** (Port 8082)
6. ✅ **UserServiceApplication** (Port 8083)

---

## 🎯 Vérification

### Après le démarrage, vous devriez voir dans la console :

```
Started DiscoveryServiceApplication in X.XXX seconds
```

**OU**

```
Started ConfigServiceApplication in X.XXX seconds
```

### Si vous voyez autre chose :

- ❌ "ASMifier" → Vous avez exécuté la mauvaise classe
- ❌ "Process finished" → La classe s'est terminée immédiatement
- ✅ "Started ...Application" → C'est correct !

---

## 💡 Astuce : Créer des Run Configurations

Pour éviter les erreurs, créez des configurations :

1. **Run → Edit Configurations...**
2. **+** → **Spring Boot**
3. **Name** : `Discovery Service`
4. **Main class** : `com.campus.discovery.DiscoveryServiceApplication`
5. **Module** : `discovery-service`
6. Cliquez **OK**

Répétez pour chaque service.

---

## 🚀 Ensuite

Une fois tous les services démarrés :

1. **Vérifiez Eureka** : http://localhost:8761
2. **Testez le Gateway** : http://localhost:8080
3. **Swagger** : http://localhost:8081/swagger-ui.html

---

## ⚠️ Important

- **Ne cliquez PAS** sur les classes qui ne sont pas des `*Application.java`
- **Utilisez toujours** les classes qui ont `@SpringBootApplication`
- **Vérifiez** que vous voyez "Started ...Application" dans les logs







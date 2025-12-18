# 🔨 Compiler le Projet - Générer les Classes Java

## ✅ Les Fichiers Java sont Corrects

Tous les fichiers `.java` sont bien structurés. Pour générer les fichiers `.class` compilés, vous devez **compiler le projet**.

---

## 🔨 Compiler le Projet dans IntelliJ

### Méthode 1 : Compilation Automatique

IntelliJ compile automatiquement quand vous :
1. **Sauvegardez** un fichier (`Ctrl + S`)
2. **Exécutez** un service (▶️ Run)
3. **Build** le projet

### Méthode 2 : Build Manuel

1. **Build → Build Project** (ou `Ctrl + F9`)
2. IntelliJ va compiler tous les modules
3. Les fichiers `.class` seront générés dans `target/classes/`

---

## 📁 Où sont les Fichiers .class ?

Après compilation, les classes sont dans :

```
discovery-service/target/classes/com/campus/discovery/
  └── DiscoveryServiceApplication.class

club-service/target/classes/com/campus/club/
  └── ClubServiceApplication.class

event-service/target/classes/com/campus/event/
  └── EventServiceApplication.class

user-service/target/classes/com/campus/user/
  └── UserServiceApplication.class
```

---

## 🚀 Compiler et Exécuter

### Option 1 : Exécuter Directement (Recommandé)

Quand vous cliquez sur **▶️ Run** dans IntelliJ :
1. IntelliJ compile automatiquement
2. Génère les `.class`
3. Exécute le service

**Vous n'avez pas besoin de compiler manuellement !**

### Option 2 : Build puis Run

1. **Build → Build Project** (`Ctrl + F9`)
2. Attendez la fin de la compilation
3. **Puis** cliquez sur **▶️ Run**

---

## 🔍 Vérifier que la Compilation a Réussi

### Dans IntelliJ

1. **View → Tool Windows → Build** (ou `Alt + 0`)
2. Vous verrez les résultats de la compilation
3. Si tout est vert ✅, la compilation a réussi

### Vérifier les Fichiers .class

Les fichiers `.class` sont dans `target/classes/` de chaque service.

---

## ⚠️ Si la Compilation Échoue

### Erreurs Courantes

1. **"Cannot resolve symbol"**
   - **Solution** : Clic droit sur `pom.xml` → **Maven → Reload Project**

2. **"Java version mismatch"**
   - **Solution** : **File → Project Structure → Project** → SDK = Java 17

3. **"Package does not exist"**
   - **Solution** : **Build → Rebuild Project**

---

## 📝 Résumé

✅ **Les fichiers `.java` sont corrects**  
✅ **IntelliJ compile automatiquement quand vous exécutez**  
✅ **Pas besoin de compiler manuellement** - cliquez juste sur **▶️ Run**

---

## 🎯 Action Immédiate

1. **Ouvrez** `DiscoveryServiceApplication.java`
2. **Cliquez** sur **▶️ Run** à côté de `main()`
3. IntelliJ va :
   - Compiler automatiquement
   - Générer les `.class`
   - Démarrer le service

**C'est tout !** Pas besoin de compiler manuellement.







# 📦 Installer Maven Manuellement

## 📥 Vous avez téléchargé : `apache-maven-3.9.11-bin (1)`

C'est le fichier ZIP de Maven. Voici comment l'installer.

---

## ✅ Installation de Maven

### Étape 1 : Extraire le Fichier ZIP

1. **Trouvez** le fichier `apache-maven-3.9.11-bin (1).zip` (probablement dans Téléchargements)
2. **Clic droit** → **Extraire tout...**
3. **Extrayez** dans : `C:\Program Files\Apache\`
   - Le chemin final sera : `C:\Program Files\Apache\apache-maven-3.9.11`
4. Cliquez **Extraire**

---

### Étape 2 : Configurer les Variables d'Environnement

1. **Windows + R** → Tapez `sysdm.cpl` → Entrée
2. Onglet **"Avancé"**
3. Cliquez sur **"Variables d'environnement"**

#### Créer MAVEN_HOME :

4. Dans **"Variables système"**, cliquez sur **"Nouveau..."**
5. **Nom de la variable** : `MAVEN_HOME`
6. **Valeur de la variable** : `C:\Program Files\Apache\apache-maven-3.9.11`
7. Cliquez **OK**

#### Ajouter au PATH :

8. Dans **"Variables système"**, sélectionnez **"Path"**
9. Cliquez sur **"Modifier..."**
10. Cliquez sur **"Nouveau"**
11. Ajoutez : `%MAVEN_HOME%\bin`
12. Cliquez **OK** → **OK** → **OK**

---

### Étape 3 : Vérifier l'Installation

1. **Ouvrez un NOUVEAU PowerShell** (important : nouveau terminal)
2. Tapez :
   ```powershell
   mvn -version
   ```
3. Vous devriez voir :
   ```
   Apache Maven 3.9.11
   Maven home: C:\Program Files\Apache\apache-maven-3.9.11
   ```

---

## ⚠️ Important : Redémarrer le Terminal

Après avoir configuré les variables d'environnement, **fermez et rouvrez** votre terminal PowerShell pour que les changements prennent effet.

---

## 🔧 Si ça ne fonctionne pas

### Vérifier MAVEN_HOME :

```powershell
$env:MAVEN_HOME
```

Doit afficher : `C:\Program Files\Apache\apache-maven-3.9.11`

### Vérifier le PATH :

```powershell
$env:PATH -split ';' | Select-String "maven"
```

Doit contenir : `C:\Program Files\Apache\apache-maven-3.9.11\bin`

---

## 💡 Mais Attendez...

### Avec IntelliJ IDEA, vous n'avez PAS besoin d'installer Maven !

IntelliJ a Maven intégré. Il suffit de :
1. **File → Settings → Maven**
2. Sélectionner **"Bundled (Maven 3)"**
3. C'est tout !

**L'installation manuelle de Maven n'est nécessaire que si vous voulez utiliser Maven depuis le terminal.**

---

## 🎯 Pour ce Projet

**Recommandation** : Utilisez le Maven intégré d'IntelliJ. C'est plus simple et vous n'avez pas besoin de configurer les variables d'environnement.

**Mais** si vous voulez utiliser Maven depuis le terminal PowerShell, suivez les étapes ci-dessus.

---

## 📝 Résumé

1. ✅ **Extraire** `apache-maven-3.9.11-bin (1).zip` dans `C:\Program Files\Apache\`
2. ✅ **Créer** variable `MAVEN_HOME` = `C:\Program Files\Apache\apache-maven-3.9.11`
3. ✅ **Ajouter** `%MAVEN_HOME%\bin` au PATH
4. ✅ **Redémarrer** le terminal
5. ✅ **Vérifier** avec `mvn -version`

OU

✅ **Utiliser IntelliJ** avec Maven intégré (plus simple !)








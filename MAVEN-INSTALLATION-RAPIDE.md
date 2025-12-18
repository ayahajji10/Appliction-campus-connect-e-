# ⚡ Installation Rapide de Maven

## 📦 Fichier : `apache-maven-3.9.11-bin (1).zip`

---

## 🚀 Installation en 3 Étapes

### 1. Extraire

- **Clic droit** sur le fichier ZIP
- **Extraire tout...** → Dans `C:\Program Files\Apache\`
- Résultat : `C:\Program Files\Apache\apache-maven-3.9.11`

### 2. Variables d'Environnement

**Windows + R** → `sysdm.cpl` → **Avancé** → **Variables d'environnement**

- **Nouveau** → `MAVEN_HOME` = `C:\Program Files\Apache\apache-maven-3.9.11`
- **Path** → **Modifier** → **Nouveau** → `%MAVEN_HOME%\bin`
- **OK** partout

### 3. Vérifier

**Nouveau PowerShell** :
```powershell
mvn -version
```

---

## ⚠️ Important

**Redémarrez votre terminal** après avoir configuré les variables !

---

## 💡 Mais...

**Avec IntelliJ, vous n'avez PAS besoin d'installer Maven !**

**File → Settings → Maven → Bundled (Maven 3)** → C'est tout !

---

## 🎯 Pour ce Projet

**Recommandation** : Utilisez IntelliJ avec Maven intégré.

L'installation manuelle n'est nécessaire que pour utiliser Maven depuis le terminal.








# 📜 Scripts de Démarrage

Ce dossier contient des scripts batch pour Windows pour faciliter le démarrage des services.

## 🚀 Scripts Disponibles

### 1. `start-discovery.bat`
Démarre le **Discovery Service** (Eureka Server)
- Port : 8761
- **À démarrer en premier !**

### 2. `start-config.bat`
Démarre le **Config Service**
- Port : 8888
- Nécessite que discovery-service soit déjà démarré

### 3. `start-gateway.bat`
Démarre le **Gateway Service**
- Port : 8080
- Nécessite que discovery-service soit déjà démarré

### 4. `start-all.bat`
Démarre **tous les services** automatiquement
- Ouvre 3 fenêtres de terminal séparées
- Chaque service s'exécute dans sa propre fenêtre
- Démarre dans le bon ordre avec des délais

## 📝 Utilisation

### Méthode 1 : Double-clic
Double-cliquez simplement sur le script souhaité.

### Méthode 2 : Ligne de commande
```bash
cd scripts
start-discovery.bat
```

## ⚠️ Notes Importantes

1. **Ordre de démarrage** : Toujours démarrer discovery-service en premier
2. **Fenêtres multiples** : Chaque service nécessite son propre terminal
3. **Arrêt** : Utilisez `Ctrl + C` dans chaque fenêtre pour arrêter un service
4. **Vérification** : Vérifiez le dashboard Eureka sur http://localhost:8761 pour voir les services enregistrés

## 🔧 Pour Linux/Mac

Les scripts batch ne fonctionnent que sur Windows. Pour Linux/Mac, créez des scripts `.sh` similaires ou utilisez directement les commandes Maven.



<p align="center">
  <img src="logo.png" alt="FRIALDIS MAROC" height="70">
</p>

<h1 align="center">FRIALDIS MAROC – Suivi de flotte en temps réel</h1>

<p align="center">
  Application mobile de pilotage d'une flotte de transport international Maroc ↔ Espagne<br>
  <b>Tanger Med ↔ Algeciras</b> · Tracteurs · Frigos · Tôlées · Douane
</p>

<p align="center">
  <img alt="PWA" src="https://img.shields.io/badge/App-PWA%20installable-0B2545">
  <img alt="Langues" src="https://img.shields.io/badge/Langues-FR%20%7C%20ES-E8772E">
  <img alt="Plateformes" src="https://img.shields.io/badge/Android%20%7C%20iPhone-✓-1E7A44">
  <img alt="Statut" src="https://img.shields.io/badge/Statut-en%20production-1D4ED8">
</p>

---

## 🎯 Le problème

Chaque jour, le dispatch doit savoir **quels tracteurs et quelles semi-remorques sont disponibles**, où ils se trouvent et quand ils seront libres. Cette information demandait la relecture manuelle du fichier de planification et de nombreux échanges par messagerie.

## 💡 La solution

Un système qui lit automatiquement la planification, applique les **règles réelles du métier Maroc ↔ Espagne** (retours d'Espagne, relais, RORO, douane, mainlevée, décharge…) et restitue en temps réel la situation de toute la flotte, sur ordinateur et sur téléphone.

## 📱 Aperçu

<p align="center">
  <img src="screenshots/dashboard.png" width="200" alt="Tableau de bord">
  <img src="screenshots/tracteurs.png" width="200" alt="Tracteurs">
  <img src="screenshots/remorques.png" width="200" alt="Remorques">
  <img src="screenshots/planning.png" width="200" alt="Planning">
</p>

<p align="center"><i>Captures réalisées avec des données fictives.</i></p>

## ✨ Fonctionnalités

| Module | Ce qu'il apporte |
|---|---|
| **Tableau de bord** | Répartition de toute la flotte par situation, totaux toujours égaux à l'effectif réel |
| **Tracteurs** | Situation de chaque tracteur + prévision sur 5 jours (disponible, réservé, Espagne, douane, repos…) |
| **Semi-remorques** | Frigos, tôlées, plateaux : disponibles, réservés, au port, en Espagne, en réparation |
| **Balances** | Stock disponible vs chargements prévus, alerte de manque |
| **Alertes** | Anomalies de saisie détectées automatiquement |
| **Planning** | Vision à 7 jours |
| **Bilingue** | Français / espagnol en un clic |
| **Hors ligne** | Dernières données consultables sans réseau |

## 🛠 Stack technique

- **Front-end** : application web progressive (HTML, CSS, JavaScript), installable, service worker
- **Back-end** : API Google Apps Script (JSON), accès protégé par code
- **Données** : moteur de règles métier sur Google Sheets, mis à jour en continu
- **Hébergement** : GitHub Pages

## 🗺 Feuille de route

- [x] Tableau de bord, tracteurs, remorques, alertes, planning
- [x] Application installable Android / iPhone
- [x] Version française et espagnole
- [ ] Application chauffeur : statuts par boutons, photo CMR, GPS (FR / darija / arabe)
- [ ] Assistant IA connecté à WhatsApp Business
- [ ] Prévision de la demande par client

## 👤 Auteur

**Mehdi AKALAY** – Opérations transport & automatisation des données, Tanger (Maroc)

---

<sub>© 2026 Mehdi AKALAY. Tous droits réservés. Ce code est publié uniquement pour le fonctionnement et la présentation de l'application ; aucune licence de réutilisation n'est accordée. Les données d'exploitation ne sont pas contenues dans ce dépôt.</sub>

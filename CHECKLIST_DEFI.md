# Checklist Défi RSE by Design - Numih France

## ✅ Vérification des Exigences

### 1. Le Concept : "RSE by Design" ✅
- [x] Application "Tableau de bord Patient Éco-Responsable"
- [x] Interface pour consulter RDV et documents de santé
- [x] Conçue pour consommer le moins d'énergie possible
- [x] Accessible à tous (personnes âgées, handicapées)

### 2. Fonctionnalités RSE Indispensables

#### A. Pilier Environnemental (Green IT) 🌿
- [x] **Mode "Éco" par défaut** : Application se charge en mode sombre (Dark Mode) pour économiser les écrans OLED, sans images lourdes
- [x] **Calculateur d'Empreinte Carbone** : Widget affichant en temps réel combien de CO₂ l'utilisateur économise comparé à un site classique lourd
- [x] **Mise en cache agressive** : Utilisation du LocalStorage pour ne pas recharger les données inutilement (économie de bande passante), avec compteur affiché

#### B. Pilier Social & Accessibilité (Inclusion) 🤝
- [x] **Navigation 100% au clavier** : Pas de souris nécessaire (Tab, Enter, Espace, ESC)
- [x] **Bouton pour augmenter la taille de la police** : A, A+, A++ dans la suite d'accessibilité
- [x] **Bouton pour le contraste** : Mode contraste élevé pour malvoyants
- [x] **Balises ARIA** : Tous les éléments interactifs ont des labels ARIA pour les lecteurs d'écran
- [x] **Mode "Essentiel"** : Interface ultra-simplifiée (fond blanc, bordures noires épaisses) pour personnes âgées ou peu à l'aise avec l'informatique

#### C. Pilier Éthique & Données (Privacy) 🔒
- [x] **Transparence des données** : Tooltips explicatifs sur chaque champ (Email, Téléphone, Numéro de Sécurité Sociale) expliquant pourquoi on demande l'info
  - Exemple Email : "Nous utilisons ceci uniquement pour vous envoyer la confirmation, rien d'autre"
- [x] **Droit à l'oubli** : Bouton clair "Supprimer toutes mes données locales" / "Supprimer le cache local / Oubliez-moi"

### 3. Contribution des Utilisateurs ✅
- [x] **Curseur de Responsabilité** : Slider permettant à l'utilisateur de choisir son niveau d'expérience
  - Niveau 1 : Performance max (images HD, animations)
  - Niveau 2 : Équilibré
  - Niveau 3 : Sobriété (Texte seul, noir et blanc)
- [x] **Feedback Éducatif** : Message affiché quand l'utilisateur choisit le mode "Sobriété" : "Bravo, grâce à ce choix, vous avez économisé l'équivalent d'une ampoule allumée pendant 1h."

### 4. Stack Technique ✅
- [x] **Framework léger** : Next.js 14 très optimisé avec Server Components (RSC)
- [x] **Assets SVG uniquement** : Utilisation d'icônes SVG (Lucide React) plutôt que PNG/JPG
- [x] **Pas de vidéos** : Aucune vidéo en arrière-plan

### 5. Livrables ✅
- [x] **Code propre et commenté** : Tous les fichiers sont bien structurés
- [x] **Manifeste RSE dans README.md** : Section détaillée avec justifications chiffrées
  - Exemple : "Nous avons choisi de ne pas mettre de photos de profil pour réduire le poids des pages de 40%, économisant ainsi 0.8 grammes de CO₂ par visite."
- [x] **Documentation complète** : README.md + MANIFESTE_RSE.md

## 🎯 Résumé Final

L'application est une **interface web minimaliste** (thème santé/hôpital) qui possède :
- ✅ Un curseur pour changer de mode (Performance Max / Équilibré / Sobriété)
- ✅ Affichage de statistiques d'économie d'énergie en temps réel
- ✅ Explications sur pourquoi la sobriété numérique est importante pour la santé de la planète
- ✅ Tous les 3 piliers RSE respectés (Environnemental, Social, Éthique)

## 📊 Points Clés de Conformité

1. **Mode par défaut** : Éco (niveau 2) ✅
2. **Feedback éducatif** : Message exact "Bravo, grâce à ce choix, vous avez économisé l'équivalent d'une ampoule allumée pendant 1h." ✅
3. **Transparence** : Tooltips sur Email, Téléphone, Numéro de Sécurité Sociale ✅
4. **Droit à l'oubli** : Bouton "Supprimer le cache local / Oubliez-moi" ✅
5. **Manifeste RSE** : Justifications chiffrées dans README.md ✅

---

**Status : ✅ PRÊT POUR LE DÉFI**


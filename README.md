# 📚 Learn STI

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

Plateforme éducative pour le programme **Bac Sciences de l'Informatique · STI · 2024-2025**

---

## 🌐 Live View

[https://manimanis.github.io/Learn-STI/](https://manimanis.github.io/Learn-STI/)

## 📂 Repository

[https://github.com/manimanis/Learn-STI](https://github.com/manimanis/Learn-STI)

---

## 📚 Contenu

La plateforme contient des annexes et ressources organisées par matière :

### Matières disponibles
| Matière | Cours | Fiche de résumé |
|---------|-------|-----------------|
| **Introduction** | [00-introduction.html](00-introduction.html) | — |
| **HTML5** | [01-html5.html](01-html5.html) | [01-html5-fiche.html](01-html5-fiche.html) |
| **CSS3** | [02-css3.html](02-css3.html) | [02-css3-fiche.html](02-css3-fiche.html) |
| **JavaScript** | [03-javascript.html](03-javascript.html) | [03-javascript-fiche.html](03-javascript-fiche.html) |
| **SQL** | [04-sql.html](04-sql.html) | [04-sql-fiche.html](04-sql-fiche.html) |
| **PHP** | [05-php.html](05-php.html) | [05-php-fiche.html](05-php-fiche.html) |
| **Projets** | [06-projets.html](06-projets.html) | — |

### Structure des fichiers

```
📁 Learn-STI/
├── 📄 index.html                 # Page d'accueil
├── 📄 *.html                     # Cours et fiches de résumé
├── 📁 css/
│   └── styles.css                # Feuille de style principale (effets de verre, animations, néon)
├── 📁 js/
│   ├── 01-html5.js               # Scripts HTML5
│   ├── 02-css3.js                # Scripts CSS3
│   ├── 03-javascript.js          # Scripts JavaScript
│   ├── 04-sql.js                 # Scripts SQL
│   ├── 05-php.js                 # Scripts PHP
│   ├── 06-projets.js             # Scripts Projets
│   ├── html-rappel.js            # Fiche de résumé HTML
│   ├── css-rappel.js             # Fiche de résumé CSS
│   ├── js-rappel.js              # Fiche de résumé JavaScript
│   ├── controles.js              # Contrôles interactifs et évaluation
│   ├── components.js             # Custom Elements (<site-lab>, <site-mini-lab>, etc.)
│   └── theme-manager.js          # Gestionnaire de thème
├── 📁 images/
│   ├── html-5.svg
│   ├── css-3.svg
│   ├── js.svg
│   ├── database.svg
│   └── php.svg
├── 📄 combine-css.js             # Utilitaire CSS
├── 📄 compare_css.py             # Comparateur CSS (Python)
├── 📄 cssfiles.py                # Gestionnaire fichiers CSS (Python)
├── 📄 README.md
└── 📄 .gitignore
```

---

## 🚀 Fonctionnalités

- 🧬 **Composants Web Personnalisés** — Refactorisation des éditeurs interactifs via `<site-lab>` et `<site-mini-lab>` pour un code HTML épuré et modulaire.
- 🔒 **Isolation par Iframe** — Le code saisi par l'élève s'exécute dans une `<iframe>` isolée recréée à chaque exécution, éliminant les erreurs de redéclaration de variables (`SyntaxError: redeclaration of let`).
- 📝 **Préservation du Code Source** — Stockage sécurisé des codes de départ via `<script type="text/plain">`, prévenant toute corruption des opérateurs de comparaison (`<`, `>`) par l'analyseur HTML natif.
- 🎨 **Rich Aesthetics & Thème Sombre** — Design premium avec effet verre (glassmorphism), contours lumineux colorés interactifs (hover néon) personnalisés par technologie, et gestionnaire de thème clair/sombre.
- 📊 **Tableau de Jauges & Niveaux** — Calcul intelligent de progression avec attribution de badge de statut (de *Nouveau* à *Maître du STI*).
- 🎬 **Animations Cascade (Staggered)** — Effet de fondu et glissement en cascade au chargement des cartes de la page d'accueil.
- 💾 **Persistance Robuste de Progression** — Suivi de l'avancement sauvegardé localement par fichier, préservé lors de la navigation d'un cours à l'autre.

---

## 🛠️ Installation locale

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/manimanis/Learn-STI.git
   ```

2. **Ouvrir dans un navigateur**
   ```bash
   cd Learn-STI
   start index.html        # Windows
   # ou
   open index.html         # macOS
   # ou
   xdg-open index.html     # Linux
   ```

3. **(Optionnel) Servir avec un serveur local** (recommandé pour certaines fonctionnalités)
   ```bash
   # Avec Python
   python -m http.server 8000
   # ou avec Node.js
   npx serve .
   ```

Aucune dépendance ou installation supplémentaire n'est requise.

---

## 🎯 Objectif

Ce projet a été créé pour fournir un accès centralisé à toutes les annexes du programme **Sciences de l'Informatique (STI)**, facilitant l'apprentissage et la révision des étudiants. Il regroupe cours, fiches de résumé, et ressources pratiques dans une interface unique et accessible.

---

## 👥 Équipe

| Rôle | Nom |
|------|-----|
| **Professeurs** | Mme Moslah & M. Mani |
| **Développement** | Ben Hariz & Mani |

### Contributeurs

- [**yousri25**](https://github.com/yousri25) — Version originale
- [**manimanis**](https://github.com/manimanis) — Version modifiée et améliorée

---

## 📄 Licence

Ce projet est sous licence MIT — voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

<p align="center">
  <em>Plateforme éducative dédiée aux étudiants de STI</em> 📖✨
</p>
/**
 * Theme Manager - Applique automatiquement le thème selon la page
 */

(function() {
  'use strict';

  // Mapping des pages vers les thèmes
  const themeMap = {
    '01-html5.html': 'theme-html',
    '01-html5-rappel.html': 'theme-html',
    '02-css3.html': 'theme-css',
    '02-css3-rappel.html': 'theme-css',
    '03-javascript.html': 'theme-js',
    '03-javascript-rappel.html': 'theme-js',
    '04-sql.html': 'theme-sql',
    '04-sql-rappel.html': 'theme-sql',
    '05-php.html': 'theme-php',
    '05-php-rappel.html': 'theme-php',
    '00-introduction.html': 'theme-intro',
    '06-projets.html': 'theme-projects'
  };

  // Détecter la page actuelle
  function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';
    return filename;
  }

  // Appliquer le thème
  function applyTheme() {
    const body = document.body;
    const currentPage = getCurrentPage();
    
    // Supprimer tous les thèmes existants
    Object.values(themeMap).forEach(theme => {
      body.classList.remove(theme);
    });

    // Appliquer le thème correspondant
    const themeClass = themeMap[currentPage];
    
    if (themeClass) {
      body.classList.add(themeClass);
      console.log(`Theme applied: ${themeClass} for page: ${currentPage}`);
    } else {
      // Thème par défaut pour index.html
      body.classList.add('theme-intro');
      console.log(`Default theme applied for: ${currentPage}`);
    }
  }

  // Appliquer le thème au chargement de la page
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyTheme);
  } else {
    applyTheme();
  }

  // Appliquer le thème lors de la navigation (pour les SPA)
  window.addEventListener('popstate', applyTheme);

})();
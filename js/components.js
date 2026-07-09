// Footer custom component
class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer>
        Learn STI &nbsp;·&nbsp; Annexe 2024-2025 &nbsp;·&nbsp; Bac Sciences de l'informatique &nbsp;·&nbsp; Ben Hariz | Mani
      </footer>
    `;
  }
}
customElements.define('site-footer', SiteFooter);

class SiteLab extends HTMLElement {
  connectedCallback() {
    // 1. Get attributes
    const id = this.getAttribute('id') || 'lab-' + Math.random().toString(36).substr(2, 9);
    const title = this.getAttribute('title') || 'Laboratoire';
    const badge = this.getAttribute('badge') || '';
    const editorLabel = this.getAttribute('editor-label') || 'Écris ton code ici';
    const previewLabel = this.getAttribute('preview-label') || 'Rendu';
    const runHint = this.getAttribute('run-hint') || 'Clique sur Run pour voir le résultat';
    const height = this.getAttribute('height') || '150px';

    // 2. Read template content (supports script[type="text/plain"] to avoid HTML parsing issues, fallback to template)
    const script = this.querySelector('script[type="text/plain"]') || this.querySelector('template');
    const initialCode = script ? (script.tagName === 'SCRIPT' ? script.textContent : script.innerHTML).trim() : '';

    // 3. Render structured HTML
    this.innerHTML = `
      <div class="lab-wrap">
        <div class="lab-header">
          <div class="lab-title">${title}</div>
          ${badge ? `<div class="lab-badge">${badge}</div>` : ''}
        </div>
        <div class="lab-body">
          <div class="lab-editor">
            <div class="lab-editor-label">${editorLabel}</div>
            <textarea id="${id}-code" style="min-height:${height}"></textarea>
            <div class="lab-run">
              <button class="run-btn">▶ Run</button>
              <span class="run-hint">${runHint}</span>
            </div>
          </div>
          <div class="lab-preview">
            <div class="lab-preview-label">${previewLabel}</div>
            <div class="lab-result" id="${id}-result">
              <em style="color:#aaa;font-size:0.82rem">Clique ▶ Run</em>
            </div>
          </div>
        </div>
      </div>
    `;

    // 4. Fill textarea
    const textarea = this.querySelector(`#${id}-code`);
    textarea.value = initialCode;

    // Helper function to execute and preview code
    const updatePreview = () => {
      if (typeof window.writeToPreview === 'function') {
        const currentContainer = this.querySelector(`#${id}-result`);
        if (currentContainer) {
          window.writeToPreview(currentContainer, textarea.value);
        }
      }
    };

    // 5. Wire Run button and live preview
    const runBtn = this.querySelector('.run-btn');
    
    // Wire live preview (as input event)
    textarea.addEventListener('input', updatePreview);

    // Wire Run button click
    runBtn.addEventListener('click', updatePreview);

    // Trigger initial run
    setTimeout(updatePreview, 100);
  }
}
customElements.define('site-lab', SiteLab);

class SiteMiniLab extends HTMLElement {
  connectedCallback() {
    const id = this.getAttribute('id') || 'out-' + Math.random().toString(36).substr(2, 9);
    const placeholder = this.getAttribute('placeholder') || '';
    const previewStyle = this.getAttribute('preview-style') || '';
    const height = this.getAttribute('height') || '100px';
    const type = this.getAttribute('type') || (window.location.pathname.includes('javascript') ? 'js' : 'html');

    const script = this.querySelector('script[type="text/plain"]') || this.querySelector('template');
    const initialCode = script ? (script.tagName === 'SCRIPT' ? script.textContent : script.innerHTML).trim() : '';

    this.innerHTML = `
      <div class="lab">
        <textarea></textarea>
        <button class="run-btn">▶ Run</button>
        <iframe class="preview" id="${id}" style="border:none;width:100%;height:${height};background:transparent;"></iframe>
      </div>
    `;

    const textarea = this.querySelector('textarea');
    textarea.value = initialCode;

    const runBtn = this.querySelector('.run-btn');

    let timeout;
    const updatePreview = () => {
      clearTimeout(timeout);
      const iframe = this.querySelector('iframe');
      if (!iframe) return;

      // Recréer l'iframe à chaque écriture pour réinitialiser le contexte JS
      const newIframe = document.createElement('iframe');
      newIframe.className = 'preview';
      newIframe.id = id;
      newIframe.setAttribute('style', `border:none;width:100%;height:${height};background:transparent;`);
      iframe.parentNode.replaceChild(newIframe, iframe);

      const doc = newIframe.contentDocument || newIframe.contentWindow.document;
      const isDarkMode = document.body.classList.contains('dark-theme');

      let bodyContent = '';
      if (type === 'js') {
        bodyContent = `
          <div id="${id}">${placeholder}</div>
          <script>
            try {
              ${textarea.value}
            } catch (e) {
              const previewDiv = document.getElementById("${id}");
              if (previewDiv) {
                previewDiv.innerHTML = '<span style="color:#ff5252;font-weight:bold;">❌ Erreur : ' + e.message + '</span>';
              }
            }
          <\/script>
        `;
      } else {
        bodyContent = `
          <div id="${id}">
            ${textarea.value || placeholder}
          </div>
        `;
      }

      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html lang="fr">
        <head>
          <meta charset="UTF-8">
          <style>
            body {
              margin: 0;
              padding: 0;
              font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              font-size: 0.88rem;
              background: transparent;
              color: ${isDarkMode ? '#cbd5e1' : '#334155'};
            }
            #${id} {
              width: 100%;
              height: 100%;
              box-sizing: border-box;
              ${previewStyle}
            }
          </style>
        </head>
        <body>
          ${bodyContent}
        </body>
        </html>
      `);
      doc.close();
    };

    // Live preview on input with debounce
    textarea.addEventListener('input', () => {
      clearTimeout(timeout);
      timeout = setTimeout(updatePreview, 1000);
    });

    // Run on click
    runBtn.addEventListener('click', updatePreview);

    // Initial run
    setTimeout(updatePreview, 100);
  }
}
customElements.define('site-mini-lab', SiteMiniLab);

// Sidebar & Dark Mode logic
(function() {
  'use strict';

  // Helper to extract progress for a file
  function getProgressForPage(filename) {
    if (filename === 'index.html') return 0;
    
    // For Fiche files
    if (filename.includes('-rappel.html') || filename.includes('_rappel.html') || filename.includes('Rapel.html') ||
        filename.includes('-fiche.html') || filename.includes('_fiche.html') || filename.includes('Fiche.html')) {
      const cleanName = filename.toLowerCase()
        .replace('rapel.css', 'rappel.html')
        .replace('-rappel.html', '-fiche.html');
      return (localStorage.getItem('visited_' + cleanName) || localStorage.getItem('visited_' + cleanName.replace('-fiche.html', '-rappel.html'))) ? 100 : 0;
    }
    
    // Attempt direct load via filename key (new format)
    try {
      const dataStr = localStorage.getItem(filename);
      if (dataStr) {
        const data = JSON.parse(dataStr);
        if (data && typeof data.currentPage === 'number') {
          const total = data.totalPanels || 6;
          return Math.round(((data.currentPage + 1) / total) * 100);
        }
      }
    } catch(e) {}
    
    // Fallback: look in localStorage for key ending in filename (old format)
    const cleanFn = filename.replaceAll('/', '_').replaceAll('\\', '_');
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.endsWith(cleanFn)) {
        try {
          const data = JSON.parse(localStorage.getItem(key));
          if (data && typeof data.currentPage === 'number') {
            const total = data.totalPanels || 6;
            return Math.round(((data.currentPage + 1) / total) * 100);
          }
        } catch(e) {}
      }
    }
    return 0;
  }

  // Calculate overall global progress
  function getGlobalProgress() {
    const pages = [
      '00-introduction.html',
      '01-html5.html',
      '01-html5-fiche.html',
      '02-css3.html',
      '02-css3-fiche.html',
      '03-javascript.html',
      '03-javascript-fiche.html',
      '04-sql.html',
      '04-sql-fiche.html',
      '05-php.html',
      '05-php-fiche.html',
      '06-projets.html'
    ];
    let total = 0;
    pages.forEach(p => {
      total += getProgressForPage(p);
    });
    return Math.round(total / pages.length);
  }

  // Track current page visit
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  if (currentPage.includes('rappel') || currentPage.includes('fiche') || currentPage === '06-projets.html') {
    localStorage.setItem('visited_' + currentPage, 'true');
  }

  // Inject Sidebar and Theme Toggle HTML elements dynamically
  function injectElements() {
    // Check if already injected
    if (document.querySelector('.site-sidebar')) return;

    // Overlay
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);

    // Sidebar drawer container
    const sidebar = document.createElement('div');
    sidebar.className = 'site-sidebar';
    document.body.appendChild(sidebar);

    // Hamburger button
    const hamburger = document.createElement('button');
    hamburger.className = 'sidebar-hamburger';
    hamburger.innerHTML = '<span></span><span></span><span></span>';
    document.body.appendChild(hamburger);

    // Render Sidebar content
    function renderSidebar() {
      const introProg = getProgressForPage('00-introduction.html');
      const htmlProg = getProgressForPage('01-html5.html');
      const htmlRProg = getProgressForPage('01-html5-fiche.html');
      const cssProg = getProgressForPage('02-css3.html');
      const cssRProg = getProgressForPage('02-css3-fiche.html');
      const jsProg = getProgressForPage('03-javascript.html');
      const jsRProg = getProgressForPage('03-javascript-fiche.html');
      const sqlProg = getProgressForPage('04-sql.html');
      const sqlRProg = getProgressForPage('04-sql-fiche.html');
      const phpProg = getProgressForPage('05-php.html');
      const phpRProg = getProgressForPage('05-php-fiche.html');
      const projProg = getProgressForPage('06-projets.html');

      const isDark = document.body.classList.contains('dark-theme');

      sidebar.innerHTML = `
        <div class="sidebar-title">Learn STI Navigation</div>
        
        <div class="sidebar-menu">
          <a href="index.html" class="sidebar-item ${currentPage === 'index.html' ? 'active' : ''}">
            <span>🏠 Accueil</span>
          </a>
          
          <div class="sidebar-section-title">Général</div>
          <a href="00-introduction.html" class="sidebar-item ${currentPage === '00-introduction.html' ? 'active' : ''}">
            <span>📚 Introduction</span>
            <span class="sidebar-item-progress">${introProg}%</span>
          </a>
          <a href="06-projets.html" class="sidebar-item ${currentPage === '06-projets.html' ? 'active' : ''}">
            <span>🚀 Projets</span>
            <span class="sidebar-item-progress">${projProg}%</span>
          </a>

          <div class="sidebar-section-title">HTML5 & CSS3</div>
          <a href="01-html5.html" class="sidebar-item ${currentPage === '01-html5.html' ? 'active' : ''}">
            <span>🧡 HTML5 Cours</span>
            <span class="sidebar-item-progress">${htmlProg}%</span>
          </a>
          <a href="01-html5-fiche.html" class="sidebar-item ${currentPage === '01-html5-fiche.html' ? 'active' : ''}">
            <span>📝 HTML5 Fiche</span>
            <span class="sidebar-item-progress">${htmlRProg}%</span>
          </a>
          <a href="02-css3.html" class="sidebar-item ${currentPage === '02-css3.html' ? 'active' : ''}">
            <span>💙 CSS3 Cours</span>
            <span class="sidebar-item-progress">${cssProg}%</span>
          </a>
          <a href="02-css3-fiche.html" class="sidebar-item ${currentPage === '02-css3-fiche.html' ? 'active' : ''}">
            <span>📝 CSS3 Fiche</span>
            <span class="sidebar-item-progress">${cssRProg}%</span>
          </a>

          <div class="sidebar-section-title">Programmation & Données</div>
          <a href="03-javascript.html" class="sidebar-item ${currentPage === '03-javascript.html' ? 'active' : ''}">
            <span>💛 JavaScript Cours</span>
            <span class="sidebar-item-progress">${jsProg}%</span>
          </a>
          <a href="03-javascript-fiche.html" class="sidebar-item ${currentPage === '03-javascript-fiche.html' ? 'active' : ''}">
            <span>📝 JS Fiche</span>
            <span class="sidebar-item-progress">${jsRProg}%</span>
          </a>
          <a href="04-sql.html" class="sidebar-item ${currentPage === '04-sql.html' ? 'active' : ''}">
            <span>💚 SQL Cours</span>
            <span class="sidebar-item-progress">${sqlProg}%</span>
          </a>
          <a href="04-sql-fiche.html" class="sidebar-item ${currentPage === '04-sql-fiche.html' ? 'active' : ''}">
            <span>📝 SQL Fiche</span>
            <span class="sidebar-item-progress">${sqlRProg}%</span>
          </a>
          <a href="05-php.html" class="sidebar-item ${currentPage === '05-php.html' ? 'active' : ''}">
            <span>💜 PHP Cours</span>
            <span class="sidebar-item-progress">${phpProg}%</span>
          </a>
          <a href="05-php-fiche.html" class="sidebar-item ${currentPage === '05-php-fiche.html' ? 'active' : ''}">
            <span>📝 PHP Fiche</span>
            <span class="sidebar-item-progress">${phpRProg}%</span>
          </a>
        </div>

        <div class="theme-toggle-container">
          <span class="theme-toggle-label">Mode Sombre</span>
          <button class="theme-toggle-btn">
            ${isDark ? '☀️ Clair' : '🌙 Sombre'}
          </button>
        </div>
      `;

      // Theme toggle event listener inside sidebar
      sidebar.querySelector('.theme-toggle-btn').addEventListener('click', toggleTheme);
    }

    // Toggle Sidebar visibility
    function toggleSidebar() {
      hamburger.classList.toggle('open');
      sidebar.classList.toggle('open');
      overlay.classList.toggle('open');
      if (sidebar.classList.contains('open')) {
        renderSidebar(); // refresh progress values upon opening
      }
    }

    hamburger.addEventListener('click', toggleSidebar);
    overlay.addEventListener('click', toggleSidebar);

    // Initial render
    renderSidebar();

    // Render progress widget on home page if present
    if (currentPage === 'index.html' || currentPage === '') {
      const progressContainer = document.getElementById('home-progress-widget');
      if (progressContainer) {
        const globalProg = getGlobalProgress();
        const introProg = getProgressForPage('00-introduction.html');
        const htmlProg = getProgressForPage('01-html5.html');
        const cssProg = getProgressForPage('02-css3.html');
        const jsProg = getProgressForPage('03-javascript.html');
        const sqlProg = getProgressForPage('04-sql.html');
        const phpProg = getProgressForPage('05-php.html');

        let levelStatus = "Nouveau 🚀";
        if (globalProg > 0 && globalProg < 30) levelStatus = "Apprenti 🎓";
        else if (globalProg >= 30 && globalProg < 70) levelStatus = "Intermédiaire ⚡";
        else if (globalProg >= 70 && globalProg < 100) levelStatus = "Avancé 🔥";
        else if (globalProg === 100) levelStatus = "Maître du STI 👑";

        progressContainer.innerHTML = `
          <div class="progress-widget">
            <div class="progress-widget-header">
              <span class="progress-widget-title">Progression de l'apprentissage</span>
              <span class="progress-badge">${levelStatus}</span>
              <span class="progress-widget-value">${globalProg}%</span>
            </div>
            <div class="progress-bar-container">
              <div class="progress-bar-fill" style="width: ${globalProg}%"></div>
            </div>
            <div class="progress-widget-details">
              <div class="progress-detail-item">
                <div class="progress-detail-name">Intro</div>
                <div class="progress-detail-val">${introProg}%</div>
              </div>
              <div class="progress-detail-item">
                <div class="progress-detail-name">HTML5</div>
                <div class="progress-detail-val">${htmlProg}%</div>
              </div>
              <div class="progress-detail-item">
                <div class="progress-detail-name">CSS3</div>
                <div class="progress-detail-val">${cssProg}%</div>
              </div>
              <div class="progress-detail-item">
                <div class="progress-detail-name">JS</div>
                <div class="progress-detail-val">${jsProg}%</div>
              </div>
              <div class="progress-detail-item">
                <div class="progress-detail-name">SQL</div>
                <div class="progress-detail-val">${sqlProg}%</div>
              </div>
              <div class="progress-detail-item">
                <div class="progress-detail-name">PHP</div>
                <div class="progress-detail-val">${phpProg}%</div>
              </div>
            </div>
          </div>
        `;
      }

      // Trigger staggered animation on home page elements
      setTimeout(() => {
        const animElements = document.querySelectorAll(
          '.nav-section, .tech-card-nav, #home-progress-widget, .cta-container'
        );
        animElements.forEach((el, idx) => {
          el.classList.add('animate-fade-in');
          el.style.animationDelay = `${idx * 0.08}s`;
        });
      }, 50);
    }
    
    // Dispatch custom event to let other scripts know elements are ready (e.g. for homepage progress render)
    window.dispatchEvent(new CustomEvent('components-injected'));
  }

  // Handle Theme switching
  function initTheme() {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }

  function toggleTheme() {
    const isDark = document.body.classList.contains('dark-theme');
    if (isDark) {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    }
    // Update theme toggle buttons if they exist
    const btn = document.querySelector('.theme-toggle-btn');
    if (btn) {
      btn.innerHTML = document.body.classList.contains('dark-theme') ? '☀️ Clair' : '🌙 Sombre';
    }
  }

  // Run initial theme configuration before content load to prevent flash
  initTheme();

  // Inject elements on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectElements);
  } else {
    injectElements();
  }

  // Expose global methods
  window.learnSti = {
    getGlobalProgress: getGlobalProgress,
    getProgressForPage: getProgressForPage
  };
})();

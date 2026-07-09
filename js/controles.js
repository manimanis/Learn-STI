function getPageKey() {
  return window.location.pathname.split('/').pop() || 'index.html';
}

function loadPageData() {
  const pg = getPageKey();
  
  // Migration automatique des anciennes clés basées sur le chemin d'accès complet
  const pathKey = window.location.pathname
    .replaceAll('\\', '_')
    .replaceAll('/', '_');
  const oldData = window.localStorage.getItem(pathKey);
  if (oldData) {
    window.localStorage.setItem(pg, oldData); // Enregistrer sous le nouveau format simplifié
    window.localStorage.removeItem(pathKey);  // Nettoyer l'ancienne clé
    return JSON.parse(oldData);
  }
  
  const pageData = JSON.parse(window.localStorage.getItem(pg) || '{ "currentPage": 0 }');
  return pageData;
}

function savePageData(pageData) {
  const pg = getPageKey();
  window.localStorage.setItem(pg, JSON.stringify(pageData));
}

/**
 * Load page data from localStorage
 * @returns {Object} The page data
 */
const pageData = loadPageData();


/**
 * Initialize the navigation bar
 */
function initNavBar() {
  const navBar = document.querySelector('.progress-nav');
  const pnavItems = [...document.querySelectorAll('.pnav-item')];
  if (navBar === null || pnavItems.length === 0) return;

  // Add click event listeners to navigation items
  pnavItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      goTo(index);
    });
  });

  goTo(pageData.currentPage);
}

function initPanels() {
  const panels = [...document.querySelectorAll('.panel')];
  if (panels.length === 0) return;

  // Add click event listeners to panels
  panels.forEach((panel, panelIdx) => {
    const nextBtn = panel.querySelector('.nav-buttons button.btn-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goTo(panelIdx + 1);
      });
    }

    const prevBtn = panel.querySelector('.nav-buttons button.btn-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goTo(panelIdx - 1);
      });
    }

    const prjCodeSec = panel.querySelectorAll('.project-code-section');
    if (prjCodeSec.length > 0) {
      prjCodeSec.forEach((sec, secIdx) => {
        sec.querySelectorAll('.code-reveal').forEach((reveal, revealIdx) => {
          reveal.querySelectorAll(".code-pane").forEach((pane, paneIdx) => {
            pane.id = `code-pane-${panelIdx}-${secIdx}-${revealIdx}-${paneIdx}`;
          });

          reveal.querySelectorAll("button.code-tab-btn").forEach((btn, btnIdx) => {
            btn.addEventListener('click', () => {
              switchTab(btn, `code-pane-${panelIdx}-${secIdx}-${revealIdx}-${btnIdx}`);
            });
          });
        });
      });

      const showCodeBtn = [...panel.querySelectorAll('button.show-code-btn')];
      console.log(showCodeBtn);
      if (showCodeBtn.length > 0) {
        showCodeBtn.forEach(btn => {
          console.log(btn);
          btn.addEventListener('click', (e) => {
            toggleCode(e.target);
          });
        });
      }
    }
  });

  // Setup live preview for all inline labs
  initLivePreviews();
}

/**
 * Navigate to a specific panel
 * @param {number} n - The index of the panel to navigate to
 */
function goTo(n) {
  const panels = document.querySelectorAll('.panel');
  const pnavItems = document.querySelectorAll('.pnav-item');
  if (n < 0 || n >= panels.length) return;

  for (let i = 0; i < panels.length; i++) {
    panels[i].classList.remove('active');
    pnavItems[i].classList.remove('active');
  }

  panels[n].classList.add('active');
  pnavItems[n].classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
  pageData.currentPage = n;
  pageData.totalPanels = panels.length; // Save total panels for progress computation
  savePageData(pageData);
}

function initLivePreviews() {
  document.querySelectorAll('[onclick^="runLab"]').forEach(btn => {
    const onclickStr = btn.getAttribute('onclick');
    const match = onclickStr.match(/runLab\s*\(\s*['"]([^'"]+)['"]\s*,\s*['"]([^'"]+)['"]\s*\)/);
    if (match) {
      const textareaId = match[1];
      const resultId = match[2];
      const textarea = document.getElementById(textareaId);
      const result = document.getElementById(resultId);
      if (textarea && result) {
        // Run once initially
        runLab(textareaId, resultId);
        // On input
        if (!textarea.dataset.livePreviewSet) {
          textarea.dataset.livePreviewSet = 'true';
          textarea.addEventListener('input', () => {
            runLab(textareaId, resultId);
          });
        }
      }
    }
  });
}

function convertToIframeIfNeeded(element) {
  if (!element) return null;
  
  // Si c'est un DIV mais qu'il est détaché, on essaie de retrouver l'élément dans le DOM avec son ID (qui aura été converti en iframe)
  if (element.tagName === 'DIV' && !element.parentNode && element.id) {
    const found = document.getElementById(element.id);
    if (found) return found;
  }
  
  if (element.tagName === 'DIV') {
    if (!element.parentNode) return element; // Cas limite
    
    const iframe = document.createElement('iframe');
    if (element.id) iframe.id = element.id;
    if (element.className) iframe.className = element.className;
    if (element.getAttribute('style')) {
      iframe.setAttribute('style', element.getAttribute('style'));
    }
    iframe.style.border = 'none';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.minHeight = element.offsetHeight ? element.offsetHeight + 'px' : '150px';
    iframe.style.background = '#fff';
    
    element.parentNode.replaceChild(iframe, element);
    return iframe;
  }
  return element;
}

function writeToPreview(previewElement, content) {
  let element = convertToIframeIfNeeded(previewElement);
  if (element && element.tagName === 'IFRAME') {
    // Recréer l'iframe à chaque écriture pour réinitialiser le contexte JS et éviter les erreurs de redéclaration let/const
    const newIframe = document.createElement('iframe');
    if (element.id) newIframe.id = element.id;
    if (element.className) newIframe.className = element.className;
    if (element.getAttribute('style')) {
      newIframe.setAttribute('style', element.getAttribute('style'));
    }
    newIframe.style.border = 'none';
    newIframe.style.width = '100%';
    newIframe.style.height = '100%';
    newIframe.style.minHeight = element.style.minHeight || '150px';
    newIframe.style.background = '#fff';
    
    if (element.parentNode) {
      element.parentNode.replaceChild(newIframe, element);
    }
    element = newIframe;

    const doc = element.contentDocument || element.contentWindow.document;
    doc.open();
    doc.write('<!DOCTYPE html><html lang="fr">' + content + '</html>');
    doc.close();
    
    // Inject custom variables and default layout if parent is dark mode
    if (document.body.classList.contains('dark-theme')) {
      const iframeBody = doc.body;
      if (iframeBody && !iframeBody.style.color) {
        const hasCustomBg = content.includes('background') || content.includes('background-color') || content.includes('color:');
        if (!hasCustomBg) {
          iframeBody.style.color = '#f1f5f9';
          iframeBody.style.backgroundColor = '#111a2e';
          iframeBody.style.fontFamily = 'system-ui, sans-serif';
        }
      }
    }
  } else if (element) {
    element.innerHTML = content;
  }
  return element;
}

/**
 * 
 * @param {*} textareaId 
 * @param {*} resultId 
 * @returns 
 */
function runLab(textareaId, resultId) {
  const textarea = document.getElementById(textareaId);
  const result = document.getElementById(resultId);
  if (!textarea || !result) return;
  writeToPreview(result, textarea.value);
}

/**
 * Check if a quiz answer is correct
 * @param {string} quizId - The ID of the quiz
 * @param {HTMLElement} btn - The button that was clicked
 * @param {boolean} correct - Whether the answer is correct
 */
function checkQuiz(quizId, btn, correct) {
  const box = document.getElementById(quizId);
  if (box.dataset.answered === 'yes') return;
  box.dataset.answered = 'yes';

  const opts = box.querySelectorAll('.quiz-opt');
  opts.forEach(o => o.style.pointerEvents = 'none');

  const fb = document.getElementById(quizId + '-fb');

  if (correct) {
    btn.classList.add('correct');
    fb.textContent = '✅ Correct ! Bonne réponse.';
    fb.className = 'quiz-feedback show ok';
  } else {
    btn.classList.add('wrong');
    // highlight correct answer
    opts.forEach(o => {
      if (o.dataset.correct === 'true') o.classList.add('correct');
    });
    fb.textContent = '❌ Pas tout à fait. Regarde la bonne réponse en vert.';
    fb.className = 'quiz-feedback show ko';
  }
}

/**
 * Initialize all quizzes on the page
 */
function initQuizzes() {
  const quizzes = [...document.querySelectorAll('.quiz-box')];
  quizzes.forEach((box, idx) => {
    const quizId = "quiz" + (idx + 1);
    box.dataset.answered = 'no';
    box.id = quizId;
    const opts = [...box.querySelectorAll('.quiz-opt')];
    opts.forEach(o => {
      o.classList.remove('correct', 'wrong');
      o.addEventListener('click', (e) => {
        e.preventDefault();
        const btn = e.target;
        // check if the answer is correct
        const correct = btn.dataset.correct === 'true';
        checkQuiz(quizId, btn, correct);
      })
    });
  });
}


/**
 * Initialize all fill exercises on the page
 * 
 * @param {Array} exercises - Array of exercise objects
 */
function initFillExercises(exercises) {
  const fillExercises = [...document.querySelectorAll('.fill-ex')];
  fillExercises.forEach(ex => {
    ex.dataset.answered = 'no';
  });
  const exCount = Math.min(fillExercises.length, exercises.length);
  fillExercises.forEach((exDiv, index) => {
    if (index >= exCount) {
      return;
    }
    exDiv.id = "fill-ex-" + (index + 1);
    exDiv.querySelector('.fill-check').addEventListener('click', () => {
      checkEx(exDiv.id, exercises[index]);
    });
  });
}


/**
 * Check an exercise
 * 
 * @param {string} exId - The exercise ID
 * @param {Object} exercise - The exercise object
 */
function checkEx(exId, exercise) {
  let allOk = true;
  const exDiv = document.getElementById(exId);
  exercise.answers.forEach((a, idx) => {
    let val = exDiv.querySelector(`[data-question="${idx + 1}"]`).value.trim();
    let answer = a.expected;
    if (!a.caseSensitive) {
      val = val.toLowerCase();
      answer = answer.toLowerCase();
    }
    if (val !== answer) allOk = false;
  });
  const result = exDiv.querySelector('.fill-result');
  if (allOk) {
    result.textContent = exercise.okMessage;
    result.className = 'fill-result show ok';
  } else {
    result.textContent = exercise.koMessage;
    result.className = 'fill-result show ko';
  }
}

function runHTMLLabs(buttonClass) {
  document.querySelectorAll(buttonClass).forEach(btn => {
    // Ignorer si le bouton est dans un composant personnalisé
    if (btn.closest('site-lab') || btn.closest('site-mini-lab')) return;

    const textarea = btn.previousElementSibling;
    let preview = btn.nextElementSibling;
    if (textarea && preview) {
      // Run once initially
      preview = writeToPreview(preview, textarea.value);
      
      // Live preview on input
      textarea.addEventListener("input", () => {
        preview = writeToPreview(preview, textarea.value);
      });
      // Keep click handler
      btn.addEventListener("click", () => {
        preview = writeToPreview(preview, textarea.value);
      });
    }
  });
}

function runJSLabs(buttonClass) {
  document.querySelectorAll(buttonClass).forEach(btn => {
    // Ignorer si le bouton est dans un composant personnalisé
    if (btn.closest('site-lab') || btn.closest('site-mini-lab')) return;

    const textarea = btn.previousElementSibling;
    const preview = btn.nextElementSibling;
    if (textarea) {
      let timeout;
      textarea.addEventListener("input", () => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          try {
            if (preview) preview.textContent = "";
            eval(textarea.value);
          } catch (e) {
            if (preview) preview.textContent = "❌ Erreur : " + e.message;
          }
        }, 1000); // 1s debounce to prevent partial code evaluation errors
      });

      btn.addEventListener("click", () => {
        clearTimeout(timeout);
        try {
          eval(textarea.value);
        } catch (e) {
          if (preview) preview.textContent = "❌ Erreur : " + e.message;
        }
      });
    }
  });
}

function toggleCode(btn) {
  const reveal = btn.nextElementSibling;
  const isOpen = reveal.classList.contains('show');
  reveal.classList.toggle('show', !isOpen);
  btn.classList.toggle('show', !isOpen);
  btn.innerHTML = isOpen
    ? '▶ Voir le code — Correction <span class="btn-arrow">▼</span>'
    : '▼ Masquer le code <span class="btn-arrow" style="transform:rotate(180deg)">▼</span>';
}

function switchTab(btn, paneId) {
  // find parent code-reveal
  const reveal = btn.closest('.code-reveal');
  // deactivate all tabs and panes in this reveal
  reveal.querySelectorAll('.code-tab-btn').forEach(b => b.classList.remove('active'));
  reveal.querySelectorAll('.code-pane').forEach(p => p.classList.remove('active'));
  // activate clicked
  btn.classList.add('active');
  document.getElementById(paneId).classList.add('active');
}

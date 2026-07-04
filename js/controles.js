function loadPageData() {
  // Load page data from localStorage
  const pg = window.location.pathname
    .replaceAll('\\', '_')
    .replaceAll('/', '_');
  const pageData = JSON.parse(window.localStorage.getItem(pg) || '{ "currentPage": 0 }');
  return pageData;
}

function savePageData(pageData) {
  const pg = window.location.pathname
    .replaceAll('\\', '_')
    .replaceAll('/', '_');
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
  savePageData(pageData);
}

function runLab(textareaId, resultId) {
  document.getElementById(resultId).innerHTML =
    document.getElementById(textareaId).value;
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
    btn.addEventListener("click", () => {
      const textarea = btn.previousElementSibling;
      const preview = btn.nextElementSibling;
      preview.innerHTML = textarea.value;
    });
  });
}

function runJSLabs(buttonClass) {
  document.querySelectorAll(buttonClass).forEach(btn => {
    btn.addEventListener("click", () => {
      const textarea = btn.previousElementSibling;
      try {
        eval(textarea.value);
      } catch (e) {
        const preview = btn.nextElementSibling;
        preview.textContent = "❌ Erreur : " + e.message;
      }
    });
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

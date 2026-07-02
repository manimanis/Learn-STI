const PANELS = 7;

  function goTo(n) {
    for (let i = 0; i < PANELS; i++) {
      document.getElementById('panel-' + i).classList.remove('active');
      document.querySelectorAll('.pnav-item')[i].classList.remove('active');
    }
    document.getElementById('panel-' + n).classList.add('active');
    document.querySelectorAll('.pnav-item')[n].classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function runLab(textareaId, resultId) {
    document.getElementById(resultId).innerHTML = document.getElementById(textareaId).value;
  }

  function checkQuiz(quizId, btn, correct) {
    const box = document.getElementById(quizId);
    if (box.dataset.answered) return;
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
      opts.forEach(o => { if (o.getAttribute('onclick').includes('true')) o.classList.add('correct'); });
      fb.textContent = '❌ Pas tout à fait. Regarde la bonne réponse en vert.';
      fb.className = 'quiz-feedback show ko';
    }
  }

  function checkEx1() {
    const answers = [
      { id: 'ex1-1', expected: 'color' },
      { id: 'ex1-2', expected: 'text-align' },
      { id: 'ex1-3', expected: 'font-size' },
    ];
    const allOk = answers.every(a => document.getElementById(a.id).value.trim().toLowerCase() === a.expected);
    const result = document.getElementById('ex1-result');
    if (allOk) {
      result.textContent = '✅ Parfait ! Les trois propriétés sont correctes.';
      result.className = 'fill-result show ok';
    } else {
      result.textContent = '❌ Pas tout à fait. Rappel : color → text-align → font-size. Vérifie l\'orthographe.';
      result.className = 'fill-result show ko';
    }
  }
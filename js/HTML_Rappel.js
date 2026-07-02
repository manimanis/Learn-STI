const PANELS = 6;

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
    const code = document.getElementById(textareaId).value;
    document.getElementById(resultId).innerHTML = code;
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
      // highlight correct answer
      opts.forEach(o => {
        if (o.getAttribute('onclick').includes('true')) o.classList.add('correct');
      });
      fb.textContent = '❌ Pas tout à fait. Regarde la bonne réponse en vert.';
      fb.className = 'quiz-feedback show ko';
    }
  }

  function checkEx1() {
    const answers = [
      { id: 'ex1-1', expected: 'html' },
      { id: 'ex1-2', expected: 'head' },
      { id: 'ex1-3', expected: 'head' },
      { id: 'ex1-4', expected: 'body' },
    ];
    let allOk = true;
    answers.forEach(a => {
      const val = document.getElementById(a.id).value.trim().toLowerCase();
      if (val !== a.expected) allOk = false;
    });
    const result = document.getElementById('ex1-result');
    if (allOk) {
      result.textContent = '✅ Parfait ! Tu as correctement complété le squelette HTML.';
      result.className = 'fill-result show ok';
    } else {
      result.textContent = '❌ Pas tout à fait. Rappel : html → head → /head → body. Vérifie chaque balise.';
      result.className = 'fill-result show ko';
    }
  }
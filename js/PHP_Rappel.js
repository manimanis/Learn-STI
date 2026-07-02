const PANELS = 8;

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
    document.getElementById(resultId).innerHTML =
      document.getElementById(textareaId).value;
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
      opts.forEach(o => {
        if (o.getAttribute('onclick').includes('true')) o.classList.add('correct');
      });
      fb.textContent = '❌ Pas tout à fait. Regarde la bonne réponse en vert.';
      fb.className = 'quiz-feedback show ko';
    }
  }

  function checkEx1() {
    const a1 = document.getElementById('ex1-1').value.trim();
    const a2 = document.getElementById('ex1-2').value.trim();
    const a3 = document.getElementById('ex1-3').value.trim();
    const ok = a1 === 'mysqli_connect' && a2 === 'mysqli_query' && a3 === 'mysqli_fetch_array';
    const result = document.getElementById('ex1-result');
    if (ok) {
      result.textContent = '✅ Parfait ! mysqli_connect · mysqli_query · mysqli_fetch_array — tout est correct.';
      result.className = 'fill-result show ok';
    } else {
      result.textContent = '❌ Rappel : mysqli_connect() → mysqli_query() → mysqli_fetch_array(). Vérifie l\'orthographe.';
      result.className = 'fill-result show ko';
    }
  }
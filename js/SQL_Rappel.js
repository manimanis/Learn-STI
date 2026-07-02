const PANELS = 8;
  const DATA = [
    [{id:1,nom:'Ben Ali',prenom:'Youssef',note:15.5,id_classe:1},{id:2,nom:'Amri',prenom:'Sara',note:18,id_classe:1},{id:3,nom:'Cherif',prenom:'Mohamed',note:10,id_classe:2},{id:4,nom:'Dali',prenom:'Amina',note:12.5,id_classe:2},{id:5,nom:'Amari',prenom:'Khaled',note:9,id_classe:1}],
    [{id:1,nom:'Ben Ali',prenom:'Youssef',note:15.5,id_classe:1},{id:2,nom:'Amri',prenom:'Sara',note:18,id_classe:1},{id:4,nom:'Dali',prenom:'Amina',note:12.5,id_classe:2}],
    [{id:2,nom:'Amri',prenom:'Sara',note:18,id_classe:1},{id:1,nom:'Ben Ali',prenom:'Youssef',note:15.5,id_classe:1},{id:4,nom:'Dali',prenom:'Amina',note:12.5,id_classe:2},{id:3,nom:'Cherif',prenom:'Mohamed',note:10,id_classe:2},{id:5,nom:'Amari',prenom:'Khaled',note:9,id_classe:1}],
    [{id:2,nom:'Amri',prenom:'Sara',note:18,id_classe:1},{id:5,nom:'Amari',prenom:'Khaled',note:9,id_classe:1}]
  ];
  const QUERIES = [
    'SELECT * FROM eleve;',
    'SELECT nom, prenom, note FROM eleve WHERE note &gt;= 12;',
    'SELECT * FROM eleve ORDER BY note DESC;',
    "SELECT * FROM eleve WHERE nom LIKE 'A%';"
  ];

  function goTo(n) {
    for (let i = 0; i < PANELS; i++) {
      document.getElementById('panel-' + i).classList.remove('active');
      document.querySelectorAll('.pnav-item')[i].classList.remove('active');
    }
    document.getElementById('panel-' + n).classList.add('active');
    document.querySelectorAll('.pnav-item')[n].classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showSQLResult(idx) {
    const rows = DATA[idx];
    let html = '<table><thead><tr><th>id_eleve</th><th>nom</th><th>prenom</th><th>note</th><th>id_classe</th></tr></thead><tbody>';
    rows.forEach(r => {
      html += `<tr><td>${r.id}</td><td>${r.nom}</td><td>${r.prenom}</td><td>${r.note.toFixed(2)}</td><td>${r.id_classe}</td></tr>`;
    });
    html += '</tbody></table>';
    const label = document.querySelector('.sql-result-label');
    label.textContent = 'Requête : ' + QUERIES[idx].replace(/&gt;/g, '>');
    document.getElementById('sql-select-result').innerHTML = html;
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
    const a1 = document.getElementById('ex1-1').value.trim().toUpperCase();
    const a2 = document.getElementById('ex1-2').value.trim();
    const a3 = document.getElementById('ex1-3').value.trim().toUpperCase();
    const ok = a1 === 'WHERE' && a2 === '>=' && a3 === 'ORDER BY';
    const result = document.getElementById('ex1-result');
    if (ok) {
      result.textContent = '✅ Parfait ! WHERE · >= · ORDER BY — tout est correct.';
      result.className = 'fill-result show ok';
    } else {
      result.textContent = '❌ Rappel : WHERE note >= 12 … ORDER BY note DESC. Vérifie l\'orthographe.';
      result.className = 'fill-result show ko';
    }
  }

  function checkEx2() {
    const a1 = document.getElementById('ex2-1').value.trim().toUpperCase();
    const a2 = document.getElementById('ex2-2').value.trim().toUpperCase();
    const a3 = document.getElementById('ex2-3').value.trim().toUpperCase();
    const ok = a1 === 'CREATE' && a2 === 'INSERT' && a3 === 'SELECT';
    const result = document.getElementById('ex2-result');
    if (ok) {
      result.textContent = '✅ Parfait ! CREATE TABLE · INSERT INTO · SELECT — tout est correct.';
      result.className = 'fill-result show ok';
    } else {
      result.textContent = '❌ Rappel : CREATE TABLE … / INSERT INTO … / SELECT * FROM …';
      result.className = 'fill-result show ko';
    }
  }
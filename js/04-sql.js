const DATA = [
    [{ id: 1, nom: 'Ben Ali', prenom: 'Youssef', note: 15.5, id_classe: 1 }, { id: 2, nom: 'Amri', prenom: 'Sara', note: 18, id_classe: 1 }, { id: 3, nom: 'Cherif', prenom: 'Mohamed', note: 10, id_classe: 2 }, { id: 4, nom: 'Dali', prenom: 'Amina', note: 12.5, id_classe: 2 }, { id: 5, nom: 'Amari', prenom: 'Khaled', note: 9, id_classe: 1 }],
    [{ id: 1, nom: 'Ben Ali', prenom: 'Youssef', note: 15.5, id_classe: 1 }, { id: 2, nom: 'Amri', prenom: 'Sara', note: 18, id_classe: 1 }, { id: 4, nom: 'Dali', prenom: 'Amina', note: 12.5, id_classe: 2 }],
    [{ id: 2, nom: 'Amri', prenom: 'Sara', note: 18, id_classe: 1 }, { id: 1, nom: 'Ben Ali', prenom: 'Youssef', note: 15.5, id_classe: 1 }, { id: 4, nom: 'Dali', prenom: 'Amina', note: 12.5, id_classe: 2 }, { id: 3, nom: 'Cherif', prenom: 'Mohamed', note: 10, id_classe: 2 }, { id: 5, nom: 'Amari', prenom: 'Khaled', note: 9, id_classe: 1 }],
    [{ id: 2, nom: 'Amri', prenom: 'Sara', note: 18, id_classe: 1 }, { id: 5, nom: 'Amari', prenom: 'Khaled', note: 9, id_classe: 1 }]
];
const QUERIES = [
    'SELECT * FROM eleve;',
    'SELECT nom, prenom, note FROM eleve WHERE note &gt;= 12;',
    'SELECT * FROM eleve ORDER BY note DESC;',
    "SELECT * FROM eleve WHERE nom LIKE 'A%';"
];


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

// checkEx1(answers1, resId, caseSensitive=false)

const exercises = [
    {
        answers: [
            { expected: 'WHERE' },
            { expected: '>=' },
            { expected: 'ORDER BY' },
        ],
        okMessage: '✅ Parfait ! Toutes les clauses sont correctes.',
        koMessage: '❌ Pas tout à fait. WHERE, >= et ORDER BY sont les bonnes réponses.'
    },
    {
        answers: [
            { expected: 'CREATE' },
            { expected: 'INSERT' },
            { expected: 'SELECT' },
        ],
        okMessage: '✅ Parfait ! Toutes les instructions sont correctes.',
        koMessage: '❌ Pas tout à fait. CREATE, INSERT et SELECT sont les bonnes réponses.'
    }
];

initNavBar();
initPanels();
initQuizzes();
initFillExercises(exercises);

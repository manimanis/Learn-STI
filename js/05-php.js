const exercises = [{
  resId: 'ex1-result',
  answers: [
    { id: 'ex1-1', expected: 'mysqli_connect' },
    { id: 'ex1-2', expected: 'mysqli_query' },
    { id: 'ex1-3', expected: 'mysqli_fetch_array' },
  ],
  okMessage: '✅ Parfait ! Toutes les fonctions sont correctes.',
  koMessage: '❌ Pas tout à fait. Vérifie l\'orthographe.'
}];

initNavBar();
initPanels();
initQuizzes();
initFillExercises(exercises);

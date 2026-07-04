// checkEx1(answers, resId)
const exercises = [{
  answers: [
    { expected: 'html', caseSensitive: true },
    { expected: 'head', caseSensitive: true },
    { expected: 'head', caseSensitive: true },
    { expected: 'body', caseSensitive: true },
  ],
  okMessage: '✅ Parfait ! Toutes les balises sont correctes.',
  koMessage: '❌ Pas tout à fait. Vérifie l\'orthographe.'
}];

initNavBar();
initPanels();
initQuizzes();
initFillExercises(exercises);


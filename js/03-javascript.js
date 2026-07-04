const exercises = [{
  answers: [
    { expected: 'getElementById', caseSensitive: true },
    { expected: 'innerHTML', caseSensitive: true },
    { expected: 'color', caseSensitive: true },
  ],
  okMessage: '✅ Parfait ! Toutes les méthodes et propriétés sont correctes.',
  koMessage: '❌ Pas tout à fait. getElementById, innerHTML et color sont les bonnes méthodes et propriétés.'
}];

initNavBar();
initPanels();
initQuizzes();
initFillExercises(exercises);
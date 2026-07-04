// checkEx1(answers, resId, caseSensitive=false)
const exercises = [{
  answers: [
    { expected: 'color', caseSensitive: true },
    { expected: 'text-align', caseSensitive: true },
    { expected: 'font-size', caseSensitive: true },
  ],
  okMessage: '✅ Parfait ! Les trois propriétés sont correctes.',
  koMessage: '❌ Pas tout à fait. Rappel : color → text-align → font-size. Vérifie l\'orthographe.',
}];

initNavBar();
initPanels();
initQuizzes();
initFillExercises(exercises);
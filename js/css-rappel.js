/**
 * CSS-Rappel — exercice et live-run
 */
const PANELS = 7;

// checkEx1(answers, resId, caseSensitive=false)
const exercise1 = {
  resId: 'ex1-result',
  answers: [
    { id: 'ex1-1', expected: '*', caseSensitive: true },
    { id: 'ex1-2', expected: 'text-align', caseSensitive: true },
    { id: 'ex1-3', expected: 'color', caseSensitive: true },
    { id: 'ex1-4', expected: 'font-size', caseSensitive: true },
    { id: 'ex1-5', expected: 'background-color', caseSensitive: true }
  ],
  okMessage: '✅ Parfait ! Toutes les propriétés sont correctes.',
  koMessage: '❌ Pas tout à fait. Vérifie l\'orthographe.'
};

runHTMLLabs('.run-btn');

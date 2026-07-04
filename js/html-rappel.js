/**
 * HTML-Rappel — exercice compléter le squelette
 */
const PANELS = 6;

// checkEx1(answers, resId)
const exercise1 = {
  resId: 'ex1-result',
  answers: [
    { id: 'ex1-1', expected: 'html' },
    { id: 'ex1-2', expected: 'head' },
    { id: 'ex1-3', expected: 'head' },
    { id: 'ex1-4', expected: 'body' },
  ],
  okMessage: '✅ Parfait ! Tu as correctement complété le squelette HTML.',
  koMessage: '❌ Pas tout à fait. Rappel : html → head → /head → body. Vérifie chaque balise.'
};

runHTMLLabs('.run-btn');
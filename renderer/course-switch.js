'use strict';

const mode = new URLSearchParams(location.search).get('mode');
if (mode === 'wrong' || mode === 'mistakes') {
  const switcher = document.querySelector('.app-mark.course-switch');
  if (switcher) switcher.href = '/mistakes.html';
}

// WebView may rebuild the practice page when returning from a checklist.
if (document.body.matches('.bank-app[data-view="practice"]')) {
  const questions = document.getElementById('questions');
  if (questions) {
    questions.addEventListener('click', event => {
      const tag = event.target.closest('.tags a');
      if (tag) history.replaceState({...history.state, returnQuestion: tag.closest('.q').id}, '');
    });
  }
  const saved = history.state?.returnQuestion;
  if (saved) {
    const position = list.findIndex(question => question.id === saved);
    if (position >= 0 && position !== page) {
      page = position;
      render();
    }
  }
}

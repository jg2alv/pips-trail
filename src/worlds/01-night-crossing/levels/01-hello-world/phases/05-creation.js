export default {
  id: 'creation', stages: ['make'], example: 'favoriteColor',
  evaluate({ answers, afterInput }) {
    if (answers.length && !answers.some(a => a.trim())) return { ok: false, hint: 'blankAnswer' };
    const ok = answers.some(a => a.trim() && afterInput.includes(a));
    return { ok, hint: ok ? 'makeDone' : 'makeRetry' };
  }
};

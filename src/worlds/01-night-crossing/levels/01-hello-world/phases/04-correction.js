export default {
  id: 'correction', stages: ['investigate', 'modify'], source: 'broken', initialMode: 'inspect',
  evaluate({ mode, answers, afterInput }) {
    if (mode === 'inspect') return { ok: false, hint: 'inspect' };
    const [name] = answers;
    if (!name?.trim()) return { ok: false, hint: 'blankAnswer' };
    const ok = afterInput.includes(name);
    return { ok, hint: ok ? 'fixed' : 'retry', checkName: ok };
  }
};

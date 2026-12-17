export default {
  id: 'greeting', stages: ['investigate'], source: 'code',
  evaluate({ original, code }) {
    const ok = code !== original;
    return { ok, hint: ok ? 'changed' : 'unchanged' };
  }
};

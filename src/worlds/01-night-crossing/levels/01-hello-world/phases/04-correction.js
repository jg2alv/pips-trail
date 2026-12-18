export default {
  id: 'correction', stages: ['modify'], source: 'crossing', hints: 'crossingLines', editableLine: 3,
  evaluate({ code, output }, text) {
    if (output.trim() !== text.direction) return { ok: false, hint: 'retry' };

    // Confere se a solução também acompanha uma mudança nas duas pistas.
    const body = code.split('\n').slice(this.editableLine - 1);
    return {
      ok: true, hint: 'fixed',
      check: { code: [text.otherRoute, ...body].join('\n'), expected: text.otherDirection }
    };
  }
};

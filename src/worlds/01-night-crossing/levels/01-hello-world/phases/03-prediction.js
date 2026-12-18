export default {
  id: 'prediction', stages: ['predict', 'run'], source: 'clue', hints: 'clueLines',
  evaluate({ prediction, output }) {
    // Mesmo uma hipótese diferente do resultado leva à conclusão da atividade.
    const correct = prediction.label === output.trimEnd().split('\n').at(-1);
    return { ok: true, correct, hint: correct ? 'predicted' : 'compare' };
  }
};

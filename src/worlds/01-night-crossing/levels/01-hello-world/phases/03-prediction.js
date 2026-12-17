export default {
  id: 'prediction', stages: ['predict', 'run'], source: 'broken', sampleInput: true,
  evaluate({ predicted, output }) {
    // Mesmo uma hipótese diferente do resultado leva à conclusão da atividade.
    return { ok: true, hint: predicted === output.trimEnd().split('\n').at(-1) ? 'predicted' : 'compare' };
  }
};

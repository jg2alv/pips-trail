// A parada de Skulpt anuncia a PRÓXIMA linha. A linha que produziu
// o efeito visível continua marcada até o próximo avanço do jogador.
export function advance(state, editor, runtime) {
  state.active = state.pending;
  state.pending = null;
  state.status = 'running';
  state.executed.add(state.active);
  editor.trace(state.active, state.executed);
  if (state.automatic && state.mode === 'make') runtime.run();
  else runtime.step();
}

export function investigate(state, editor, text) {
  editor.load({ mode: state.mode, code: state.original });
  return text.intro[state.indexInLevel];
}

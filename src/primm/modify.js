export function modify(state, editor, text) {
  state.mode = 'modify';
  editor.load({ mode: state.mode, code: editor.code });
  editor.focus();
  return text.modify;
}

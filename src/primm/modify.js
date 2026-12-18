export function modify(editor, code, editableLine) {
  editor.load({ mode: 'modify', code, editableLine });
}

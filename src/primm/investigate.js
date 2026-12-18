export function investigate(editor, code, editableLine) {
  editor.load({ mode: 'investigate', code, editableLine });
}

export function useStarter(editor, text) {
  if (editor.code.trim()) return;
  editor.load({ mode: 'make', code: text.starter });
  editor.focus();
}

// A sugestão pertence à apresentação. O rascunho contém apenas o que o jogador digitou.
export function make(editor, code, example = '') {
  editor.load({ mode: 'make', code, placeholders: example.split('\n') });
}

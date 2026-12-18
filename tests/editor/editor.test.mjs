import test from 'node:test'
import assert from 'node:assert/strict'
import { editRegion } from '../../src/editor/permissions.js'
import { make } from '../../src/primm/make.js'
import { highlight } from '../../src/editor/highlighting.js'

const code = 'print("Olá!")\nnome = input("Como posso te chamar? ")\nprint("Muito prazer, nome")'

test('Prever e Executar são somente leitura', () => {
  assert.equal(editRegion('predict', code), null)
  assert.equal(editRegion('run', code), null)
})

for (const [mode, line] of [['investigate', 0], ['inspect', 2]]) {
  test(mode + ' permite editar apenas a mensagem e preserva aspas escapadas', () => {
    const text = 'Oi, "Lucas" \\ Pip'
    const updated = editRegion(mode, code).source(text)
    const expected = code.split('\n')
    expected[line] = 'print("Oi, \\"Lucas\\" \\\\ Pip")'
    assert.equal(updated, expected.join('\n'))
    assert.equal(editRegion(mode, updated).value, text)
    assert.equal(editRegion('modify', updated).value, expected[2])
  })
}

test('Modificar aceita linhas novas e mantém o início fixo', () => {
  const edit = editRegion('modify', code)
  const body = 'print(nome)\nprint("Olá")'
  const next = edit.source(body)
  assert.equal(next, code.slice(0, code.lastIndexOf('\n') + 1) + body)
  assert.equal(editRegion('make', next).source(''), '')
})

test('O realce preserva texto, indentação e linhas vazias', () => {
  const source = code + '\n\nif nome:\n    print("""Olá\nPip""") # comentário\n'
  assert.equal(highlight(source).map(tokens => tokens.map(t => t.text).join('')).join('\n'), source)
})

test('Criar mantém as sugestões fora do código novo e dos rascunhos', () => {
  const example = 'cor = input("Cor? ")\nprint(cor)'
  for (const draft of ['', 'x', '\nprint("Oi")', 'print("Oi")\n']) {
    const editor = { load({ mode, code, placeholders }) {
      assert.equal(mode, 'make')
      assert.equal(code, draft)
      assert.deepEqual(placeholders, example.split('\n'))
      assert.equal(editRegion(mode, code).value, draft)
    } }
    make(editor, draft, example)
  }
})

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

test('Investigar preserva a primeira fala, as aspas e a edição da segunda', () => {
  const source = 'print("Eco?")\nprint("Eco?")'
  const text = 'Oi, "Lucas" \\ Pip'
  const field = editRegion('investigate', source, 2)
  assert.equal(field.line, 1)
  const updated = field.source(text)
  assert.equal(updated, 'print("Eco?")\nprint("Oi, \\"Lucas\\" \\\\ Pip")')
  assert.equal(editRegion('investigate', updated, 2).value, text)
})

test('Modificar aceita linhas novas e mantém o início fixo', () => {
  const edit = editRegion('modify', code, 3)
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

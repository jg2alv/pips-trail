import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Worker } from 'node:worker_threads';
import { route } from '../../src/core/navigation.js';
import { editRegion } from '../../src/editor/permissions.js';
import { Runtime } from '../../src/python/runtime.js';
import { verifyOutput } from '../../src/core/verification.js';

globalThis.Worker = class WorkerAdapter extends Worker {
  constructor(url) {
    super(new URL('./worker-adapter.mjs', import.meta.url), { workerData: url.href });
    this.on('message', data => this.onmessage({ data }));
    this.on('error', error => this.onerror({ message: error.message, preventDefault() {} }));
  }
};

async function play(code, answers = [], fast = false) {
  const events = [];
  const runtime = new Runtime(event => {
    events.push(event);
    if (event.type === 'done' || event.type === 'error') finish();
    if (event.type === 'input') runtime.answer(answers.shift() ?? '');
    if (event.type === 'line') {
      if (!fast) runtime.step();
      else if (events.length === 1) runtime.run();
    }
  });
  let finish;
  const end = new Promise(resolve => { finish = resolve; });
  runtime.start(code);
  try {
    await end;
    return events;
  } finally {
    runtime.stop();
  }
}

const lines = events => events.filter(e => e.type === 'line').map(e => e.line);
const output = events => events.filter(e => e.type === 'output').map(e => e.text).join('');

test('passo, balões, acentos e espera por resposta', async () => {
  const events = await play('print("Olá! Eu sou a Pip.")\nnome = input("Como posso te chamar? ")\nprint("Muito prazer,", nome)', ['João']);
  assert.equal(events.at(-1).type, 'done', JSON.stringify(events));
  assert.deepEqual(lines(events), [1, 2, 3]);
  assert.equal(output(events), 'Olá! Eu sou a Pip.\nMuito prazer, João\n');
  assert.equal(events.find(e => e.type === 'input').prompt, 'Como posso te chamar? ');
});

test('execução contínua com entradas consecutivas e chamada de função', async () => {
  const events = await play('def fala(a, b):\n    print(b, a)\na = input("Nome?")\nb = input("Fruta?")\nfala(a, b)', ['Lúcia', 'Maçã'], true);
  assert.equal(events.at(-1).type, 'done', JSON.stringify(events));
  assert.deepEqual(lines(events), [1, 3, 4, 5, 2]);
  assert.deepEqual(events.filter(e => e.type === 'input').map(e => e.prompt), ['Nome?', 'Fruta?']);
  assert.equal(output(events), 'Maçã Lúcia\n');
});

test('1.2 repete a pergunta e permite alterar apenas o segundo print', async () => {
  const { phase, world } = route[1];
  for (const text of Object.values(world.texts)) {
    const original = text[phase.source];
    const [first, second] = original.split('\n');
    assert.equal(first, second);
    const field = editRegion('investigate', original, phase.editableLine);
    assert.equal(field.line, 1);
    const echoed = output(await play(original));
    assert.equal(echoed, (field.value + '\n').repeat(2));
    assert.equal(phase.evaluate({ output: echoed }).ok, false);
    for (const reply of [' ', 'A lanterna!']) {
      const code = field.source(reply);
      assert.equal(code.split('\n')[0], first);
      const events = await play(code);
      assert.deepEqual(lines(events), [1, 2]);
      assert.equal(output(events), field.value + '\n' + reply + '\n');
      assert.equal(phase.evaluate({ output: output(events) }).ok, Boolean(reply.trim()));
    }
  }
});

test('1.3 confere a previsão com a saída real da fase nos dois idiomas', async () => {
  const { phase, world } = route[2];
  for (const text of Object.values(world.texts)) {
    const code = text[phase.source];
    assert.equal(editRegion('predict', code), null);
    assert.equal(new Set([text.code, text.echo, code, text.crossing]).size, 4);
    const events = await play(code);
    assert.deepEqual(lines(events), [1, 2]);
    const correct = text.choices.filter(prediction => phase.evaluate({ prediction, output: output(events) }).correct);
    assert.deepEqual(correct.map(item => item.id), ['value']);
  }
});

test('1.4 verifica os dois valores também com outra pista, sem exigir uma solução única', async () => {
  const { phase, world } = route[3];
  for (const [lang, text] of Object.entries(world.texts)) {
    const region = editRegion('modify', text[phase.source], phase.editableLine);
    const variables = lang === 'en' ? ['clue', 'path'] : ['pista', 'caminho'];
    const [clue, path] = variables;
    for (const [solution, expected] of [
      [region.value, false],
      ['print("' + text.direction + '")', false],
      ['print(' + clue + ', ' + path + ')', true],
      ['msg = ' + clue + ' + " " + ' + path + '\nprint(msg)', true]
    ]) {
      const code = region.source(solution);
      const events = await play(code);
      assert.equal(events.at(-1).type, 'done');
      const result = phase.evaluate({ code, output: output(events) }, text);
      const valid = result.check
        ? await new Promise(resolve => verifyOutput(result.check, resolve))
        : result.ok;
      assert.equal(valid, expected, solution);
    }
  }
});

test('o destaque segue o corpo do laço', async () => {
  const events = await play('for i in range(2):\n    print(i)\nprint("Fim")');
  assert.deepEqual(lines(events), [1, 2, 1, 2, 3]);
  assert.equal(output(events), '0\n1\nFim\n');
});

test('execuções isoladas e indicação da linha com erro', async () => {
  await play('nome = "Pip"');
  const events = await play('# erro\nprint(nome)');
  assert.match(events.at(-1).message, /NameError/);
  assert.equal(events.at(-1).line, 2);
  const syntax = await play('print("Oi")\nprint("Pip"');
  assert.equal(syntax.at(-1).type, 'error');
  assert.equal(syntax.at(-1).line, 2);
});

test('programa infinito é interrompido', async () => {
  const events = await play('while True:\n    pass', [], true);
  assert.equal(events.at(-1).type, 'error');
  assert.match(events.at(-1).message, /parada/);
});

test('reiniciar descarta o input anterior, inclusive enquanto Pip espera', async () => {
  const output = [];
  let finish;
  const end = new Promise(resolve => { finish = resolve; });
  const runtime = new Runtime(event => {
    if (event.type === 'line') runtime.step();
    if (event.type === 'input') runtime.start('print("Nova execução")');
    if (event.type === 'output') output.push(event.text);
    if (event.type === 'error' || event.type === 'done') finish(event);
  });
  runtime.start('nome = input()\nprint("Não exibir")');
  const final = await end;
  assert.equal(final.type, 'done');
  assert.equal(output.join(''), 'Nova execução\n');
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Worker } from 'node:worker_threads';
import { Runtime } from '../../src/python/runtime.js';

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

test('a previsão usa o resultado literal do Python', async () => {
  const events = await play('nome = input("Seu nome?")\nprint("Muito prazer, nome")', ['Eva']);
  assert.equal(output(events), 'Muito prazer, nome\n');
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

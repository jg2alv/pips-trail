import test from 'node:test';
import assert from 'node:assert/strict';
import { tipSession } from '../../src/core/tips.js';
import { interfaceText } from '../../src/core/i18n.js';

function tab() {
  const data = new Map();
  return { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
}

function complete(session, mode) {
  const ids = session.pending(mode);
  ids.forEach(session.show);
  return ids;
}

test('a primeira visita apresenta os controles comuns e depois apenas as novidades', () => {
  const session = tipSession(tab());
  const intro = complete(session, 'run');
  for (const id of ['objective', 'read', 'hint', 'step', 'reset', 'navigation', 'levels', 'language']) {
    assert.ok(intro.includes(id));
  }
  assert.deepEqual(complete(session, 'investigate'), ['investigate']);
  assert.deepEqual(complete(session, 'predict'), ['predict']);
  assert.deepEqual(complete(session, 'run'), []);
  assert.deepEqual(complete(session, 'inspect'), ['modify']);
  assert.deepEqual(complete(session, 'modify'), ['region']);
  assert.deepEqual(complete(session, 'make'), ['make', 'run']);
});

test('uma visita que começa em Prever espera o jogador escolher antes de apresentar Passo', () => {
  const session = tipSession(tab());
  const intro = complete(session, 'predict');
  assert.ok(!intro.includes('step') && !intro.includes('run'));
  assert.deepEqual(complete(session, 'run'), ['step']);
  assert.deepEqual(complete(session, 'predict'), []);
});

test('saltar para uma fase combinada não repete orientações de Investigar', () => {
  const session = tipSession(tab());
  const intro = complete(session, 'inspect');
  assert.ok(intro.includes('investigate') && intro.includes('modify'));
  assert.ok(!intro.includes('region'));
  assert.deepEqual(complete(session, 'investigate'), []);
  assert.deepEqual(complete(session, 'modify'), ['region']);
});

test('uma sessão sobrevive à recarga e pular dispensa também os elementos futuros', () => {
  const storage = tab();
  const first = tipSession(storage);
  first.show('objective');
  const reload = tipSession(storage);
  assert.ok(!reload.pending('make').includes('objective'));
  assert.ok(reload.pending('make').includes('run'));
  reload.skip();
  assert.deepEqual(reload.pending('run'), []);
  assert.deepEqual(tipSession(storage).pending('inspect'), []);
  assert.ok(tipSession(tab()).pending('inspect').includes('objective'));
});

test('os textos estão disponíveis em todos os idiomas e a ajuda tolera armazenamento bloqueado', () => {
  const session = tipSession({
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); }
  });
  for (const mode of ['investigate', 'predict', 'run', 'inspect', 'modify', 'make']) {
    for (const id of complete(session, mode)) {
      for (const ui of Object.values(interfaceText)) {
        assert.equal(ui.tips[id].length, 2);
        assert.ok(ui.tips[id].every(Boolean));
      }
    }
    assert.deepEqual(session.pending(mode), []);
  }
});

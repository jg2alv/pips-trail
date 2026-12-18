import { test } from 'node:test';
import assert from 'node:assert/strict';
import { route } from '../../src/core/navigation.js';
import { loadProgress, saveProgress } from '../../src/core/progress.js';

test('a numeração distingue nível e fase, com identificadores independentes do idioma', () => {
  assert.deepEqual(route.map(r => r.number), ['1.1','1.2','1.3','1.4','1.5']);
  assert.equal(new Set(route.map(r => r.id)).size, 5);
  for (const {world, pi, phase} of route) {
    for (const copy of Object.values(world.texts)) {
      assert.ok(copy.intro[pi]);
      assert.ok(copy.objectives[pi]);
      if (phase.source) assert.ok(copy[phase.source]);
    }
  }
});

test('cada alternativa incorreta permite avançar e explica o engano correspondente', () => {
  const {phase, world} = route[2];
  for (const copy of Object.values(world.texts)) {
    const output = copy.choices.find(option => option.id === 'value').label + '\n';
    const reasons = new Set();
    for (const prediction of copy.choices) {
      const result = phase.evaluate({ prediction, output });
      assert.equal(result.ok, true);
      assert.equal(result.correct, prediction.id === 'value');
      if (!result.correct) {
        const reason = copy[result.hint](prediction);
        assert.ok(reason);
        reasons.add(reason);
      } else assert.ok(copy[result.hint]);
    }
    assert.equal(reasons.size, 2);
  }
});

test('a escolha de previsão e o progresso voltam em uma visita posterior', () => {
  const items = new Map();
  const storage = {getItem: k => items.get(k), setItem: (k,v) => items.set(k,v)};
  const data = { name: 'André', last: route[3].id, completed: [route[1].id], locale: 'en' };
  assert.deepEqual(loadProgress(storage).predictions, {});
  data.predictions = { [route[2].id]: 'comma' };
  saveProgress(data,storage);
  assert.deepEqual(loadProgress(storage),data);
  assert.equal(loadProgress({getItem:()=>'{'}).last,'');
  assert.doesNotThrow(()=> saveProgress(data, {setItem(){throw new Error()}}));
});

test('a correção abre em Modificar com as duas partes da pista protegidas', () => {
  const { phase, world } = route[3];
  assert.deepEqual(phase.stages, ['modify']);
  assert.equal(phase.editableLine, 3);
  for (const text of Object.values(world.texts)) {
    assert.equal(phase.evaluate({ code: text.crossing, output: '' }, text).ok, false);
    assert.ok(text.crossing.includes(text.choices.find(item => item.id === 'value').label));
  }
});

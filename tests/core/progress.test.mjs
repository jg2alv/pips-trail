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

test('uma previsão incorreta permite concluir a fase e comparar as falas', () => {
  const {phase, world} = route[2];
  const copy = world.texts['pt-BR'];
  const output = copy.choices[1] + '\n';
  assert.deepEqual(phase.evaluate({predicted:copy.choices[0],output}), {ok:true,hint:'compare'});
  assert.equal(phase.evaluate({predicted:copy.choices[1],output}).hint, 'predicted');
});

test('só os dados da narrativa e do progresso voltam em uma visita posterior', () => {
  const items = new Map();
  const storage = {getItem: k => items.get(k), setItem: (k,v) => items.set(k,v)};
  const data = { name: 'André', last: route[3].id, completed: [route[1].id], locale: 'en' };
  saveProgress(data,storage);
  assert.deepEqual(loadProgress(storage),data);
  assert.equal(loadProgress({getItem:()=>'{'}).last,'');
  assert.doesNotThrow(()=> saveProgress(data, {setItem(){throw new Error()}}));
});

test('investigar o erro e corrigir a fala são atividades distintas', () => {
  const {phase}=route[3];
  const attempt = {answers:['Bia'],afterInput:'Oi, Bia'};
  assert.equal(phase.evaluate({...attempt,mode:'inspect'}).ok,false);
  assert.equal(phase.evaluate({...attempt,mode:'modify'}).checkName,true);
  assert.equal(phase.evaluate({...attempt,mode:'modify',afterInput:'nome'}).ok,false);
});

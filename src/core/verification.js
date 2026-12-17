import { Runtime } from '../python/runtime.js';

// Executa uma segunda conversa isolada para conferir se o programa usa a entrada.
// Os testes não escrevem balões, progresso ou dados do jogador.
export function testAnotherName(source, replies, finish) {
  const name = replies[0] === 'Cora' ? 'Flora' : 'Cora';
  let output = '', asked = 0, started = false;
  const runtime = new Runtime(event => {
    switch (event.type) {
      case 'line':
        if (!started) runtime.run();
        started = true;
        break;
      case 'input':
        runtime.answer(asked === 0 ? name : replies[asked] ?? '');
        asked++;
        break;
      case 'output':
        if (asked) output += event.text;
        break;
      case 'done': finish(output.includes(name)); break;
      case 'error': finish(false); break;
    }
  });
  runtime.start(source);
  return runtime;
}

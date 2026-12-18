import { Runtime } from '../python/runtime.js';

// A execução de verificação é isolada e não produz falas ou progresso no jogo.
export function verifyOutput({ code, expected }, finish) {
  let output = '', started = false;
  const runtime = new Runtime(event => {
    switch (event.type) {
      case 'line':
        if (!started) runtime.run();
        started = true;
        break;
      case 'input': runtime.answer(''); break;
      case 'output': output += event.text; break;
      case 'done': finish(output.trim() === expected); break;
      case 'error': finish(false); break;
    }
  });
  runtime.start(code);
  return runtime;
}

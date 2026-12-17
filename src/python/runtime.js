// A fresh worker owns each program, including suspended calls to input().
// Stopping a run discards its interpreter, pending promises and Python globals.
export class Runtime {
  #worker = null;
  #onEvent;
  #timer;
  #running = false;
  #lastLine = null;

  constructor(onEvent) {
    this.#onEvent = onEvent;
  }

  start(code) {
    this.stop();
    this.#lastLine = null;
    let worker;
    try {
      worker = new Worker(new URL('./worker.js', import.meta.url));
    } catch (error) {
      this.#onEvent({ type: 'error', message: error.message, line: null });
      return;
    }
    this.#worker = worker;
    worker.onmessage = ({ data }) => {
      if (worker !== this.#worker) return;
      if (data.type === 'line') this.#lastLine = data.line;
      if (data.type === 'input' || (data.type === 'line' && !this.#running)) {
        clearTimeout(this.#timer);
      }
      if (data.type === 'done' || data.type === 'error') this.stop();
      this.#onEvent(data);
    };
    worker.onerror = event => {
      if (worker !== this.#worker) return;
      event.preventDefault();
      this.#fail(event.message || 'Não foi possível iniciar o Python.');
    };
    this.#send({ type: 'start', code });
  }

  step() {
    this.#send({ type: 'step' });
  }

  run() {
    this.#running = true;
    this.#send({ type: 'run' });
  }

  answer(text) {
    this.#send({ type: 'answer', text });
  }

  stop() {
    clearTimeout(this.#timer);
    this.#worker?.terminate();
    this.#worker = null;
    this.#running = false;
  }

  #send(message) {
    if (!this.#worker) return;
    // A synchronous Python expression can run indefinitely, even without
    // another breakpoint. Only time active work, never the learner's pauses.
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => {
      this.#fail('O programa demorou demais. Verifique se ele consegue terminar.');
    }, 6000);
    this.#worker.postMessage(message);
  }

  #fail(message) {
    this.stop();
    this.#onEvent({ type: 'error', message, line: this.#lastLine });
  }
}

// Loaded by worker.js. Both kinds of suspensions come from the real Python
// interpreter. Resuming the outer suspension preserves locals and call frames.
class PythonTrace {
  line = null;
  #previousStop;
  #advance;
  #continuous = false;
  #ticks = 0;

  breakpoint(filename, line) {
    if (filename !== 'trilha.py') return false;
    this.line = line;
    return true;
  }

  async pause(suspension) {
    const kind = suspension.data.type;
    // Skulpt 1.2 reports both a statement and the first iteration at the
    // same loop header. They should require just one press of Passo.
    const duplicate = kind === 'Sk.delay' &&
      this.#previousStop?.kind === 'Sk.debug' && this.#previousStop.line === this.line;
    this.#previousStop = { kind, line: this.line };
    if (!duplicate) {
      if (++this.#ticks > 5000) {
        throw new Error('Muitos passos seguidos. Verifique a condição de parada.');
      }
      postMessage({ type: 'line', line: this.line });
      if (!this.#continuous) {
        await new Promise(resolve => { this.#advance = resolve; });
      }
    }
    return suspension.resume();
  }

  advance(continuous) {
    if (!this.#advance) return;
    this.#continuous = continuous;
    this.#advance();
    this.#advance = null;
  }
}

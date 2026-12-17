// Loaded by worker.js. Prompts stay separate from stdout, even when input()
// immediately follows print() without a trailing newline.
class PythonIO {
  #respond;
  #printed = 0;

  output(text) {
    this.#printed += text.length;
    if (this.#printed > 32768) {
      throw new Error('O programa gerou texto demais para a conversa.');
    }
    if (text) postMessage({ type: 'output', text });
  }

  read(prompt) {
    postMessage({ type: 'input', prompt: String(prompt) });
    return new Promise(resolve => { this.#respond = resolve; });
  }

  answer(text) {
    this.#respond?.(text);
    this.#respond = null;
  }
}

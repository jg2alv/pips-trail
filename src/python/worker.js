// Classic worker. Keep Skulpt and all Python state off the UI thread.
importScripts('../../vendor/skulpt/skulpt.min.js', '../../vendor/skulpt/skulpt-stdlib.js',
  './debugger.js', './io.js');

const trace = new PythonTrace();
const io = new PythonIO();

self.onmessage = ({ data }) => {
  switch (data.type) {
    case 'start': execute(data.code); break;
    case 'step': trace.advance(false); break;
    case 'run': trace.advance(true); break;
    case 'answer': io.answer(data.text); break;
  }
};

async function execute(code) {
  try {
    Sk.configure({
      __future__: Sk.python3,
      inputfunTakesPrompt: true,
      inputfun: prompt => io.read(prompt),
      output: text => io.output(text),
      read: path => Sk.builtinFiles.files[path],
      debugging: true,
      breakpoints: (filename, line) => trace.breakpoint(filename, line)
    });
    // Keep the exercise local. In particular, Skulpt includes a JS bridge
    // and modules that expect a browser window or access remote resources.
    delete Sk.builtins.jseval;
    const browserModules = new Set(['document', 'image', 'processing', 'turtle', 'urllib', 'webbrowser', 'webgl']);
    Sk.onBeforeImport = name => !browserModules.has(name.split('.')[0]);
    const pause = suspension => trace.pause(suspension);
    await Sk.misceval.asyncToPromise(
      () => Sk.importMainWithBody('trilha', false, code, true),
      { 'Sk.debug': pause, 'Sk.delay': pause }
    );
    postMessage({ type: 'done' });
  } catch (error) {
    const sourceLine = error.traceback?.find(frame => frame.filename === 'trilha.py')?.lineno
      ?? error.traceback?.[0]?.lineno ?? trace.line;
    // Skulpt may report EOF one line past the final line in the editor.
    const line = sourceLine ? Math.min(sourceLine, code.split('\n').length) : null;
    const message = error instanceof Error ? error.message : String(error).replace(/ on line \d+$/, '');
    postMessage({ type: 'error', message, line });
  }
}

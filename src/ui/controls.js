const byId = id => document.getElementById(id);
export function controls(handlers) {
  const buttons = ['step', 'run', 'reset', 'starter', 'continue'];
  for (const name of buttons) byId(name).onclick = handlers[name];

  return function update(state, ui, text, allDone) {
    const { mode, status, success, last, prediction } = state;
    const idle = ['idle', 'ended', 'error'].includes(status);
    const allowed = idle || status === 'paused';
    const choosing = mode === 'predict' && prediction === null;
    for (const name of buttons) byId(name).setAttribute('aria-label', ui[name]);
    byId('run').hidden = mode === 'run' || mode === 'predict';
    byId('run').disabled = !allowed;
    byId('step').hidden = choosing;
    byId('step').disabled = !allowed && status !== 'input';
    byId('starter').hidden = !idle || !(mode === 'inspect' || (mode === 'make' && state.empty));
    byId('starter').textContent = mode === 'inspect' ? text.edit : ui.starter;
    byId('starter').removeAttribute('aria-label');
    byId('continue').hidden = !success || last;
    byId('completion').hidden = !success;
    byId('completion').lastElementChild.textContent = allDone ? ui.finished : ui.done;
  };
}

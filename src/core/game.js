import { route } from './navigation.js';
import { execution } from './state.js';
import { loadProgress, saveProgress } from './progress.js';
import { interfaceText } from './i18n.js';
import { Editor } from '../editor/editor.js';
import { Runtime } from '../python/runtime.js';
import { createTour } from '../ui/tour.js';
import { controls } from '../ui/controls.js';
import { dialogue } from '../ui/dialogue.js';
import { explain } from '../ui/instructions.js';
import { navigatorUI } from '../ui/navigator.js';
import { advance } from '../primm/run.js';
import { predict } from '../primm/predict.js';
import { investigate } from '../primm/investigate.js';
import { verifyOutput } from './verification.js';
import { modify } from '../primm/modify.js';
import { make } from '../primm/make.js';

export function startGame() {
  const progress = loadProgress();
  const tour = createTour();
  const runtime = new Runtime(onRuntime);
  let verification;
  const editor = new Editor(document.querySelector('#editor'), edit);
  const scene = dialogue(answer, choose);
  const navigation = navigatorUI(visit, language);
  const update = controls({
    step: () => state.status === 'input' ? document.querySelector('#reply').requestSubmit() : execute(false),
    run: () => execute(true),
    reset: restart,
    continue: () => visit(index + 1)
  });
  let index, state, phase, text, ui;
  const drafts = new Map();
  const key = () => progress.locale + '/' + route[index].id;

  function render() {
    const allDone = route.filter(entry => entry.level === route[index].level)
      .every(entry => progress.completed.includes(entry.id));
    update(state, ui, allDone);
  }

  function language(locale) {
    rememberDraft();
    progress.locale = locale;
    visit(index, true);
  }

  function rememberDraft() {
    if (!state || !editor.field) return;
    drafts.set(key(), editor.code);
  }

  function visit(position, changingLanguage = false) {
    const entry = route[position];
    if (!entry) return;
    if (!changingLanguage) rememberDraft();
    index = position;
    phase = entry.phase;
    ui = interfaceText[progress.locale];
    text = entry.world.texts[progress.locale];
    document.documentElement.lang = progress.locale;
    document.querySelector('#scene').setAttribute('aria-label', text.world);
    document.querySelector('#objective').textContent = text.objectives[entry.pi];
    progress.last = entry.id;
    saveProgress(progress);
    state = {
      indexInLevel: entry.pi, last: index === route.length - 1,
      mode: phase.stages[0]
    };
    const code = drafts.get(key()) ?? text[phase.source] ?? '';
    switch (state.mode) {
      case 'make': make(editor, code, text[phase.example]); break;
      case 'investigate': investigate(editor, code, phase.editableLine); break;
      case 'modify': modify(editor, code, phase.editableLine); break;
      default: editor.load({ mode: state.mode, code });
    }
    navigation(index, progress, ui);
    prepare();
    tour.show(state.prediction ? 'run' : state.mode, ui.tips);
  }

  function cleanSlate() {
    runtime.stop();
    verification?.stop();
    verification = null;
    Object.assign(state, execution());
    editor.lock(false);
    editor.trace(null, state.executed);
    editor.error(null);
    scene.reset(ui);
    if (state.prediction) scene.showPrediction(state.prediction.label, ui.prediction);
  }

  function restart() {
    if (state.prediction) {
      delete progress.predictions[progress.last];
      saveProgress(progress);
    }
    prepare();
  }

  function prepare() {
    state.prediction = null;
    cleanSlate();
    if (state.mode === 'predict') {
      state.prediction = predict(scene, text.choices, progress.predictions[progress.last]);
      if (state.prediction) scene.showPrediction(state.prediction.label, ui.prediction);
    }
    explain(state.prediction ? text.predictReady : text.intro[state.indexInLevel]);
    render();
  }

  function edit() {
    if (state.status !== 'idle') restart();
    render();
  }

  function choose(choice) {
    state.prediction = choice;
    progress.predictions[progress.last] = choice.id;
    saveProgress(progress);
    scene.showPrediction(choice.label, ui.prediction);
    explain(text.predictReady);
    render();
    document.querySelector('#step').focus({ preventScroll: true });
    tour.show('run', ui.tips);
  }

  function execute(automatic) {
    if (automatic && state.mode !== 'make') return;
    if (state.mode === 'predict' && (state.status === 'ended' || state.status === 'error')) {
      restart();
      document.querySelector('#choices button')?.focus({ preventScroll: true });
      return;
    }
    if (state.status === 'paused') {
      state.automatic = automatic;
      resume();
      return;
    }
    if (!['idle', 'ended', 'error'].includes(state.status)) return;
    if (!editor.code.trim()) {
      explain(ui.empty);
      editor.focus();
      return;
    }
    cleanSlate();
    state.status = 'loading';
    state.automatic = automatic;
    editor.lock(true);
    render();
    runtime.start(editor.code);
  }

  function resume() {
    const line = state.pending;
    if (state.mode === 'make') explain(text.makeRunning);
    else explain(text[phase.hints ?? 'lines'][line - 1] ?? text.makeRunning);
    advance(state, editor, runtime);
    render();
  }

  function onLine(line) {
    if (state.automatic && state.mode === 'make' && state.active !== null) {
      state.active = line;
      state.executed.add(line);
      editor.trace(line, state.executed);
      return;
    }
    state.pending = line;
    if (!state.active) return resume();
    state.status = 'paused';
    render();
  }

  function output(chunk) {
    state.output += chunk;
    if (state.answers.length) state.afterInput += chunk;
    const speech = state.answers.length ? state.afterInput : state.output;
    if (speech.trim()) scene.speak(speech.replace(/\n$/, ''));
  }

  function answer(value) {
    if (state.status !== 'input') return;
    if (phase.remember === 'name') {
      progress.name = value.trim();
      saveProgress(progress);
    }
    state.answers.push(value);
    state.afterInput = '';
    state.status = 'running';
    if (!state.automatic) explain(phase.remember === 'name' ? text.ready : text.makeRunning);
    render();
    runtime.answer(value);
  }

  function finish() {
    const result = phase.evaluate({ ...state, code: editor.code }, text);
    if (result.check) {
      state.status = 'testing';
      verification = verifyOutput(result.check, valid => {
        verification = null;
        complete(valid ? result : { ok: false, hint: 'retry' });
      });
      return;
    }
    complete(result);
  }

  function complete(result) {
    state.status = 'ended';
    editor.lock(false);
    state.success = result.ok;
    if (result.ok && !progress.completed.includes(progress.last)) {
      progress.completed.push(progress.last);
      saveProgress(progress);
      navigation(index, progress, ui);
    }
    if (state.prediction) {
      scene.showPrediction(state.prediction.label, result.correct ? ui.correct : ui.incorrect, result.correct);
    }
    const message = result.hint === 'lines' ? text.lines[2] : text[result.hint];
    explain(typeof message === 'function' ? message(state.prediction) : message);
    render();
  }

  function onRuntime(event) {
    switch (event.type) {
      case 'line': onLine(event.line); break;
      case 'output': output(event.text); break;
      case 'input':
        state.status = 'input';
        scene.ask(event.prompt);
        explain(phase.remember === 'name' ? text.lines[1] : text.makeInput);
        render();
        break;
      case 'done': finish(); break;
      case 'error':
        state.status = 'error';
        editor.lock(false);
        editor.trace(null, state.executed);
        editor.error(event.line);
        explain(ui.error(event.line) + ' ' + event.message, true);
        render();
        break;
    }
  }

  visit(Math.max(0, route.findIndex(entry => entry.id === progress.last)));
}

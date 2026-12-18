const KEY = 'pips-trail:tips:1';

// As fases compostas apresentam a ajuda à medida que liberam cada interação.
const editorTips = {
  run: ['read'],
  predict: ['read', 'predict'],
  investigate: ['editor', 'investigate'],
  inspect: ['editor', 'investigate', 'modify'],
  modify: ['region'],
  make: ['make']
};

export function tipSession(storage) {
  let seen = new Set();
  let skipped = false;
  try {
    storage ??= window.sessionStorage;
    const saved = JSON.parse(storage.getItem(KEY));
    if (Array.isArray(saved?.seen)) seen = new Set(saved.seen);
    skipped = saved?.skipped === true;
  } catch {
    // A ajuda continua funcionando em memória se o armazenamento estiver bloqueado.
  }

  function save() {
    try {
      storage?.setItem(KEY, JSON.stringify({ seen: [...seen], skipped }));
    } catch { /* A navegação não depende da gravação. */ }
  }

  return {
    pending(mode) {
      if (skipped) return [];
      const ids = ['objective', ...editorTips[mode], 'hint'];
      if (mode !== 'predict') ids.push('step');
      if (mode === 'make') ids.push('run');
      ids.push('reset', 'navigation', 'levels', 'language');
      return ids.filter(id => !seen.has(id));
    },
    show(id) {
      seen.add(id);
      // Estas versões da dica já apresentam o editor.
      if (id === 'read' || id === 'make' || id === 'region') seen.add('editor');
      save();
    },
    skip() {
      skipped = true;
      save();
    }
  };
}

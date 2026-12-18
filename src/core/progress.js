// Apenas o progresso e as informações usadas na narrativa sobrevivem à sessão.
const KEY = 'pips-trail:1';

export function loadProgress(storage) {
  let saved;
  try {
    saved = JSON.parse((storage ?? window.localStorage).getItem(KEY));
  } catch {
    // A navegação continua livre se o navegador bloquear o armazenamento.
  }
  return {
    name: typeof saved?.name === 'string' ? saved.name : '',
    locale: saved?.locale === 'en' ? 'en' : 'pt-BR',
    predictions: Object.fromEntries(Object.entries(saved?.predictions ?? {})
      .filter(([, choice]) => typeof choice === 'string')),
    last: typeof saved?.last === 'string' ? saved.last : '',
    completed: Array.isArray(saved?.completed) ? saved.completed.filter(id => typeof id === 'string') : []
  };
}

export function saveProgress(progress, storage) {
  try {
    (storage ?? window.localStorage).setItem(KEY, JSON.stringify(progress));
  } catch {
    // Durante esta visita os dados permanecem em memória.
  }
}

import { route } from '../core/navigation.js';

export function navigatorUI(go, changeLanguage) {
  const byId = id => document.getElementById(id);
  const quick = byId('shortcuts');
  const current = byId('current');
  const catalog = byId('catalog');
  const list = byId('world-list');
  const previous = byId('previous');
  const next = byId('next');
  const levels = byId('levels');
  const languages = document.querySelector('.language-choice');
  const flags = languages.querySelectorAll('button[data-locale]');

  function toggle(open) {
    quick.hidden = !open;
    current.setAttribute('aria-expanded', String(open));
  }
  current.onclick = () => toggle(quick.hidden);
  document.addEventListener('click', event => {
    if (!byId('phase-switch').contains(event.target)) toggle(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !quick.hidden) {
      toggle(false);
      current.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!byId('phase-switch').contains(event.target)) toggle(false);
  });
  levels.onclick = () => catalog.showModal();
  byId('close').onclick = () => catalog.close();
  catalog.onclick = event => {
    const rect = catalog.getBoundingClientRect();
    if (event.target === catalog && (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom)) catalog.close();
  };
  for (const flag of flags) {
    flag.onclick = () => {
      if (flag.getAttribute('aria-pressed') !== 'true') changeLanguage(flag.dataset.locale);
    };
  }

  function updateLanguage(locale, label) {
    languages.setAttribute('aria-label', label);
    for (const flag of flags) {
      flag.setAttribute('aria-pressed', String(flag.dataset.locale === locale));
    }
  }

  function phaseButton(index, active, progress, ui) {
    const item = route[index];
    const btn = document.createElement('button');
    btn.className = 'phase-link';
    btn.textContent = ui.level + ' ' + item.number;
    if (index === active) btn.setAttribute('aria-current', 'step');
    if (progress.completed.includes(item.id)) {
      btn.insertAdjacentHTML('beforeend', '<svg aria-hidden="true"><use href="./assets/icons.svg#check"/></svg>');
      btn.setAttribute('aria-label', btn.textContent + ', ' + ui.done);
    }
    btn.onclick = () => {
      if (catalog.open) catalog.close();
      toggle(false);
      if (index !== active) go(index);
      else current.focus();
    };
    return btn;
  }
  return function update(index, progress, ui) {
    const selected = route[index];
    const caption = ui.level + ' ' + selected.number;
    document.querySelector('nav').setAttribute('aria-label', ui.navigation);
    current.firstElementChild.textContent = caption;
    current.setAttribute('aria-label', caption + ', ' + ui.current);
    byId('catalog-title').textContent = ui.levels;
    byId('close').setAttribute('aria-label', ui.close);
    levels.lastElementChild.textContent = ui.levels;
    levels.setAttribute('aria-label', ui.levels);
    previous.setAttribute('aria-label', ui.previous);
    next.setAttribute('aria-label', ui.next);
    previous.disabled = index === 0;
    next.disabled = index === route.length - 1;
    previous.onclick = () => go(index - 1);
    next.onclick = () => go(index + 1);
    quick.replaceChildren();
    list.replaceChildren();
    for (const [i, item] of route.entries()) {
      const copy = item.world.texts[progress.locale];
      if (!item.pi && !item.li) {
        const h3 = document.createElement('h3');
        h3.textContent = ui.world + ' ' + (item.wi+1) + ' · ' + copy.world;
        list.append(h3);
      }
      if (!item.pi) {
        const p = document.createElement('p');
        p.textContent = ui.level + ' ' + (item.li+1) + ' · ' + copy.level;
        list.append(p);
      }
      list.append(phaseButton(i, index, progress, ui));
      if (item.level === selected.level) quick.append(phaseButton(i, index, progress, ui));
    }
    updateLanguage(progress.locale, ui.language);
  };
}

import { tipSession } from '../core/tips.js';

const targets = {
  objective: '#objective', editor: '#editor', read: '#editor', make: '#editor',
  hint: '#hint', step: '#step', run: '#run', reset: '#reset',
  navigation: '#previous, #current, #next', levels: '#levels', language: '.language-choice',
  predict: '#choices', investigate: '#editor .py-message',
  modify: '#modify', region: '#editor .py-editable'
};

const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

function bounds(nodes) {
  const rects = nodes.map(node => node.getBoundingClientRect());
  return {
    left: Math.min(...rects.map(r => r.left)), right: Math.max(...rects.map(r => r.right)),
    top: Math.min(...rects.map(r => r.top)), bottom: Math.max(...rects.map(r => r.bottom))
  };
}

// O recorte e o cartão acompanham os elementos reais, inclusive após girar a tela.
function position(card, spot, nodes) {
  const { left, top, right, bottom } = bounds(nodes);
  const { innerWidth: w, innerHeight: h } = window;
  const margin = 12, gap = 20;
  const x = (left + right) / 2, y = (top + bottom) / 2;
  const cw = card.offsetWidth, ch = card.offsetHeight;
  const pad = Math.max(0, Math.min(5, left - 2, w - right - 2, top - 2, h - bottom - 2));
  Object.assign(spot.style, {
    left: left - pad + 'px', top: top - pad + 'px',
    width: right - left + pad * 2 + 'px', height: bottom - top + pad * 2 + 'px'
  });

  const free = {
    below: h - bottom - ch, above: top - ch,
    left: left - cw, right: w - right - cw
  };
  const order = bottom - top > h / 3
    ? ['left', 'right', 'below', 'above']
    : ['below', 'above', 'left', 'right'];
  const side = order.find(s => free[s] >= gap + margin)
    ?? order.reduce((a, b) => free[a] > free[b] ? a : b);
  const cx = side === 'left' ? left - gap - cw : side === 'right' ? right + gap : x - cw / 2;
  // Ao lado da IDE, alinhe o cartão às primeiras linhas, acima de Pip.
  const sideTop = nodes[0].id === 'editor' ? top - ch * .45 : y - ch / 2;
  const cy = side === 'above' ? top - gap - ch : side === 'below' ? bottom + gap : sideTop;
  const cardLeft = clamp(cx, margin, w - cw - margin);
  const cardTop = clamp(cy, margin, h - ch - margin);
  card.dataset.side = side;
  card.style.left = cardLeft + 'px';
  card.style.top = cardTop + 'px';
  card.style.setProperty('--anchor-x', clamp(x - cardLeft, 22, cw - 22) + 'px');
  card.style.setProperty('--anchor-y', clamp(y - cardTop, 22, ch - 22) + 'px');
}

export function createTour() {
  const session = tipSession();
  const dialog = document.querySelector('#tour');
  const card = dialog.querySelector('#tour-card');
  const spot = dialog.querySelector('#tour-spot');
  const next = dialog.querySelector('#tour-next');
  const skip = dialog.querySelector('#tour-skip');
  let tips, queue, index;
  const align = () => {
    if (dialog.open) position(card, spot, queue[index].nodes);
  };
  const observer = new ResizeObserver(align);

  function display() {
    const { id, nodes } = queue[index];
    const [title, copy] = tips[id];
    const last = index === queue.length - 1;
    dialog.dataset.tip = id;
    dialog.querySelector('#tour-count').textContent = tips.count(index + 1, queue.length);
    dialog.querySelector('#tour-title').textContent = title;
    dialog.querySelector('#tour-copy').textContent = copy;
    skip.textContent = tips.skip;
    skip.title = tips.skipTitle;
    next.firstElementChild.textContent = last ? tips.done : tips.next;
    next.querySelector('use').setAttribute('href', './assets/icons.svg#' + (last ? 'check' : 'right'));
    if (!dialog.open) dialog.showModal();
    const rect = bounds(nodes);
    if (rect.bottom > innerHeight || rect.top < 0) nodes[0].scrollIntoView({ block: 'center' });
    align();
    observer.disconnect();
    observer.observe(card);
    nodes.forEach(node => observer.observe(node));
    session.show(id);
  }

  function finish() {
    observer.disconnect();
    window.removeEventListener('resize', align);
    window.removeEventListener('scroll', align);
    dialog.close();
    queue = [];
  }
  skip.onclick = () => {
    session.skip();
    finish();
  };
  dialog.oncancel = event => {
    event.preventDefault();
    skip.click();
  };
  next.onclick = () => {
    if (index === queue.length - 1) return finish();
    index++;
    display();
  };

  return {
    show(mode, labels) {
      if (dialog.open) return;
      tips = labels;
      queue = session.pending(mode).map(id => ({
        id, nodes: [...document.querySelectorAll(targets[id])].filter(node => node.getClientRects().length)
      })).filter(tip => tip.nodes.length);
      if (!queue.length) return;
      index = 0;
      window.addEventListener('resize', align);
      window.addEventListener('scroll', align);
      display();
    }
  };
}

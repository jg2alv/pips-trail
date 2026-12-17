import hello from './levels/01-hello-world/level.js';
import pt from './locales/pt-BR.js';
import en from './locales/en.js';

export default {
  id: 'night-crossing',
  levels: [hello],
  texts: { 'pt-BR': pt, en }
};

import intro from './phases/01-introduction.js';
import greeting from './phases/02-greeting.js';
import prediction from './phases/03-prediction.js';
import correction from './phases/04-correction.js';
import creation from './phases/05-creation.js';

export default { id: 'hello-world', phases: [intro, greeting, prediction, correction, creation] };

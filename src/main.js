import { startGame } from './core/game.js';
import { startCrossing } from './worlds/01-night-crossing/scene.js';

startGame();
startCrossing(document.querySelector('#crossing'));

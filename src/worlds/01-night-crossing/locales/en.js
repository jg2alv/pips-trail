const hello = 'print("Hello! I am Pip.")';
const ask = 'name = input("What is your name? ")';
export default {
  world: 'Night Crossing',
  level: 'Hello, world!',
  code: [hello, ask, 'print("Nice to meet you,", name)'].join('\n'),
  trail: 'trail = "Moon Path"\nprint(trail)',
  clue: 'clue = "light"\nprint("Follow the", clue)',
  broken: [hello, ask, 'print("Nice to meet you, name")'].join('\n'),
  favoriteColor: 'color = input("Favorite color? ")\nprint("Your favorite color is", color)',
  choices: [
    { id: 'literal', label: 'Follow the clue', reason: 'Without quotes, `clue` gives “light”. Use `"clue"` to show the word itself.' },
    { id: 'value', label: 'Follow the light' },
    { id: 'comma', label: 'Follow the, light', reason: 'The comma separates the parts in the code. `print()` puts a space between them.' }
  ],
  objectives: [
    'Pip wants company to cross the stream. Tell her your name and see how she greets you.',
    'Give the trail a new name. Change the text in quotes and see what Pip announces.',
    'Pip found a clue by the stream. What will she say when the code runs?',
    'Pip wants to greet you by name. Fix the last line to use your answer.',
    'Pip would like to know you better. Write a question and display the answer.'
  ],
  intro: [
    'Use Step to run the first line.\n`print()` shows the message in quotes.',
    'The `=` sign links `trail` to the text in quotes.\nUse Step to try a new name.',
    'Choose the output you expect. Look at the quotes and the comma on line 2.',
    'Try changing the text inside the quotes.\nUse Edit section to change the line.',
    'Use `input()` to ask and `print()` to show the answer.'
  ],
  lines: [
    '`print()` shows the text in quotes.\nTake another step to see the question.',
    '`input()` asks a question and waits for your reply. Here, `name` keeps what you type.',
    'The comma separates the greeting from the answer. Here, `name` refers to what you typed.'
  ],
  trailLines: [
    '`trail` now holds the name in quotes.\nTake another step to display it.',
    '`print(trail)` shows the name you chose.'
  ],
  clueLines: [
    'The first line sets `clue` to “light”.\nUse Step to check your prediction.',
    '`print()` shows the result in the scene.'
  ],
  ready: 'Your reply is now in `name`. Use Step to see what Pip says.',
  predictReady: 'Use Step to check your prediction.\nUse Restart to choose again.',
  literal: 'The quotes include the word `name`. Pip reads everything in quotes as text.',
  predicted: 'You got it! `clue` gives “light” and `print()` adds a space between the two parts.',
  compare: choice => choice.reason,
  unchanged: 'Choose a name other than “Moon Path” and try it with Step.',
  changed: 'You renamed the trail! `print(trail)` showed the new value of `trail`.',
  edit: 'Edit section',
  inspect: 'Pip said the words exactly as written.\nUse Edit section to fix the line.',
  modify: 'Edit from line 3. Try a comma between the message and `name`.',
  retry: 'Pip didn’t use your answer yet. Try moving `name` outside the quotes and run again.',
  fixed: 'Now the greeting changes with your reply.\nTry running it with another name.',
  makeInput: 'Your program is waiting for an answer.\nType in the box near Pip.',
  makeRunning: 'Follow the highlighted line and watch Pip’s response.',
  makeRetry: 'Try keeping the reply from `input()` and using `print()` to display it.',
  makeDone: 'You created a conversation with Pip! Try a new question if you like.',
  blankAnswer: 'Try typing something so you can see how your reply appears in Pip’s words.'
};

const hello = 'print("Hello! I am Pip.")';
const ask = 'name = input("What is your name? ")';
const question = 'print("What glows on the bank?")';
export default {
  world: 'Night Crossing',
  level: 'Hello, world!',
  code: [hello, ask, 'print("Nice to meet you,", name)'].join('\n'),
  echo: [question, question].join('\n'),
  clue: 'clue = "light"\nprint("Follow the", clue)',
  crossing: 'clue = "Follow the light"\npath = "across the stones"\nprint("clue", "path")',
  direction: 'Follow the light across the stones',
  otherRoute: 'clue = "Follow the stream"\npath = "to the bridge"',
  otherDirection: 'Follow the stream to the bridge',
  signal: 'signal = input("What is the signal? ")\nprint("Starting signal:", signal)',
  choices: [
    { id: 'literal', label: 'Follow the clue', reason: 'Without quotes, `clue` gives “light”. Use `"clue"` to show the word itself.' },
    { id: 'value', label: 'Follow the light' },
    { id: 'comma', label: 'Follow the, light', reason: 'The comma separates the parts in the code. `print()` puts a space between them.' }
  ],
  objectives: [
    'Pip wants company to cross the stream. Tell her your name and see how she greets you.',
    'An echo repeats Pip’s question. Change the second message into an answer.',
    'The lantern reveals a clue on a stone. What will Pip say when she reads it?',
    'The light reveals a path across the stream. Join both parts of the clue in one message.',
    'Pip is waiting for a signal to cross. Ask what the signal will be and show the reply.'
  ],
  intro: [
    'Use Step to run the first line.\n`print()` shows the message in quotes.',
    'Edit the text in the second `print()`.\nUse Step twice to compare the messages.',
    'Choose the output you expect. Look at the quotes and the comma on line 2.',
    'Edit line 3 to show the values of `clue` and `path` in that order.',
    'Use `input()` to ask for the signal and `print()` to show it.'
  ],
  lines: [
    '`print()` shows the text in quotes.\nTake another step to see the question.',
    '`input()` asks a question and waits for your reply. Here, `name` keeps what you type.',
    'The comma separates the greeting from the answer. Here, `name` refers to what you typed.'
  ],
  echoLines: [
    'The first `print()` asks the question.\nUse Step to see the next message.',
    'Each `print()` shows the text inside its own quotes.'
  ],
  crossingLines: [
    '`clue` holds the first part of the message on the stone.',
    '`path` holds the second part of the message.',
    'Watch how `print()` joins both parts of the clue.'
  ],
  clueLines: [
    'The first line sets `clue` to “light”.\nUse Step to check your prediction.',
    '`print()` shows the result in the scene.'
  ],
  ready: 'Your reply is now in `name`. Use Step to see what Pip says.',
  predictReady: 'Use Step to check your prediction. After the last line, Step lets you choose again.',
  predicted: 'You got it! `clue` gives “light” and `print()` adds a space between the two parts.',
  compare: choice => choice.reason,
  unchanged: 'The echo needs an answer. Replace the second question with something you see.',
  changed: 'Only the second message changed. A light glows on the bank!',
  retry: 'In quotes, `"clue"` is text. Use `clue` and `path` without quotes in `print()`.',
  fixed: 'Pip knows which way to go! All you need now is a signal to set off.',
  makeInput: 'Your program is waiting for an answer.\nType in the box near Pip.',
  makeRunning: 'Follow the highlighted line and watch Pip’s response.',
  makeRetry: 'Try keeping the reply from `input()` and using `print()` to display it.',
  makeDone: 'Pip knows the signal. Time to cross the stream!',
  blankAnswer: 'Try typing something so you can see how your reply appears in Pip’s words.'
};

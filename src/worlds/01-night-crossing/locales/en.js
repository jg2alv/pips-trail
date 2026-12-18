const hello = 'print("Hello! I am Pip.")';
const ask = 'name = input("What is your name? ")';
export default {
  world: 'Night Crossing',
  level: 'Hello, world!',
  code: [hello, ask, 'print("Nice to meet you,", name)'].join('\n'),
  broken: [hello, ask, 'print("Nice to meet you, name")'].join('\n'),
  favoriteColor: 'color = input("Favorite color? ")\nprint("Your favorite color is", color)',
  sample: 'Lucas',
  choices: ['Nice to meet you, Lucas', 'Nice to meet you, name', 'Nice to meet you,'],
  welcome: name => `Welcome back, ${name}!`,
  messages: ['Shall we go together?', name => `How do you say hello, ${name}?`, '', 'Why did I say “name”?', name => `Tell me more about yourself, ${name}!`],
  objectives: [
    'Pip wants company to cross the stream. Tell her your name and see how she greets you.',
    'How do you say hello? Change Pip’s first message and try the conversation.',
    'Imagine the reply is Lucas. Choose the bubble with Pip’s final words.',
    'Pip said “name” instead of the reply. Fix the final message so she uses the name you type.',
    'Pip would like to know you better. Write a question and display the answer.'
  ],
  intro: [
    'Use Step to run the first line.\n`print()` shows the message in quotes.',
    'Edit the highlighted text inside the quotes.\nThen use Step to try the conversation.',
    'What happens when `name` is in quotes?\nChoose a bubble to try your prediction.',
    'Try changing the text inside the quotes.\nUse Edit section to change the line.',
    'Use `input()` to ask and `print()` to show the answer.'
  ],
  lines: [
    '`print()` shows the text in quotes.\nTake another step to hear the question.',
    '`input()` asks a question and waits for your reply. Here, `name` keeps what you type.',
    'The comma separates the greeting from the answer. Here, `name` refers to what you typed.'
  ],
  ready: 'Your reply is now in `name`. Use Step to see what Pip says.',
  predictReady: 'You made a prediction! Use Step to check it one line at a time.',
  sampleReady: 'For this exercise the answer is Lucas.\nConfirm to continue.',
  literal: 'The quotes include the word `name`. Pip reads everything in quotes as text.',
  predicted: 'You predicted it! In quotes, `name` is part of the message.',
  compare: choice => `You chose “${choice}”.\nIn quotes, \`name\` is just text.`,
  unchanged: 'Try changing the first message. The question and the reply stay the same.',
  changed: 'You changed the greeting! The rest of the conversation still works.',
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

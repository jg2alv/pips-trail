const hello = 'print("Olá! Eu sou a Pip.")';
const ask = 'nome = input("Como posso te chamar? ")';
const greet = 'print("Muito prazer,", nome)';
const question = 'print("O que brilha na margem?")';

export default {
  world: 'Travessia noturna',
  level: 'Olá, mundo!',
  code: [hello, ask, greet].join('\n'),
  echo: [question, question].join('\n'),
  clue: 'pista = "luz"\nprint("Siga a", pista)',
  crossing: 'pista = "Siga a luz"\ncaminho = "pelas pedras"\nprint("pista", "caminho")',
  direction: 'Siga a luz pelas pedras',
  otherRoute: 'pista = "Siga o rio"\ncaminho = "até a ponte"',
  otherDirection: 'Siga o rio até a ponte',
  signal: 'sinal = input("Qual é o sinal? ")\nprint("Sinal de partida:", sinal)',
  choices: [
    { id: 'literal', label: 'Siga a pista', reason: 'Sem aspas, `pista` representa o valor “luz”. Para mostrar a palavra, use `"pista"`.' },
    { id: 'value', label: 'Siga a luz' },
    { id: 'comma', label: 'Siga a, luz', reason: 'A vírgula separa as partes no código. O `print()` coloca um espaço entre elas.' }
  ],
  objectives: [
    'Pip quer companhia para atravessar o riacho. Diga seu nome e veja como ela te cumprimenta.',
    'O eco repete a pergunta de Pip. Troque a segunda fala por uma resposta.',
    'A lanterna ilumina uma pista na pedra. O que Pip vai dizer ao ler a pista?',
    'A luz revela o caminho pelo riacho. Junte as duas partes da pista em uma só fala.',
    'Pip espera um sinal para atravessar. Pergunte qual será o sinal e mostre a resposta.'
  ],
  intro: [
    'Use Passo para executar a primeira linha.\n`print()` mostra a mensagem entre aspas.',
    'Mude só o texto do segundo `print()`.\nUse Passo duas vezes e compare as falas.',
    'Escolha uma previsão no cenário. Observe as aspas e a vírgula na segunda linha.',
    'Edite a linha 3 para mostrar os valores de `pista` e `caminho`, nessa ordem.',
    'Use `input()` para pedir o sinal e `print()` para mostrá-lo.'
  ],
  lines: [
    '`print()` mostra a mensagem entre aspas.\nDê mais um passo para ver a pergunta.',
    '`input()` faz uma pergunta e espera sua resposta.\nAqui, `nome` guarda o que você digitar.',
    'A vírgula separa a saudação e a resposta.\nAqui, `nome` representa o que você digitou.'
  ],
  echoLines: [
    'O primeiro `print()` faz a pergunta.\nUse Passo para ver a segunda fala.',
    'Cada `print()` mostra o texto que está entre as suas aspas.'
  ],
  crossingLines: [
    '`pista` guarda a primeira parte da frase que Pip encontrou na pedra.',
    '`caminho` guarda a segunda parte da frase.',
    'Veja como `print()` junta as duas partes da pista.'
  ],
  clueLines: [
    'A primeira linha associa `pista` ao texto “luz”.\nUse Passo para conferir sua previsão.',
    '`print()` mostra o resultado no cenário.'
  ],
  ready: 'A resposta já está em `nome`. Use Passo para descobrir o que Pip vai dizer.',
  predictReady: 'Confira sua previsão com Passo. Depois da última linha, Passo abre as opções de novo.',
  predicted: 'Acertou! `pista` vale “luz” e `print()` separa as duas partes com um espaço.',
  compare: choice => choice.reason,
  unchanged: 'O eco precisa de uma resposta. Troque a segunda pergunta por algo que você vê.',
  changed: 'A pergunta ficou igual e só a segunda fala mudou. Uma luz brilha na margem!',
  retry: 'Entre aspas, `"pista"` é texto. Use `pista` e `caminho` sem aspas no `print()`.',
  fixed: 'Agora Pip sabe por onde ir! Falta combinar o sinal de partida.',
  makeInput: 'O programa está esperando sua resposta.\nDigite no campo ao lado de Pip.',
  makeRunning: 'Acompanhe a linha destacada e o que muda na conversa com Pip.',
  makeRetry: 'Experimente guardar a resposta de `input()` e mostrar esse valor com `print()`.',
  makeDone: 'Pip já sabe o sinal de partida. A travessia pode começar!',
  blankAnswer: 'Teste com uma resposta que tenha algum texto para ver como ela aparece na fala de Pip.'
};

const hello = 'print("Olá! Eu sou a Pip.")';
const ask = 'nome = input("Como posso te chamar? ")';
const greet = 'print("Muito prazer,", nome)';
const literal = 'print("Muito prazer, nome")';

export default {
  world: 'Travessia noturna',
  level: 'Olá, mundo!',
  code: [hello, ask, greet].join('\n'),
  trail: 'trilha = "Caminho da Lua"\nprint(trilha)',
  clue: 'pista = "luz"\nprint("Siga a", pista)',
  broken: [hello, ask, literal].join('\n'),
  favoriteColor: 'cor = input("Sua cor favorita? ")\nprint("Sua cor favorita é", cor)',
  choices: [
    { id: 'literal', label: 'Siga a pista', reason: 'Sem aspas, `pista` representa o valor “luz”. Para mostrar a palavra, use `"pista"`.' },
    { id: 'value', label: 'Siga a luz' },
    { id: 'comma', label: 'Siga a, luz', reason: 'A vírgula separa as partes no código. O `print()` coloca um espaço entre elas.' }
  ],
  objectives: [
    'Pip quer companhia para atravessar o riacho. Diga seu nome e veja como ela te cumprimenta.',
    'Dê um novo nome à trilha. Mude o texto entre aspas e veja o que Pip anuncia.',
    'Pip encontrou uma pista perto do riacho. O que ela vai dizer ao executar o código?',
    'Pip deve cumprimentar você pelo nome. Corrija a última linha para usar a resposta.',
    'Pip quer conhecer você melhor. Escreva uma pergunta e mostre a resposta na tela.'
  ],
  intro: [
    'Use Passo para executar a primeira linha.\n`print()` mostra a mensagem entre aspas.',
    'O sinal `=` liga `trilha` ao texto escolhido.\nUse Passo para testar o novo nome.',
    'Escolha uma previsão no cenário. Observe as aspas e a vírgula na segunda linha.',
    'Experimente trocar o texto entre as aspas.\nUse Modificar trecho para editar a linha.',
    'Use `input()` para perguntar e `print()` para mostrar o que você ouviu.'
  ],
  lines: [
    '`print()` mostra a mensagem entre aspas.\nDê mais um passo para ver a pergunta.',
    '`input()` faz uma pergunta e espera sua resposta.\nAqui, `nome` guarda o que você digitar.',
    'A vírgula separa a saudação e a resposta.\nAqui, `nome` representa o que você digitou.'
  ],
  trailLines: [
    'Agora `trilha` guarda o nome entre aspas.\nO próximo passo vai mostrar esse nome.',
    '`print(trilha)` mostra o nome que você escolheu.'
  ],
  clueLines: [
    'A primeira linha associa `pista` ao texto “luz”.\nUse Passo para conferir sua previsão.',
    '`print()` mostra o resultado no cenário.'
  ],
  ready: 'A resposta já está em `nome`. Use Passo para descobrir o que Pip vai dizer.',
  predictReady: 'Use Passo para conferir sua previsão.\nPara escolher de novo, use Reiniciar.',
  literal: 'As aspas incluem a palavra `nome`. Pip lê tudo o que está dentro delas como texto.',
  predicted: 'Acertou! `pista` vale “luz” e `print()` separa as duas partes com um espaço.',
  compare: choice => choice.reason,
  unchanged: 'Escolha um nome diferente de “Caminho da Lua” e teste com Passo.',
  changed: 'Você mudou o nome da trilha! `print(trilha)` mostrou o novo valor de `trilha`.',
  edit: 'Modificar trecho',
  inspect: 'A palavra entre aspas saiu como foi escrita.\nUse Modificar trecho para fazer a correção.',
  modify: 'Edite a partir da linha 3. Separe a mensagem e `nome` com uma vírgula.',
  retry: 'Pip ainda não usou a resposta. Tente deixar `nome` fora das aspas e teste outra vez.',
  fixed: 'Agora a fala muda conforme a resposta.\nExperimente executar com outro nome.',
  makeInput: 'O programa está esperando sua resposta.\nDigite no campo ao lado de Pip.',
  makeRunning: 'Acompanhe a linha destacada e o que muda na conversa com Pip.',
  makeRetry: 'Experimente guardar a resposta de `input()` e mostrar esse valor com `print()`.',
  makeDone: 'Você criou uma conversa com Pip! Pode mudar a pergunta e testar de novo.',
  blankAnswer: 'Teste com uma resposta que tenha algum texto para ver como ela aparece na fala de Pip.'
};

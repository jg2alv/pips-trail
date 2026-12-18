const hello = 'print("Olá! Eu sou a Pip.")';
const ask = 'nome = input("Como posso te chamar? ")';
const greet = 'print("Muito prazer,", nome)';
const literal = 'print("Muito prazer, nome")';

export default {
  world: 'Travessia noturna',
  level: 'Olá, mundo!',
  code: [hello, ask, greet].join('\n'),
  broken: [hello, ask, literal].join('\n'),
  favoriteColor: 'cor = input("Sua cor favorita? ")\nprint("Sua cor favorita é", cor)',
  sample: 'Lucas',
  choices: ['Muito prazer, Lucas', 'Muito prazer, nome', 'Muito prazer,'],
  welcome: name => `Que bom que voltou, ${name}!`,
  messages: [
    'Vamos juntos?',
    name => `Como você diz oi, ${name}?`,
    '',
    'Por que eu disse “nome”?',
    name => `Quero conhecer você melhor, ${name}!`
  ],
  objectives: [
    'Pip quer companhia para atravessar o riacho. Diga seu nome e veja como ela te cumprimenta.',
    'Como você costuma dizer oi? Mude a primeira fala de Pip e teste a conversa.',
    'Imagine que a resposta seja Lucas. Escolha o balão com a última fala de Pip.',
    'Pip disse “nome” em vez da resposta. Corrija a última fala para que ela use o nome digitado.',
    'Pip quer conhecer você melhor. Escreva uma pergunta e mostre a resposta na tela.'
  ],
  intro: [
    'Use Passo para executar a primeira linha.\n`print()` mostra a mensagem entre aspas.',
    'Edite o texto destacado entre as aspas.\nDepois use Passo para testar a conversa.',
    'O que muda quando `nome` fica entre aspas?\nEscolha uma fala para testar sua previsão.',
    'Experimente trocar o texto entre as aspas.\nUse Modificar trecho para editar a linha.',
    'Use `input()` para perguntar e `print()` para mostrar o que você ouviu.'
  ],
  lines: [
    '`print()` mostra a mensagem entre aspas.\nDê mais um passo para ouvir a pergunta.',
    '`input()` faz uma pergunta e espera sua resposta.\nAqui, `nome` guarda o que você digitar.',
    'A vírgula separa a saudação e a resposta.\nAqui, `nome` representa o que você digitou.'
  ],
  ready: 'A resposta já está em `nome`. Use Passo para descobrir o que Pip vai dizer.',
  predictReady: 'Previsão feita! Use Passo para conferir a fala de Pip, uma linha por vez.',
  sampleReady: 'Nesta experiência, a resposta é Lucas.\nConfirme para continuar.',
  literal: 'As aspas incluem a palavra `nome`. Pip lê tudo o que está dentro delas como texto.',
  predicted: 'Você previu a fala de Pip! Entre as aspas, `nome` faz parte da mensagem.',
  compare: choice => `Você escolheu “${choice}”.\nEntre aspas, \`nome\` é apenas texto.`,
  unchanged: 'Tente trocar a primeira mensagem.\nA pergunta e a resposta continuam iguais.',
  changed: 'Você mudou a saudação! O restante da conversa continua funcionando.',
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

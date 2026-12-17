# Mundo 1 — Travessia noturna

[Mecânica do jogo](../MECANICA.md) · [Princípios pedagógicos](../PRINCIPIOS.md)

A Travessia noturna abre a viagem de Pip. Este documento separa as decisões sobre a abertura das ideias de roteiro que ainda estão em discussão. As falas e o código de exemplo podem ser revistos. A apresentação segue as [definições de interface do jogo](../MECANICA.md#tela-única).

## Mundo — Comunicação

**Objetivo pedagógico.** Compreender como um programa recebe, utiliza e comunica informações.

**Situação inicial.** Na primeira visita, o jogador encontra Pip no cenário noturno, com o editor já aberto à direita. Pip se apresenta e pergunta como pode chamá-lo. O primeiro contato acontece dentro da própria atividade, sem prólogo ou tela de cadastro.

**Papel dos conceitos auxiliares.** A conversa dá uma finalidade às chamadas de função, ao texto entre aspas e à associação de uma resposta a um nome. Nesta abertura, basta compreender o que cada parte permite fazer. A exploração de tipos, variáveis e procedimentos poderá ganhar profundidade em outros momentos.

## Nível 1

O jogador acompanha uma conversa curta. Pip sabe se apresentar, mas precisa ouvir a resposta do jogador antes de cumprimentá-lo pelo nome. A ordem das instruções fica perceptível na própria troca de falas.

A experiência deve permitir que o jogador reconheça três ações.

1. Mostrar uma mensagem.
2. Fazer uma pergunta e aguardar uma resposta.
3. Usar a resposta em uma nova mensagem.

As chamadas de `print` e `input` aparecem desde o início com finalidades distintas. A explicação pode começar por “O texto entre aspas é a mensagem”. Os termos *função*, *argumento* e *string* podem entrar quando ajudarem a explicar o que o jogador observou. Uma chamada por linha facilita acompanhar cada ação e evita introduzir chamadas aninhadas na abertura.

## Nível 1.1

**Etapa do PRIMM — Executar.** O jogador acompanha a conversa uma instrução de cada vez e responde à pergunta no cenário. A primeira fase dispensa uma previsão ou um deslocamento inicial de Pip.

### O que aparece ao entrar

Pip está à esquerda, sobre a primeira pedra do riacho. A IDE flutua à direita, integrada à paisagem noturna. No canto superior direito, **Nível 1.1** identifica a primeira fase do nível 1. A navegação permanece disponível durante a conversa. A fase não tem título próprio.

**Acima do editor**, o contexto da conversa permanece visível durante toda a atividade.

> Pip quer companhia para atravessar o riacho. Diga seu nome e veja como ela te cumprimenta.

**No editor**, as três instruções aparecem desde o início, em blocos somente para leitura. Como há apenas um arquivo, `trilha.py`, o código começa logo abaixo do contexto, sem aba, nome de arquivo ou botão de fechar.

```python
print("Olá! Eu sou a Pip.")
nome = input("Como posso te chamar? ")
print("Muito prazer,", nome)
```

**No rodapé da IDE**, uma explicação curta acompanha a instrução em foco. Ela ocupa uma área fixa entre o código e os controles. O texto muda a cada passo, sem deslocar as linhas do programa.

**Na base da IDE**, aparecem dois botões com ícones, sem rótulos permanentes. Ao passar o ponteiro sobre as duas setas para a direita, o jogador vê a dica flutuante **Passo**. Sobre a seta circular, vê **Reiniciar**. O botão **Executar** fica oculto nesta fase de avanço manual.

### A conversa passo a passo

O jogador pode ler a explicação antes de avançar. A linha ativa permanece destacada enquanto seu efeito aparece no cenário.

| Linha | Explicação no rodapé da IDE | Interação no cenário |
| --- | --- | --- |
| **1** | “`print()` mostra informações. O texto entre aspas é a mensagem.” | Ao acionar **Passo**, o jogador vê o balão “Olá! Eu sou a Pip.” |
| **2** | “`input()` faz uma pergunta e espera sua resposta. Aqui, `nome` guarda o que você digitar.” | Pip pergunta “Como posso te chamar?” em um balão pequeno. Surge um campo de resposta com a dica “Pressione Enter para responder.” logo abaixo, fora do balão. A execução aguarda a confirmação nessa linha. |
| **3** | “A vírgula separa o que queremos mostrar. Primeiro vem a saudação. Depois vem a resposta que você deu.” | Ao avançar com **Passo**, o jogador vê a saudação de Pip. Se escreveu “Lucas”, o balão mostra “Muito prazer, Lucas”. |

Enquanto Pip aguarda a resposta, a linha 1 mantém o contraste normal. Uma seta amarela na margem e uma faixa âmbar translúcida destacam a linha 2. A linha 3 permanece legível, com contraste reduzido e as cores da sintaxe preservadas.

O jogador pode usar **Reiniciar** e experimentar outra resposta para observar como a última fala depende do que escreveu.

### O que Pip lembra

A abertura dá origem a dois usos da mesma resposta.

| Onde | O que acontece com a resposta “Lucas” |
| --- | --- |
| Programa desta fase | A segunda linha associa `nome` ao texto digitado. A terceira usa `nome` para compor a saudação. |
| Memória narrativa do jogo | O jogo guarda o nome ou apelido em `localStorage`. Pip pode dizer “Que bom que voltou, Lucas!” em uma conversa posterior. |

A fala de reencontro é um exemplo narrativo. Ela não cria uma variável `nome` em outro programa. Se o jogador pular a apresentação, Pip pode tratá-lo por “Jogador” em português ou pelo equivalente no idioma escolhido. Esse valor padrão é da narrativa e não altera o resultado de `input` ou `print`.

## Ideias discutidas, ainda sem sequência definida

A quantidade, a ordem e a distribuição das atividades em fases e níveis continuam abertas. Os nomes na tabela servem apenas para identificar ideias de roteiro durante o planejamento.

### Possíveis retomadas da conversa no primeiro nível

| Ideia | Etapas consideradas | Situação |
| --- | --- | --- |
| **Do seu jeito** | Investigar | Pip pergunta como o jogador cumprimenta os amigos. Apenas o texto da saudação inicial fica editável. |
| **Pip esqueceu meu nome!** | Prever → Executar | O jogador lê uma versão com `print("Muito prazer, nome")`, escolhe um balão no cenário e testa a previsão com o mesmo código. |
| **Ajudando Pip a lembrar** | Investigar → Modificar | Depois de observar que Pip diz a palavra “nome”, o jogador procura como fazê-la usar a resposta de cada pessoa. |
| **Conhecendo você melhor** | Criar | O jogador escreve um pequeno programa que pergunta e apresenta outra informação. A escolha de uma eventual preferência para uso narrativo continua aberta. |

No exemplo de previsão, supondo que a resposta à pergunta seja “Lucas”, os balões possíveis seriam “Muito prazer, Lucas”, “Muito prazer, nome” e “Muito prazer,”. A resposta correta para o trecho com `nome` dentro das aspas é “Muito prazer, nome”. O jogador pode acompanhar a execução qualquer que tenha sido sua escolha.

### Possibilidades para o restante do mundo

A conversa inicial pode levar à travessia do riacho. Entre os assuntos já levantados estão a escolha das palavras, o papel das aspas, a ordem das informações separadas por vírgulas, o uso de respostas e a composição de mensagens. Esses assuntos ainda não constituem uma lista de níveis.

**Possível gancho — Quantas pedras?** Pip pergunta quantas pedras há até uma árvore e quantas há da árvore até a margem. Com as respostas `2` e `3` recebidas por duas chamadas de `input`, o programa usa `+` sobre os dois textos e mostra `23`. A expectativa de contar cinco pedras dá ao jogador um motivo para investigar a diferença entre texto e número.

Usar o fim de um trecho da viagem para motivar a próxima aprendizagem é uma orientação geral. A forma de realizar a travessia, a contagem das pedras e o destino seguinte permanecem em discussão.

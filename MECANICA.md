# Pip’s Trail — Mecânica do jogo

Pip’s Trail é um jogo de baixo estímulo para revisar, em Python, conceitos vistos em uma aula básica de programação. O jogador lê, executa e altera programas. No cenário, a cobrinha Pip fala, espera respostas e se movimenta conforme as instruções executadas.

Este documento reúne as decisões que valem para o jogo inteiro. Os [princípios pedagógicos](PRINCIPIOS.md) explicam os critérios de elaboração das atividades, e as [referências](REFERENCIAS.md) reúnem as leituras da discussão. O roteiro de abertura está em [Mundo 1 — Travessia noturna](mundos/01-travessia-noturna.md).

## Como o percurso se organiza

| Unidade | O que organiza | O que pode variar |
| --- | --- | --- |
| **Mundo** | Um bloco conceitual e uma identidade visual. | A paisagem pode mudar aos poucos ao longo da viagem. |
| **Nível** | Um conceito ou um pequeno grupo de ideias diretamente relacionadas, dentro do tema do mundo. | A quantidade de fases e o tempo dedicado a cada ideia. |
| **Fase** | Uma atividade com um objetivo observável no cenário. | As etapas do PRIMM envolvidas, o apoio oferecido e a liberdade de edição. |

A navegação segue **Mundo → Nível → Fase**. Todas as unidades estão disponíveis desde o primeiro acesso. O jogador pode pular, retomar ou repetir qualquer uma delas. A ordem sugerida indica dependências entre conceitos. O progresso registrado ajuda na orientação, sem condicionar o acesso a acertos ou à conclusão de atividades anteriores.

### Três progressões simultâneas

- **Conceitual.** O que o jogador já encontrou, o que precisa compreender agora e o que poderá rever com mais profundidade?
- **Pedagógica.** O que o jogador fará por conta própria e que apoio receberá do editor e das instruções?
- **Narrativa.** Que situação vivida por Pip dá sentido ao problema e o que muda no cenário quando o jogador o resolve?

A profundidade com que se trabalha um conceito é independente da etapa do PRIMM. Na **apresentação**, basta reconhecer para que algo serve. Na **exploração**, o jogador testa variações e explica o comportamento observado. No **aprofundamento**, volta ao conceito para investigar limites, usos mais complexos e compromissos entre soluções.

Cada conceito tem um foco principal de exploração. Quando uma atividade precisa de uma ideia ainda pouco trabalhada, explica antes o suficiente para que o jogador compreenda seu uso ali. A explicação pode começar pelo efeito visível e introduzir o termo técnico depois. Desde o início, o jogador deve entender por que escolheu chamar determinada função e o que ela faz. A definição de funções e seus demais usos podem ser retomados em outros momentos.

### Como nasce um desafio

**Experiência familiar → problema percebido → investigação → necessidade de um conceito → aplicação.**

As analogias partem de experiências cotidianas de diferentes áreas. A explicação inicial deve continuar válida quando o jogador conhecer mais detalhes. Ao encontrar um limite da analogia, ele pode fazer uma previsão e confrontá-la com o programa.

Um mesmo trajeto pode ser percorrido com instruções repetidas, um `for`, um `while` ou uma função recursiva. Manter a partida e o destino permite comparar o que muda no código e na execução. O jogador pode investigar o que determina a parada, o que teria de alterar para percorrer uma distância maior, qual solução consegue explicar melhor e quais recursos cada uma utiliza. O atraso visual do jogo não mede o custo computacional da solução.

## PRIMM e liberdade de edição

O ciclo PRIMM acontece **dentro do nível**, em torno do conceito trabalhado. Uma etapa pode ocupar várias fases, e uma fase pode combinar etapas. É possível começar por Executar, repetir uma investigação ou reservar uma criação para integrar conhecimentos. Não há uma sequência obrigatória de cinco fases.

| Etapa | Ação do jogador | Código e edição | Controles durante a atividade |
| --- | --- | --- | --- |
| **Prever** (*Predict*) | Escolher no cenário a fala ou a posição final de Pip. | Blocos amplos, somente leitura. | Seleção direta da resposta. |
| **Executar** (*Run*) | Acompanhar cada instrução e observar seu efeito. | Blocos por instrução, somente leitura. | **Passo** e **Reiniciar**. A execução contínua fica oculta. |
| **Investigar** (*Investigate*) | Alterar partes de uma instrução e testar hipóteses. | Campos editáveis nos blocos. A estrutura de linhas é preservada. | **Passo** e **Reiniciar**. |
| **Modificar** (*Modify*) | Completar, reescrever ou corrigir um trecho. | Editor de texto com regiões editáveis delimitadas. | **Passo** e **Reiniciar**. |
| **Criar** (*Make*) | Escrever livremente uma solução. | Editor inicialmente vazio, com sugestões nas linhas do exemplo. | **Executar**, **Passo** e **Reiniciar**. |

Após uma previsão, o jogador pode testar a hipótese imediatamente com o mesmo programa e cenário, mesmo quando erra. A escolha permanece visível em um cartão separado da fala de Pip. Ao fim da execução, o jogo compara a previsão com a saída real e indica se houve acerto. Quando há divergência, a explicação mostra por que a alternativa escolhida difere da saída. Ao fim do programa, **Passo** volta à escolha da previsão antes de executar a primeira linha de novo. **Reiniciar** permite refazer a previsão a qualquer momento.

### Dos blocos ao editor de texto

O programa permanece em **Python**, com sua sintaxe e indentação. Os blocos inspirados no Scratch indicam visualmente quais partes formam uma unidade. Usam contornos discretos, pequenas diferenças de luminosidade e realce de sintaxe. O grau de detalhe acompanha o objetivo de cada fase.

- Em **Prever**, um laço e seu corpo podem formar um único bloco. Em **Executar**, as instruções internas ganham delimitação própria para acompanhar o fluxo.
- Em **Investigar**, uma primeira atividade pode liberar apenas um valor. Outras podem oferecer campos de texto e números, alternância entre valores booleanos, menus de operadores e funções, escolha de variáveis disponíveis ou criação de um nome quando couber. Também é possível alterar limites de laços e adicionar, substituir ou remover argumentos. O jogador não pode inserir nem excluir linhas inteiras.
- Em **Modificar**, os contornos dos blocos dão lugar ao editor convencional. Desde a entrada na fase, o jogador pode adicionar, remover e reorganizar linhas na região editável. O texto dessas linhas mantém as cores normais e as linhas protegidas aparecem escurecidas. Durante a execução, a linha ativa mantém o destaque habitual. **Completar** preenche um trecho ausente. **Reescrever** adapta uma solução funcional a outro objetivo. **Corrigir** exige localizar e resolver um erro lógico.
- Em **Criar**, todo o programa fica editável. Cada linha vazia do exemplo mostra uma sugestão discreta. Ela desaparece ao digitar nessa linha e reaparece quando a linha volta a ficar vazia. Apenas o texto digitado faz parte do programa.

### Acompanhamento da execução

Sempre que o programa roda, em qualquer etapa, a IDE destaca a linha em execução enquanto o efeito correspondente acontece no cenário. A referência visual é uma seta amarela na margem e uma faixa translúcida na linha ativa. As linhas já executadas mantêm o contraste normal. As linhas futuras continuam legíveis, com contraste reduzido e as cores da sintaxe preservadas. O programa inteiro fica visível desde o início.

**Passo** acompanha o fluxo efetivo do programa. Um bloco que agrupa um laço continua permitindo observar cada avaliação da condição, cada iteração e cada instrução interna. As chamadas de função também fazem parte desse acompanhamento.

| Situação | Ritmo de referência |
| --- | --- |
| Conferência de uma previsão, Executar, Investigar e Modificar | Avanço manual com **Passo**. |
| Criar | O jogador pode usar **Passo** ou **Executar**, que roda o programa continuamente com destaque da linha ativa. |

## Tela única

A **Travessia noturna** define a organização visual comum. A paisagem ocupa a tela inteira, com Pip à esquerda e a janela da IDE flutuando à direita, integrada ao ambiente. As posições dos controles permanecem estáveis entre mundos.

| Região | Conteúdo |
| --- | --- |
| Canto superior esquerdo | Identidade de Pip’s Trail. |
| Canto superior direito | Indicador **Nível 1.1**, botão **Níveis** e seletor de idioma à direita desse botão. |
| Cenário | Pip, trajetos, balões de fala, campo de resposta, previsões e dicas junto à interação relevante. |
| Acima do editor | Contexto narrativo e objetivo da fase, em um texto curto que permanece visível durante a atividade. |
| Corpo da IDE | Código, áreas de edição e acompanhamento da execução. |
| Rodapé da IDE | Explicação conceitual dinâmica entre o código e os controles. |
| Base da IDE | Botões com ícones para as ações disponíveis na etapa atual. |

O primeiro acesso abre diretamente a [fase de apresentação](mundos/01-travessia-noturna.md). Nos acessos seguintes, o jogo retoma a última fase visitada. A escolha de outro trecho do percurso acontece na mesma tela.

### Identificação e uso do espaço

O indicador segue o formato **Nível X.Y**. O ponto separa dois números inteiros. O primeiro identifica o nível e o segundo identifica a fase dentro dele. Assim, **Nível 1.1** corresponde à primeira fase do nível 1, **Nível 1.10** à décima e **Nível 1.11** à décima primeira. O menu rápido e o painel de **Níveis** mostram os números das fases e as marcas de conclusão. As etapas do PRIMM orientam a atividade internamente. O cabeçalho não repete a identificação da navegação.

A IDE trabalha com um único arquivo, `trilha.py`. O código começa diretamente abaixo do contexto, sem barra de abas, nome de arquivo ou botão de fechar.

### Orientações durante a atividade

- **Acima do editor**, o texto apresenta a situação de Pip e dá ao jogador um motivo para agir. Uma possibilidade para a abertura é “Pip quer companhia para atravessar o riacho. Diga seu nome e veja como ela te cumprimenta.”
- **No rodapé da IDE**, uma explicação curta acompanha a instrução em foco. No avanço manual, o jogador pode lê-la no próprio ritmo. A região permanece fixa para que a troca de texto não desloque o código.
- **No cenário**, uma dica breve aparece quando uma interação exige orientação. Por exemplo, “Pressione Enter para responder.” fica junto ao campo de entrada, fora do balão de Pip.

### Dicas da primeira visita na sessão

Ao entrar no jogo, o jogador recebe dicas curtas junto aos elementos da fase aberta. A primeira sequência explica a interface e as ações disponíveis. Cada nova etapa do PRIMM apresenta apenas as interações que ainda não foram explicadas na sessão, mesmo que o jogador pule fases ou retome o jogo em outro ponto.

Quando uma ação aparece só depois de outra, a dica espera pelo controle correspondente. Por exemplo, em Prever, a dica de **Passo** aguarda a escolha de uma alternativa. Em Modificar, a dica aponta diretamente para o trecho editável ao entrar na fase.

**Próxima** avança uma dica. **Entendi** encerra a sequência atual e mantém as dicas das próximas etapas. **Pular todas** ou **Esc** dispensa toda a ajuda inicial pelo restante da sessão da aba. O navegador registra as dicas em `sessionStorage`, separadamente do progresso. Recarregar a página preserva esse registro. Uma nova sessão permite rever as dicas.

### Controles de execução

**Passo**, **Reiniciar** e **Executar** são botões com ícones, sem rótulos de texto permanentes. Ao passar o ponteiro sobre um botão, uma dica flutuante (*tooltip*) mostra o nome da ação no idioma escolhido. Apenas o botão sob o ponteiro exibe essa dica.

O botão **Executar** aparece somente em Criar. Em Executar, Investigar e Modificar, o jogador controla o avanço com **Passo** e pode usar **Reiniciar**.

## Interações e narrativa

| Interação | O que acontece no cenário | Como o jogador faz uma previsão |
| --- | --- | --- |
| **Comunicação** | Somente `print()` produz balões de Pip. A pergunta de `input()` aparece junto ao campo de resposta. | Escolhe uma das opções de saída no cenário. |
| **Movimentação** | Pip percorre o cenário à medida que o programa avança. | Seleciona a posição em que acredita que Pip vai parar. |

Essas duas interações delimitam o escopo atual. A conversa ocorre no próprio cenário, sem terminal separado. Novas mecânicas ficam para discussão futura.

Pip começa a viagem sabendo realizar ações elementares. O jogador pode ensiná-la a combinar ações conhecidas. Por exemplo, deslocar-se para a direita e para cima pode virar a habilidade de subir um degrau. Mais adiante, a mesma habilidade pode receber a quantidade de degraus como parâmetro.

A última fase de um nível pode apresentar o problema que motiva o nível seguinte. Ao fim de um mundo, a própria solução pode permitir que Pip alcance outro ambiente. A paisagem pode antecipar a nova identidade visual. A história acompanha o conteúdo e continua compreensível para quem pula trechos.

## Progresso e memória de Pip

O jogo funciona no navegador, com HTML, CSS e JavaScript, para hospedagem estática no GitHub Pages. O `localStorage` guarda os dados que precisam sobreviver entre visitas.

| Dados persistentes | Uso pelo jogo |
| --- | --- |
| Nome ou apelido | Pode personalizar o contexto da atividade. |
| Previsão por fase | Retomar a escolha ao trocar de idioma, navegar ou recarregar a página. |
| Mundo, nível e fase visitados, além das atividades concluídas | Retomar a última fase e indicar o progresso na navegação. |
| Respostas e preferências selecionadas por sua relevância narrativa | Personalizar diálogos posteriores sem repetir a pergunta. |

**O programa de cada exercício tem seu próprio ambiente de execução.** Os nomes definidos pelo jogador seguem as regras de Python e não atravessam fases. O jogo pode guardar uma resposta específica para a narrativa sem salvar o ambiente Python ou introduzir variáveis especiais em outro exercício.

O contexto narrativo e as orientações ficam fora dos balões, inclusive na abertura da fase e no retorno ao jogo.

## Escopo e decisões em aberto

Os [sete eixos de revisão](PRINCIPIOS.md#escopo-inicial-de-revisão) orientam o conteúdo. Operadores aritméticos, relacionais, lógicos, de identidade e de pertencimento aparecem conforme a necessidade. Em orientação a objetos, o aprofundamento vai até herança. Bibliotecas externas específicas, módulos e tecnologias específicas ficam fora do currículo.

- **Ordem conceitual.** O lugar da exploração sistemática de procedimentos ainda está em discussão. O uso de funções aparece desde o início. A terminologia dos eixos de coleções e classes também será revista.
- **Identidades visuais.** Há nove propostas visuais. A associação entre elas e os eixos conceituais, assim como a ordem completa dos mundos, permanece aberta. A direção de arte pode explorar paletas, luz, sombra e perspectiva das referências, preservando cenários e histórias originais.
- **Ritmo de execução.** O ritmo das etapas guiadas será avaliado em testes de uso.

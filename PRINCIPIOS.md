# Pip’s Trail — Princípios pedagógicos

**Pip’s Trail é um jogo de revisão para quem já teve uma aula básica de programação.** O jogador retoma, em Python, conceitos com os quais já teve contato. O objetivo é que consiga prever o comportamento de um programa, explicar o que aconteceu, adaptar uma solução e justificar suas escolhas.

A aula anterior é um ponto de partida. O jogador pode reconhecer uma estrutura e ainda ter dúvidas sobre como ela funciona. Por isso, uma fase pode começar com uma pergunta curta, dar ao jogador a oportunidade de testar o que lembra e oferecer uma explicação no momento em que ela ajuda a interpretar o resultado.

## Dez princípios pedagógicos

1. **Progressão por dependências conceituais.** Minimizar conhecimentos técnicos pressupostos.
2. **Currículo em espiral.** Revisitar conceitos com profundidade crescente.
3. **PRIMM flexível.** Adaptar a sequência de atividades ao conteúdo.
4. **Aprendizagem contextualizada.** Partir de experiências familiares ao jogador.
5. **Interdisciplinaridade acessível.** Explorar diferentes áreas do conhecimento cotidiano.
6. **Precisão conceitual progressiva.** Construir explicações iniciais compatíveis com aprofundamentos futuros.
7. **Descoberta por investigação.** Permitir experimentar hipóteses e compreender divergências.
8. **Pluralidade de soluções.** Explorar alternativas e seus compromissos.
9. **Economia de mecânicas.** Reutilizar interações para representar diferentes conceitos.
10. **Autonomia do jogador.** Preservar a liberdade de navegação e experimentação.

## Organização do conhecimento

Três decisões orientam o planejamento de cada atividade.

| Dimensão | Pergunta para quem elabora a atividade |
| --- | --- |
| Mundo → Nível → Fase | Qual é o tema do mundo, qual conceito o nível retoma e o que o jogador faz nesta fase? |
| PRIMM | Que parte do trabalho cabe ao jogador e que apoio o jogo oferece? |
| Apresentação → Exploração → Aprofundamento | Até onde o jogador precisa compreender esse conceito para resolver o problema atual? |

Cada mundo concentra um bloco conceitual. Cada nível trabalha um conceito ou um conjunto pequeno de ideias diretamente relacionadas. Cada fase propõe uma atividade. O jogador pode escolher livremente qualquer mundo, nível ou fase. A ordem sugerida indica quais conhecimentos tornam o percurso mais fácil de acompanhar.

### Profundidade e pré-requisitos

- **Apresentação.** O jogador reconhece o conceito e entende sua finalidade imediata no exemplo.
- **Exploração.** O jogador experimenta variações, acompanha a execução e explica o comportamento observado.
- **Aprofundamento.** O jogador revisita o conceito em outro problema, examina seus limites e compara alternativas.

Cada conceito tem um mundo principal de exploração. Ele pode aparecer antes, desde que a fase explique o necessário para aquele uso. Ao revisar uma atividade, vale perguntar se alguém que compreende o conceito central conseguiria resolvê-la com a explicação oferecida sobre os conceitos auxiliares.

Por exemplo, na conversa inicial, o jogador pode acompanhar como `input` recebe uma resposta e como `print` a apresenta. Basta explicar naquele momento que `nome` permite usar a resposta novamente. A relação entre nomes e objetos pode ser explorada em detalhe ao estudar variáveis.

### Autonomia ao longo do PRIMM

As etapas **Prever, Executar, Investigar, Modificar e Criar** podem se repetir ou combinar dentro de um nível. Uma fase pode abranger mais de uma etapa, e uma etapa pode ocupar várias fases. Uma conversa pode começar em Executar. Se houver uma previsão, o jogador deve poder testá-la em seguida, com o mesmo código e cenário, qualquer que tenha sido seu palpite.

## Estrutura de representação dos conceitos

**Experiência familiar → Problema percebido → Investigação → Necessidade de um conceito → Aplicação**

O jogador usa o que já conhece para reconhecer o problema. A execução torna visível a ligação entre o código e o resultado. O conceito ganha sentido quando ajuda a explicar ou resolver a dificuldade observada.

| Momento | Exemplo de revisão com Pip |
| --- | --- |
| Experiência familiar | Pip pergunta como o jogador quer ser chamado. |
| Problema percebido | Mesmo quando a resposta muda, Pip sempre cumprimenta “Lia”. |
| Investigação | O jogador testa dois nomes e acompanha a linha que produz a saudação. |
| Necessidade de um conceito | Para cumprimentar cada pessoa, Pip precisa reutilizar a resposta. O jogador identifica qual variável se refere ao texto digitado. |
| Aplicação | O jogador substitui o texto fixo pela referência à variável e testa a solução com outro nome. |

A comunicação e a movimentação permitem reutilizar situações conhecidas em vários mundos. Na conversa, balões mostram as falas de Pip e um campo recebe a resposta. Nos trajetos, o jogador observa a posição de Pip a cada passo. Em ambos os casos, a linha em execução fica destacada enquanto seu efeito aparece no cenário.

Para manter o baixo estímulo, o objetivo da fase fica acima do editor. Uma dica breve pode aparecer junto ao elemento relevante quando o jogador precisar dela. Nas primeiras atividades, uma chamada por linha facilita relacionar cada passo ao que mudou na tela.

## Analogias e aprofundamento

Escolher analogias a partir de experiências familiares ao público, em diferentes áreas do cotidiano. Antes de usá-las, identificar o que ajudam a explicar, que conhecimento prévio exigem e em que ponto deixam de representar o comportamento do programa.

Uma explicação inicial deve continuar válida quando o jogador conhecer mais detalhes. Para falar de variáveis como etiquetas, por exemplo, apresentar primeiro a ideia de objeto com algo que o jogador acabou de produzir. A resposta digitada é um texto. Em Python, esse texto é um objeto. A variável `nome` passa a se referir a ele. Mais adiante, o jogador pode investigar como dois nomes podem se referir ao mesmo objeto.

Quando a analogia atingir seu limite, propor uma previsão e deixar que o jogador confronte sua interpretação com a execução. As analogias específicas de cada lição serão revistas durante o planejamento dos níveis.

## Diferentes soluções e seus compromissos

Retomar um desafio conhecido e manter o ponto de partida e o objetivo permite comparar as soluções. O jogador pode executar cada uma, acompanhar as linhas e explicar por que programas diferentes produzem o mesmo resultado.

Por exemplo, Pip pode atravessar a mesma trilha com comandos repetidos, um `for`, um `while` ou uma função recursiva. Cada retorno ao problema acrescenta uma pergunta adequada aos conhecimentos já trabalhados.

| Critério | Pergunta para investigação |
| --- | --- |
| Legibilidade | Qual versão você consegue explicar com mais facilidade? Por quê? |
| Manutenção | Se a trilha passar de cinco para cinquenta passos, o que precisa mudar em cada versão? |
| Término e correção | O que faz Pip parar? O que acontece se a trilha tiver zero passos? |
| Custo de execução | Quais instruções se repetem? Quantas chamadas ficam pendentes na versão recursiva? |
| Generalização e reutilização | Qual solução você adaptaria se a distância fosse informada pelo jogador? |

Ao discutir desempenho, distinguir o tempo da animação, ajustado para acompanhar a execução, do custo computacional do programa. A avaliação deve considerar se a solução atende ao objetivo e se o jogador consegue justificar sua escolha diante das condições do problema.

## Escopo inicial de revisão

A proposta inicial abrange sete eixos. A distribuição entre mundos e a profundidade de cada tópico continuam em discussão.

- Representação de informação por meio de tipos de dados.
- Armazenamento de informação com variáveis e atributos.
- Procedimentos, incluindo definição e chamada de funções, aninhamento e métodos.
- Condicionais.
- Repetição.
- Tipos abstratos de dados pré-definidos, trabalhados com listas, tuplas, dicionários, conjuntos e coleções afins.
- Tipos abstratos de dados compostos, trabalhados por meio de classes.

O foco curricular é a revisão dos fundamentos de programação em Python. Bibliotecas externas específicas, módulos e tecnologias específicas ficam fora do escopo.

# Pip's Trail

Jogo de revisão de Python com a cobrinha Pip. A primeira versão jogável inclui o nível 1 de [Travessia noturna](mundos/01-travessia-noturna.md), com cinco fases de comunicação. O jogo abre diretamente na atividade, em português. Para mudar o idioma ou escolher uma fase, abra **Níveis**.

## Jogar localmente

Sirva esta pasta com um servidor estático. Por exemplo, no terminal aberto na raiz do projeto, execute o comando abaixo e acesse [a página local](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Use Ctrl+C para encerrar o servidor. Os módulos JavaScript e o Web Worker precisam de uma origem HTTP para carregar corretamente. O Python do comando acima só serve os arquivos locais. O programa do jogador roda no navegador com o Skulpt.

Para o GitHub Pages, publique a raiz do repositório com `index.html` e as pastas de recursos intactas. Não há etapa de compilação, conta de usuário ou serviço de execução remoto.

## Atividades

| Fase | Etapas | Interação |
| --- | --- | --- |
| 1.1 | Executar | Use **Passo** para cada linha. Responda no cenário com Enter ou pela seta no campo. |
| 1.2 | Investigar | Edite o texto da primeira fala e execute a conversa. |
| 1.3 | Prever → Executar | Escolha um balão e teste a previsão com a resposta de exemplo “Lucas”. |
| 1.4 | Investigar → Modificar | Explore o texto. Em **Modificar trecho**, edite da terceira linha em diante. O jogo também verifica o resultado com um segundo nome em uma execução isolada. |
| 1.5 | Criar | Escreva um programa que pergunte e mostre uma resposta. **Usar código inicial** oferece um exemplo. O critério de conclusão procura a resposta na saída. |

**Reiniciar** interrompe o programa e volta ao início da atividade preservando a edição. O painel de fases permite navegar a qualquer momento. Os rascunhos duram somente durante a visita. O navegador guarda o nome escolhido na fase 1.1, a última fase, o idioma e as conclusões em `localStorage` sob a chave `pips-trail:1`. Os dados pertencem à origem em que o jogo está aberto.

## Organização

- `src/core/` coordena a navegação, a execução e o progresso. `src/primm/` contém as ações específicas de cada etapa.
- `src/worlds/` contém a trilha, os critérios das atividades, os textos, as traduções e a arte de cada mundo. `locales/` contém os textos compartilhados da interface.
- `src/editor/`, `src/ui/` e `styles/` cuidam da edição, dos balões, da navegação e dos controles.
- `src/python/` usa uma instância de Skulpt em um novo Worker a cada execução. O depurador suspende o programa nas instruções de `trilha.py`. O tempo entre passos automáticos guiados é de 500 ms. Criar pode rodar continuamente ou por passos.
- [Mecânica](MECANICA.md), [princípios pedagógicos](PRINCIPIOS.md) e [referências](REFERENCIAS.md) registram as decisões de projeto.

## Verificação

Em Node.js 24 ou superior, execute na raiz do projeto os testes do editor, do percurso e do interpretador.

```sh
node --test
```

O jogo não exige Node.js para rodar. O Skulpt implementa um subconjunto de Python 3. Chamadas a recursos do navegador e algumas bibliotecas estão desativadas. Para permitir interrupções, há limites de 5.000 paradas de execução, 32.768 caracteres de saída e 6 segundos de processamento sem pausa.

## Recursos locais

O cenário e o símbolo de Pip seguem o mockup fornecido para a Travessia noturna. A arte do cenário foi adaptada para remover a interface da imagem. Esta versão mantém Pip sobre a primeira pedra durante as conversas.

- [Skulpt 1.2.0](vendor/skulpt/LICENSE), com o interpretador e a biblioteca padrão em `vendor/skulpt/`.
- [Nunito](assets/fonts/LICENSE-Nunito) e [Source Code Pro](assets/fonts/LICENSE-SourceCodePro), distribuídas localmente em WOFF2.

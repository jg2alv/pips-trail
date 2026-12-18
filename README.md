# Pip's Trail


## Jogar localmente

Sirva esta pasta com um servidor estático. Por exemplo, no terminal aberto na raiz do projeto, execute o comando abaixo e acesse [a página local](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Use Ctrl+C para encerrar o servidor. Os módulos JavaScript e o Web Worker precisam de uma origem HTTP para carregar corretamente. O Python do comando acima só serve os arquivos locais. O programa do jogador roda no navegador com o Skulpt.

## Organização

- `src/core/` coordena a navegação, a execução e o progresso. `src/primm/` contém as ações específicas de cada etapa.
- `src/worlds/` contém a trilha, os critérios das atividades, os textos, as traduções e a arte de cada mundo. `locales/` contém os textos compartilhados da interface.
- `src/editor/`, `src/ui/` e `styles/` cuidam da edição, dos balões, da navegação e dos controles.
- `src/python/` usa uma instância de Skulpt em um novo Worker a cada execução. O depurador suspende o programa nas instruções de `trilha.py`. O avanço é manual nas fases guiadas. O botão **Executar** fica disponível apenas em Criar, que também permite avançar por passos.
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
- Bandeiras do Brasil e dos Estados Unidos da coleção [flag-icons](https://github.com/lipis/flag-icons), sob [licença MIT](assets/flags/LICENSE).

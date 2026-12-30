# Repositório computacao_redes1

Site didático de Redes de Computadores I (CCC0734). HTML, CSS e JS puros, publicado no GitHub Pages a partir da raiz da `main`. Sem build, sem npm, sem framework. Todo caminho é relativo. Segue o padrão do repositório `arquitetura_de_computadores`.

## Pastas

- `encontros/eNN.html`: texto de cada encontro (E19 e E36 são provas e não têm texto).
- `animacoes/<slug>.html`: uma página por animação. `praticas/aN.html`: atividades. `revisao/`: listas. `consulta/`: glossário e tabelas.
- `js/redes1.js`: biblioteca `R1` (números em pt-BR, sorteio com semente, SVG, `R1.passos`, `R1.cena`, `R1.grafico`, testes rápidos, `R1.atividade` por matrícula).
- `js/glossario.js`: termos dos balões. Termo novo: acrescente em `TERMOS` e na tabela de `consulta/glossario.html`.
- `js/icones.js`: ícones da Bancada (mesma origem). `js/tema.js`, `js/acessibilidade.js`, `js/visao.js`: tema, zoom, som, VLibras, modo simples e ajustes de visão.
- `css/redes1.css`: estilos próprios. `css/basecoat.css` e `css/styles.css`: base copiada, não editar.

## Regras

- Método: ver, medir, decidir. Ensino de baixo para cima (física, enlace, rede), no caminho casa → WAN, com o caso AngelCorp. Transporte e aplicação ficam em Redes II.
- Repositório PÚBLICO: nunca colocar gabarito, prova, material de avaliação nem conteúdo copiado do Kurose (PDF, slides, figuras). Só citar o capítulo.
- As atividades mostram os valores de cada matrícula, sem a resposta. A conferência é privada.
- Português do Brasil, frases curtas, termo técnico explicado no balão.
- Acessibilidade obrigatória: nada avança sozinho; teclado completo; `aria-live` na explicação; `html.sem-movimento`; nunca só cor (sempre forma ou texto junto); alvos de 44 px; frase curta em `.so-simples`; teoria sempre recolhida nas animações.
- Entrega dos alunos sem foto e sem celular.
- Testar no Chromium headless, sem erros no console e sem rolagem horizontal em 390 px, antes do commit.

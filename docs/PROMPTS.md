# Histórico de prompts: landing page EuroFrut Flow

> **Data:** 29 de novembro de 2026 · **Autora:** Lívia Acioli

Os principais prompts que usei com o Claude para construir a landing page do EuroFrut Flow, entre 25 de outubro e 17 de novembro de 2026. Eles estão em ordem cronológica, agrupados por parte do site, e foram reescritos de forma mais clara, mantendo o sentido original.

## Resumo: prompts e commits

Cada commit do [repositório](https://github.com/aciolidev/EuroFrutFlow) e os prompts que levaram a ele, em ordem cronológica.

| Commit | Data | Prompts relacionados |
| --- | --- | --- |
| [`3a5dbfa`](https://github.com/aciolidev/EuroFrutFlow/commit/3a5dbfa68bee65b6428d04991eaf35ab8b2bec5f) · `feat(header)` | 27/10 | Ponto de partida, Medidas do Figma, Alinhamento, Seletor de idioma (hover) |
| [`3b50033`](https://github.com/aciolidev/EuroFrutFlow/commit/3b50033) · `feat(hero)` | 28/10 | Camada escura, Efeito de vidro, Hover do botão, Indicador de rolagem |
| [`fc60e6a`](https://github.com/aciolidev/EuroFrutFlow/commit/fc60e6a) · `feat(flow-steps)` | 28/10 | Reaproveitamento, Animação dos cards de etapas |
| [`0b496d9`](https://github.com/aciolidev/EuroFrutFlow/commit/0b496d9) · `feat(catalog)` | 03/11 | Escala, Filtros, Animações, Fotos, Seletor de idioma (idioma ativo), Cor de fundo, Rolagem suave, Logo clicável |
| [`65d79e4`](https://github.com/aciolidev/EuroFrutFlow/commit/65d79e4) · `refactor: refine page and add adjustments` | 17/11 | Versão de celular |
| [`1592cb7`](https://github.com/aciolidev/EuroFrutFlow/commit/1592cb7) · `Adjusted website design and refined layout dimensions` | 17/11 | Versão de celular |

## Header (25 a 27 de outubro)

1. **Ponto de partida:** “O projeto será feito com Next.js, React e Tailwind CSS. Conheço um pouco de HTML, CSS e JavaScript, mas nunca trabalhei com essas tecnologias. Não quero que você faça por mim: quero que me ensine o que preciso saber para fazer sozinha.”
2. **Medidas do Figma:** “No Figma, a distância entre os links é de 58 px e a barra do header tem 130 px de altura. Como aplico isso no código?”
3. **Alinhamento:** “Os links não estão centralizados como no protótipo. Como corrijo?”
4. **Seletor de idioma:** “Quero que as opções de idioma sejam clicáveis, fiquem escuras quando o mouse passar por cima e que o idioma escolhido fique destacado até eu selecionar outro.”

## Hero (27 e 28 de outubro)

1. **Camada escura:** “No design, a foto tem uma camada escura por cima para destacar os textos. Como faço isso no código?”
2. **Efeito de vidro:** “O desfoque da caixa do título está diferente do design. Como deixo igual ao Figma?”
3. **Hover do botão:** “Quando o mouse passar sobre o botão 'Ver catálogo', quero que ele ganhe o mesmo efeito de vidro da caixa do título.”
4. **Indicador de rolagem:** “Quero adicionar no rodapé da seção uma animação de mouse indicando que dá para rolar a página.”

## Cards de etapas (28 de outubro)

1. **Reaproveitamento:** “Quero criar os seis cards seguindo o mesmo modelo do primeiro, sem repetir o código.”
2. **Animação:** “Que animação você sugere para os cards surgirem quando o usuário rolar a página?”

## Catálogo de frutas (3 de novembro)

1. **Escala:** “A seção ficou grande demais. Quero ajustar os tamanhos usando como referência a seção 'Trajetória institucional'.”
2. **Filtros:** “Quero que os botões 'Todos', 'Mercado interno' e 'Exportação' sejam clicáveis: o selecionado fica laranja e os outros ficam brancos.”
3. **Animações:** “Quero uma animação para os cards e para os filtros. Gostei do laranja deslizando, mas ele está travando. Pode ajustar?”
4. **Fotos:** “Posso usar fotos do Pexels na landing page?”

## Ajustes gerais e responsividade (3 a 17 de novembro)

1. **Cor de fundo:** “Quero deixar a página inteira com um tom bege, e todas as seções seguindo essa cor.”
2. **Rolagem suave:** “Quando a pessoa clicar em 'Produtos' no header, quero que a página deslize suavemente até o catálogo.”
3. **Logo clicável:** “Quero que o logo seja clicável e recarregue a página inicial.”
4. **Versão de celular:** “No celular, o layout está desconfigurado. Como ajusto isso sem alterar a versão de computador?”

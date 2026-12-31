# Lume

Landing page de uma loja de roupas femininas, com visual de revista de moda. A pessoa escolhe as peças, monta o pedido e continua a compra pelo WhatsApp.

**[Ver o site no ar](https://loky070.github.io/lume-landing-page/)**

> **A Lume é uma loja fictícia, criada para estudo.** Nada está à venda. Preços, frete, prazos, trocas, medidas, endereço e contatos são inventados, e os links do WhatsApp e das redes sociais abrem só a página inicial de cada serviço.

![Capa do site no computador, com o título "Leve e solto" atrás da modelo de blazer branco](imagens/readme/computador.webp)

## O que o site faz

- **Capas que viram como papel:** três destaques no topo, trocados com um toque ou deslizando o dedo.
- **Catálogo com filtros:** 17 peças, separadas por tipo de roupa, com o preço e "Ver e pedir" em cada uma. A cor pode ser trocada na própria lista, e o canto da foto se dobra ao passar o mouse. Quando sobra espaço na última linha, uma chamada de revista o preenche.
- **Pôster desdobrável:** a foto da calça ampla se abre como papel conforme a pessoa rola. No computador, vira uma página dupla, com o título atrás da modelo. No celular, termina como uma capa de revista.
- **Combinações:** três pares de peças em páginas duplas, com um botão para pedir as duas de uma vez.
- **Forro do casaco:** uma aba de papel se levanta e mostra o forro coral.
- **Janela da peça:** foto grande, cores, tamanhos e tabela de medidas.
- **Pedido:** soma as peças, calcula o frete e leva para o WhatsApp.
- **Páginas de revista:** editorial com sumário, "Como pedir", carta e contracapa, cada uma com um desenho próprio.
- **Ficha do pedido:** "Como pedir" mostra as peças que a pessoa já escolheu.
- **A próxima capa é sua:** monta nove capas de revista com as peças da loja, e a página muda de cor com cada uma.
- **Celular e computador:** o layout se adapta à tela.
- **Acessibilidade:** uso pelo teclado, foco visível, textos para leitor de tela e versão sem animações para quem prefere.

## Telas

### No computador

**Pôster "Perna ampla", depois de aberto**

![Página dupla verde com o título "Perna ampla" atrás da modelo de calça clara](imagens/readme/poster.webp)

**Catálogo**

![Catálogo com o título "As roupas", os filtros por tipo e a primeira fileira de peças](imagens/readme/catalogo.webp)

**Fim do catálogo**

![Última peça do catálogo ao lado da chamada "Melhor em dupla.", com o valor do frete grátis](imagens/readme/catalogo-fim.webp)

**Janela da peça**

![Janela do blazer acinturado, com foto, preço, tamanhos e cores](imagens/readme/peca.webp)

**Combinações**

![Página dupla "Claro com camel", com o blazer acinturado, a calça de alfaiataria e o botão "Pedir as duas"](imagens/readme/combinacoes.webp)

**Forro do casaco reto**

![Aba de papel aberta ao lado da foto do forro coral, com o texto "Por dentro, coral."](imagens/readme/forro.webp)

**Como pedir**

![Os três passos do pedido ao lado da ficha com duas peças escolhidas](imagens/readme/como-pedir.webp)

**A próxima capa é sua**

![Capa de revista montada com o casaco longo](imagens/readme/contracapa.webp)

### No celular

![Quatro telas do celular: capa, pôster "Perna ampla", catálogo e pedido](imagens/readme/celular.webp)

## Como abrir

Baixe o projeto e abra o arquivo `index.html` no navegador. Não precisa instalar nada. A internet só é usada para carregar as fontes.

## Feito com

HTML, CSS e JavaScript. As cenas que acompanham a rolagem (frase do editorial, pôster, combinações, forro, ficha do pedido e troca de seções) usam o [GSAP](https://gsap.com) com o ScrollTrigger, que ficam na pasta `bibliotecas`.

## Como foi feito

Projeto idealizado e dirigido por Luick Vieira Sousa, com uso de IA. O código e os textos foram escritos com o Claude Code, a partir das suas decisões de design, revisões e testes. As fotos das capas e da página "Roupa boa é…" foram geradas com o Gemini.

## Onde mudar as coisas

| Para mudar | Onde |
|---|---|
| Peças, preços, cores e tamanhos | `PECAS`, no `script.js` |
| Link do WhatsApp | `LINK_PEDIDO`, no `script.js` |
| Frete, prazos e dados da loja | Começo do `script.js` |
| Cores e tamanhos de texto | Começo do `style.css` |

Com um endereço `https://wa.me/55DDDNUMERO` em `LINK_PEDIDO`, a lista do pedido já vai escrita na mensagem.

A identidade visual está documentada em [identidade/IDENTIDADE.md](identidade/IDENTIDADE.md).

## Créditos

**Fotos geradas com o Gemini:** capas do topo, página "Roupa boa é a que você veste muitas vezes." e a peça Calça de alfaiataria. O pôster "Perna ampla" usa a modelo da terceira capa, recortada, com o fundo da foto continuado até as bordas da tela.

**Fotos do Unsplash:** [Vestido chemise](https://unsplash.com/photos/6_LidIGnJqU), [Casaco longo](https://unsplash.com/photos/DHKfrGIvb_w), [Blazer acinturado](https://unsplash.com/photos/RhwM8yiGzeo), [Calça ampla](https://unsplash.com/photos/0nbgOr6XyFY), [Vestido com cinto](https://unsplash.com/photos/qSA-x_pTHqQ), [Sobretudo clássico](https://unsplash.com/photos/DsKcWDk6NEU), [Blazer alongado](https://unsplash.com/photos/cgt4WTkCycM), [Calça pantalona](https://unsplash.com/photos/qX4pr5NoswM), [Casaco reto](https://unsplash.com/photos/wrNvb91xj4Q), [Blazer leve](https://unsplash.com/photos/XG7kxV95Oqs), [Vestido ombro a ombro](https://unsplash.com/photos/3IAdFazpbHM), [Casaco de lapela](https://unsplash.com/photos/vj-_S20w04o), [Trench coat](https://unsplash.com/photos/NsvkoCYpgog), [Vestido longo](https://unsplash.com/photos/mt7BDYW0qLU), [Blazer estruturado](https://unsplash.com/photos/oPeubH4IlS0), [Calça de pregas](https://unsplash.com/photos/L3473EOotp4). As outras cores de cada peça são a mesma foto recolorida.

**"A próxima capa é sua":** usa essas mesmas fotos, do Gemini e do Unsplash.

**Fontes:** [Sofia Sans Extra Condensed](https://fonts.google.com/specimen/Sofia+Sans+Extra+Condensed) e [Kumbh Sans](https://fonts.google.com/specimen/Kumbh+Sans), do Google Fonts.

**Ícones das redes sociais:** [Simple Icons](https://simpleicons.org).

## Licença

© 2026 Luick Vieira Sousa. Todos os direitos reservados. O projeto está público para consulta e portfólio; para usar qualquer parte dele, peça autorização. As fotos do Unsplash, as fontes e os ícones seguem as licenças de seus autores. Veja o arquivo [LICENSE](LICENSE).

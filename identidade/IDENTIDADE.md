# Identidade visual da Lume

Este documento registra o que existe hoje no site (`index.html`, `style.css`, `script.js`, os arquivos das cenas e as logos). Só a parte 10 é sugestão. As regras de movimento, na parte 8, foram decididas durante o projeto. O resto foi lido no código ou medido na página aberta.

Como ler as medidas:

- **Celular:** tela de 390×664 px. **Computador:** tela de 1366×650 px. Muitos tamanhos acompanham a tela, então mudam em outras medidas.
- `código assim` é o nome usado no `style.css`.

## 1. Resumo

A Lume parece uma revista de moda: capas em tela cheia, títulos enormes e a modelo passando na frente das letras. Conforme a pessoa rola, a revista ganha vida: um pôster se desdobra, as páginas passam umas por cima das outras e uma aba de papel mostra o forro de um casaco. As cores aparecem em blocos chapados e fortes, sem cantos arredondados nos botões e sem sombras de enfeite. Os textos são curtos e próximos, e a compra termina em uma conversa no WhatsApp.

## 2. Logo

A logo é a palavra LUME em maiúsculas com serifa, com as letras encostadas umas nas outras. Ela é um desenho, então não depende de fonte instalada.

| Arquivo | O que é | Onde é usada |
|---|---|---|
| `logo/lume.svg` | Versão grande, com traços bem finos | Abertura do site e capas de "A próxima capa é sua" |
| `logo/lume-pequena.svg` | Versão pequena, com os traços finos reforçados | Topo do site e assinatura do "Sobre nós" |
| `logo/lume-icone.svg` | Só o "L", sem fundo | Não aparece no site |
| `logo.svg` | O "L" em giz sobre azul-cobalto | Ícone da aba do navegador |

O desenho das duas primeiras está copiado dentro do `index.html`. Trocar o arquivo da pasta não muda o site. Os arquivos da pasta `logo` não têm cor fixa: eles assumem a cor do texto em volta.

O código indica a versão pequena para até cerca de 60 px de altura. No topo, a logo tem 28 px de altura no celular e 40 px no computador.

**Fundos em que aparece**

| Cor da logo | Fundo | Onde |
|---|---|---|
| Giz | Azul-cobalto | Abertura, primeira capa, "Sobre nós", ícone e capa do Blazer leve |
| Rosa antigo | Vinho | Segunda capa e capa do Casaco reto |
| Marfim | Verde-garrafa | Terceira capa e capa da Calça ampla |
| Verde-garrafa | Foto cinza-clara | Capa do Casaco longo |
| Azul-cobalto | Foto bege-clara | Capa do Blazer acinturado |
| Vinho | Foto clara | Capas do Sobretudo clássico e da Calça de alfaiataria |
| Rosa antigo | Foto escura | Capa do Casaco de lapela |
| Giz | Foto escura | Capa do Blazer estruturado |

Nas capas de "A próxima capa é sua", a modelo cobre parte da logo.

## 3. Cores

![Paleta de cores da Lume](paleta.png)

### Cores principais

Os nomes e os códigos HEX são os mesmos na paleta e no site.

| Nome | HEX | No código | Onde é usada |
|---|---|---|---|
| Rosa antigo | `#EAB9B2` | `--rosa-antigo` | Fundo do catálogo, da janela da peça, do pedido e da ficha "Seu pedido". Texto sobre o vinho. |
| Azul-cobalto | `#0B3F94` | `--azul-cobalto` | Primeira capa, abertura, primeira combinação, "Sobre nós" e ícone. Texto da carta. |
| Vinho | `#4B0E1B` | `--vinho` | Textos, bordas e botões sobre o rosa. Texto e botão da página "Roupa boa é…". Segunda capa, segunda combinação, página do forro e rodapé. Itens selecionados. |
| Verde-garrafa | `#103D2F` | `--verde-garrafa` | Terceira capa e terceira combinação. Texto do pôster no celular e de "Como pedir". No computador, verso do pôster e texto do botão dele. O verde do papel do pôster vem da foto, com luz à esquerda e sombra à direita. |
| Marfim | `#EFE8D6` | `--marfim` | Fundo de "Roupa boa é…" e de "Como pedir", e em volta do pôster. Título do pôster. Texto, fios e botão sobre o verde. |
| Giz | `#F4F3EE` | `--giz` | Texto e botão sobre o azul. Papel da carta, da aba do forro e do verso do pôster no celular. Contorno das amostras sobre fotos. Fundo das fotos da janela da peça e do pedido, enquanto carregam. |

### Apoio, fora da paleta

| Cor | HEX | No código | Onde é usada |
|---|---|---|---|
| Branco | `#FFFFFF` | `--branco` | Fundo geral da página e das fotos do catálogo |
| Véu | `#4B0E1B` a 80% | `--veu` | É o vinho, transparente. Escurece a página atrás das janelas |

### Cores da contracapa

A página "A próxima capa é sua" muda de cor junto com a capa que está na mesa. Quatro fundos foram tirados das fotos e só existem ali; os outros são da paleta.

| Nome | HEX | No código |
|---|---|---|
| Cinza do casaco | `#CFD8D5` | `--cinza-casaco` |
| Camel | `#CBA57A` | `--camel` |
| Pedra | `#C9C3AE` | `--pedra` |
| Areia | `#E2D0AE` | `--areia` |

| Capa | Fundo da página | Texto e botões | Contraste |
|---|---|---|---|
| Casaco longo | Cinza do casaco | Verde-garrafa | 8,3 |
| Blazer estruturado | Pedra | Vinho | 8,6 |
| Calça ampla | Marfim | Verde-garrafa | 9,9 |
| Blazer acinturado | Marfim | Azul-cobalto | 8,0 |
| Casaco reto | Rosa antigo | Vinho | 8,8 |
| Sobretudo clássico | Camel | Vinho | 6,7 |
| Blazer leve | Giz | Azul-cobalto | 8,8 |
| Calça de alfaiataria | Areia | Vinho | 10,1 |
| Casaco de lapela | Rosa antigo | Verde-garrafa | 7,0 |

Para uma capa nova, a dupla de cores vai em `pagina`, na lista `CAPAS` do `script.js`.

### Pares de fundo e texto

| Fundo | Texto | Contraste |
|---|---|---|
| Rosa antigo | Vinho | 8,8 |
| Azul-cobalto | Giz | 8,8 |
| Marfim | Verde-garrafa | 9,9 |
| Vinho | Marfim | 12,5 |

Cada par também aparece invertido. O mínimo recomendado para textos é 4,5.

### Cores das peças

São as cores das bolinhas, não da marca.

| Nome | HEX | Nome | HEX |
|---|---|---|---|
| Branco | `#FFFFFF` | Rosado | `#D3AAA0` |
| Off-white | `#ECE7DA` | Coral | `#C94F43` |
| Preto | `#17181A` | Azul | `#5F7F9F` |
| Cinza | `#9DA3A2` | Marinho | `#1D2942` |
| Camel | `#AB8763` | Oliva | `#6D6B50` |
| Bege | `#D2B993` | | |

## 4. Fontes

As duas vêm do Google Fonts:

- **Sofia Sans Extra Condensed, peso 900:** todos os títulos, nomes grandes e filtros.
- **Kumbh Sans, pesos 400 a 700:** todo o resto. 400 em textos, 500 em alguns preços e nas capas de revista, 600 em botões e nomes de peças.

### Títulos (Sofia Sans Extra Condensed)

| Onde | Celular | Computador | Altura da linha |
|---|---|---|---|
| Título das capas do topo | 124 a 152 px | 308 a 325 px | 0,70 a 0,76 |
| Frases curtas das capas | 22 px | 36 px | 0,84 |
| Filtros | 26 px | 94 px; 49 px quando presos no topo | 0,84 |
| "As roupas" | 82 px | 169 px | 0,84 |
| "Melhor em dupla.", no fim do catálogo | 52 px | 200 px | 0,84 |
| "Ver peça", na dobra da foto | Não aparece | 26 px | 1 |
| "Roupa boa é a que você veste…" | 92 px | 159 px | 0,90 e 0,88 |
| "Perna ampla", no pôster | 85 px | 344 px | 0,84 |
| Nomes das combinações, como "Claro com camel" | 86 px | 124 px | 0,84 |
| "Por dentro, coral." | 82 px | 97 px | 0,84 |
| "Como pedir" | 94 px | 169 px | 0,84 |
| Verbos dos passos de "Como pedir" | 52 px | 88 px | 0,90 |
| "A próxima capa é sua" | 70 px | 176 px | 0,84 |
| Nome na capa de revista | 23 a 37 px | 37 a 61 px | 0,80 |
| Frases da capa de revista | 17 px | 28 px | 0,86 |
| Nome na janela da peça | 47 px | 70 px | 0,84 |
| "Seu pedido" e "As duas peças", nas janelas | 47 px | 64 px | 0,84 |
| "Seu pedido", na ficha | 54 px | 74 px | 0,84 |
| "Olá," | 242 px | 468 px | 0,82 |
| "Sobre nós" | 54 px | 85 px | 0,84 |
| "Informações" (rodapé) | 54 px | 74 px | 0,84 |
| Títulos do rodapé | 24 px | 24 px | 0,84 |

A altura de linha padrão é 0,84 (`--entre-titulo`). Fogem dela as capas de revista, o "Olá,", os passos, os títulos das capas do topo e a frase "Roupa boa é…". Nas capas do topo, "Leve e solto" usa 0,70; os outros dois usam 0,76, para o pingo do "i" não encostar na linha de cima. A frase "Roupa boa é…" fica sempre em quatro linhas e um pouco mais aberta, para o acento de "você" e a perna do "q" não tocarem nas letras vizinhas.

Os títulos têm letras levemente aproximadas: -0,01 a -0,03 em. Os do rodapé e o das medidas ficam no espaçamento normal.

### Textos (Kumbh Sans)

São três tamanhos: **14 px** (`--texto-menor`), **16 px** (`--texto`) e **18 px** (`--texto-maior`). As exceções são o "Sobre nós", os passos de "Como pedir" e as capas de revista, que acompanham a tela, e o botão "Pedir as duas", com 20 px. Em telas grandes, a lista do rodapé também cresce, até 19,2 px.

| Onde | Celular | Computador | Peso |
|---|---|---|---|
| Menu | 14 px | 16 px | 400 |
| "Edição 01" no topo | 14 px | 16 px | 400 |
| Botões | 18 px | 18 px | 600 |
| "Pedir as duas" | 20 px | 20 px | 600 |
| Botões de cada peça, nas combinações | 16 px | 16 px | 600 |
| Botões da contracapa | 16 px | 18 px | 600 |
| Linha menor do botão da capa | 14 px | 14 px | 400 |
| Nome da peça no catálogo | 16 px | 16 px | 600 |
| Preço no catálogo | 18 px | 18 px | 400 |
| "Ver e pedir", no catálogo | 14 px | 14 px | 400 |
| Frase do frete, no fim do catálogo | 14 px | 18 px | 400 |
| Preço na janela da peça | 18 px | 18 px | 500 |
| Descrição, tamanhos e cores | 16 px | 16 px | 400 |
| Condições de compra | 14 px | 14 px | 400 |
| Aviso acima do botão | 16 px | 16 px | 400 |
| Barra "Ver pedido" | 18 px | 18 px | 600 |
| Notas e legendas do pôster | 18 px | 18 px | 400 |
| Texto das combinações e do forro | 16 px | 18 px | 400 |
| Complemento dos passos | 16 px | 23 px | 400 |
| Texto do "Sobre nós" | 18 px | 17,6 px | 400 |
| Rodapé | 14 px | 14 px | 400 |
| Texto menor da capa de revista | 11 px | 12 px | 500 |

## 5. Espaços, bordas e sombras

### Espaços

- **Margem lateral:** 16 px no celular e 46 px no computador, até o máximo de 64 px (`--margem`).
- **Entre as peças do catálogo:** 6 px na horizontal e 22 px na vertical no celular; 8 e 28 px a partir de 600 px de largura; 8 e 30 px a partir de 1100 px.
- **Entre opções de cor e tamanho:** 8 px, ou 6 px em telas de até 380 px.
- **Colunas do catálogo:** 2 no celular, 3 a partir de 600 px e 4 a partir de 1100 px.
- **Mudança para o layout de computador:** 820 px de largura. As colunas do catálogo são a exceção.
- **Altura mínima do que se toca:** 44 px em links e ícones, 48 px em filtros e opções, 60 px em botões e 68 px nos das combinações.
- **Telas cheias:** a capa, a página "Roupa boa é…", cada combinação, o forro e "A próxima capa é sua" ocupam uma tela cada, no celular e no computador. Em telas muito baixas, elas crescem para o conteúdo caber. "Como pedir" e "Sobre nós" são a exceção: ficam ligadas, com um pedaço de uma aparecendo na outra.

Não existe uma escala única de espaços: os valores são definidos em cada parte.

### Bordas

- Botões, fotos, janelas e opções têm **cantos retos**. A única forma arredondada é a bolinha de cor, de 20 px.
- As opções de cor e tamanho têm borda de 1 px em vinho.
- O botão de linha tem contorno interno de 2 px em vinho.
- As linhas divisórias têm 1 px, em vinho a 30% ou giz a 35%.

### Sombras

- Não há sombra decorativa em botões, peças ou janelas.
- Sombra e luz só existem onde há papel: na virada de capa, no pôster, na aba do forro, na ficha que pousa, na dobra do meio das combinações e na borda da seção que passa por cima da outra.
- As sombras da ficha, do pôster dobrado e das bordas são vinho transparente. As que escurecem o próprio papel são pretas transparentes.
- No resto, o `box-shadow` do código desenha contornos nítidos, não sombras.

## 6. Componentes

**Foco pelo teclado:** o padrão é um contorno de 2 px, afastado 3 px do item. A cor acompanha a área: a cor do texto da capa no topo, vinho sobre o rosa e em "Roupa boa é…", verde-garrafa em "Como pedir" e no pôster do celular, marfim no pôster do computador, rosa antigo sobre o vinho e giz sobre o azul. Na contracapa, é a cor do texto do momento.

**Mouse em cima dos botões:** a regra é uma só. As duas cores do botão trocam de lugar. No celular isso não acontece, para o botão não ficar trocado depois do toque.

### Botão principal (`.botao`)

**Quando usar:** ações como "Adicionar ao pedido", "Enviar pelo WhatsApp" e "Montar outra capa".

| Estado | Como fica |
|---|---|
| Normal | Fundo vinho, texto rosa, altura mínima de 60 px, largura toda do espaço |
| Mouse em cima | Fundo rosa, texto e contorno interno em vinho |
| Selecionado | Não existe |
| Foco | Contorno vinho |
| Erro | O botão não muda. O aviso aparece acima dele |

Na janela da peça, o texto diz o próximo passo: "Escolher tamanho e cor", "Escolher tamanho", "Escolher cor" ou "Adicionar ao pedido".

### Botão de linha (`.botao-linha`)

**Quando usar:** segunda opção, ao lado do principal, como "Continuar escolhendo" e "Ver o casaco longo". Na contracapa, os dois botões usam as cores da página no lugar do vinho e do rosa.

| Estado | Como fica |
|---|---|
| Normal | Sem fundo, contorno e texto em vinho |
| Mouse em cima | Fundo vinho, texto rosa |
| Selecionado | Não existe |
| Foco | Contorno vinho |
| Erro | Não existe |

### Botão com preço (`.comprar`)

**Quando usar:** para levar a uma peça, nas capas do topo, em "Roupa boa é…", no pôster, nas combinações e no forro. Mostra a ação à esquerda e o preço à direita.

| Estado | Como fica |
|---|---|
| Normal | Usa as duas cores da área, invertidas. Na primeira capa: fundo giz, texto azul |
| Mouse em cima | As cores se invertem e surge um contorno interno de 2 px |
| Selecionado | Não existe |
| Foco | Contorno na cor do texto da área |
| Erro | Não existe |

### Botões das combinações

**Quando usar:** só nas combinações. "Pedir as duas" é o maior e vem primeiro, com o preço somado. Abaixo ficam os dois botões de cada peça, só com contorno, na mesma ordem das fotos.

| Estado | "Pedir as duas" | Cada peça |
|---|---|---|
| Normal | As duas cores da página, invertidas | Sem fundo, contorno de 2 px |
| Mouse em cima | As cores se invertem | Preenche com a cor do texto |
| Foco | Contorno na cor do texto da página | Igual |

"Pedir as duas" abre a janela "As duas peças", igual à do pedido, para escolher os dois tamanhos de uma vez.

### Barra "Ver pedido" (`.ver-pedido`)

**Quando usar:** aparece sozinha quando há peças no pedido e a pessoa já passou da capa.

| Estado | Como fica |
|---|---|
| Normal | Fixa embaixo, fundo vinho, texto rosa, linha rosa de 1 px |
| Mouse em cima | Fundo rosa, texto e contorno interno em vinho |
| Selecionado | Não existe |
| Foco | O contorno padrão em giz, sobre uma faixa vinho, porque a barra passa por cima de todas as cores do site |
| Erro | Não existe |

### Filtros

**Quando usar:** para escolher o tipo de roupa no catálogo: Todas, Casacos, Blazers, Vestidos e Calças. Ficam presos no topo enquanto o catálogo está na tela. No computador, começam grandes e diminuem quando prendem, para o preço das peças aparecer mais; as peças não saem do lugar. No celular, o tamanho é sempre o mesmo.

| Estado | Como fica |
|---|---|
| Normal | Texto vinho, sem fundo |
| Mouse em cima | Linha vinho embaixo da palavra |
| Selecionado | Fundo vinho, texto rosa |
| Foco | Contorno vinho |
| Erro | Não existe |

### Card de peça

**Quando usar:** para cada roupa do catálogo. A foto, o nome, o preço e o convite "Ver e pedir" formam um botão só, que abre a janela da peça. Pelo teclado, é uma parada só. As cores ficam embaixo, em botões separados.

| Estado | Como fica |
|---|---|
| Normal | Foto na proporção 3:4, depois nome, preço com "Ver e pedir" sublinhado ao lado, e cores, sempre nessa ordem. Em telas muito estreitas, de 320 px, o convite desce para a linha de baixo. Sem caixa nem borda |
| Mouse em cima | O canto inferior direito da foto se dobra como papel e mostra "Ver peça" sobre o rosa |
| Selecionado | Não existe |
| Foco | Contorno vinho |
| Erro | Não existe |

Todas as fotos têm o mesmo tamanho, com ou sem filtro. Pelo teclado, a dobra também aparece no foco. No celular ela não aparece: tocar na foto abre a peça.

**Ordem das peças:** é a de `PECAS`, no `script.js`. As fotos de estúdio e de casaco abrem o catálogo. As de fundo branco sem rosto ficam no fim e separadas umas das outras.

**Cores do card:** bolinhas de 22 px, com 44 px de área de toque. O nome da cor não fica escrito; ele aparece ao parar o mouse e é lido pelo leitor de tela.

| Estado | Como fica |
|---|---|
| Normal | Bolinha com borda fina em vinho |
| Mouse em cima | Anel fino em vinho |
| Selecionado | Anel mais grosso em vinho |
| Foco | Contorno vinho |
| Erro | Não existe |

Escolher uma cor troca a foto do card, e a janela da peça abre nessa cor. Mudar a cor na janela também muda o card.

### Chamada do catálogo

**Quando usar:** só no fim do catálogo, quando a última linha não se completa. Ela preenche as colunas livres e prepara as combinações, que vêm logo depois. Com a linha completa, ela some e não cria uma linha nova. Vale para todos os filtros e para 2, 3 ou 4 colunas.

- **Texto:** "Melhor em dupla." e, embaixo, "Junte R$ 500,00 em peças e o frete sai grátis." O valor vem de `FRETE_GRATIS`, no `script.js`.
- **Visual:** título gigante em vinho sobre o rosa. Sem caixa, borda, foto ou botão, para não parecer mais uma peça.
- **Tamanho:** a altura da foto ao lado. As letras começam no alto da foto e o texto pequeno termina na base dela.
- **Linhas:** duas, "Melhor" e "em dupla.". Em colunas de até 240 px, como no celular, são três, sem cortar palavras.
- **Leitor de tela:** ela é lida depois das peças, fora da lista, e não entra na contagem.

### Páginas

Na ordem em que aparecem:

| Seção | Fundo | O que conta | Ligação com a página seguinte |
|---|---|---|---|
| Capas do topo | Azul, vinho ou verde | As três peças de destaque | O editorial sobe por cima |
| "Roupa boa é…" e "Nesta edição" | Marfim | A ideia da loja | A modelo desce até perto do pôster, que se abre sobre o mesmo marfim |
| Pôster "Perna ampla" | Verde, de borda a borda, no computador. No celular, foto verde sobre marfim | O caimento da calça ampla | O catálogo vem embaixo, e a ponta do sapato passa por cima dele no computador |
| Catálogo | Rosa antigo | Todas as peças, para comparar | As combinações sobem por cima. Ele não se mexe |
| Combinações | Azul-cobalto, vinho e verde-garrafa | Três pares de peças que ficam bem juntas | Uma página cobre a outra; o forro cobre a última |
| Por dentro, coral. | Vinho | O forro do casaco reto | "Como pedir" sobe por cima |
| Como pedir | Marfim | Os três passos e o pedido da pessoa | A carta sobe por cima |
| Sobre nós | Azul-cobalto | A loja, em forma de carta | A contracapa sobe por cima |
| A próxima capa é sua | Muda com a capa | Nove capas de revista para montar | O rodapé vem embaixo |

A lista "Nesta edição" só aparece no computador. As páginas não têm número.

### Pôster "Perna ampla"

**Quando usar:** uma vez só. É o momento principal da página, e nenhuma outra cena deve ser maior que ele. No celular, o botão com o preço fica visível do começo ao fim. No computador, ele entra na tela quando o papel já está quase aberto.

- **No computador:** é uma página dupla de revista. Começa em uma foto estreita, com a modelo no centro da tela e nenhuma letra. Duas dobras de cada lado saem de trás dela: a primeira completa a foto e a segunda leva o verde até as bordas da tela. O título está impresso no papel, então aparece conforme ele abre; perto da modelo, as letras saem de trás dela.
- **Legendas:** as três notas têm um fio fino que termina na coxa, na barra e na camisa. Os fios se desenham quando o papel termina de abrir, uma vez só. Eles não cruzam o rosto, o título nem uns aos outros.
- **No celular:** o papel começa dobrado e se abre até mostrar a calça inteira, com o título no alto, de um lado ao outro, e a cabeça da modelo na frente dele, como em capa de revista. As notas ficam em lista, sem fios, e aparecem quando ele termina de abrir.
- **Nos dois:** a modelo fica na frente das letras e cobre só um pedaço delas. "Perna" e "ampla" têm a mesma margem até as bordas da tela, no computador. O sapato da frente passa da borda de baixo do papel: no computador, mais da metade dele fica sobre o rosa do catálogo, e o de trás se apoia na borda; no celular, só a ponta sai.

### Combinações

**Quando usar:** para mostrar duas peças do catálogo juntas. Cada par é uma página dupla: duas fotos, com a dobra da revista no meio, nome com as duas cores, uma frase e os botões. No computador, a segunda combinação troca os lados.

### Aba do forro

**Quando usar:** só na página "Por dentro, coral.". Uma folha de papel cobre a foto do forro e se levanta com a rolagem. A página chega e para, com "Por fora, rosado." e o casaco fechado inteiros na tela; só então a folha começa a levantar. Na volta, ela fecha. No computador ela abre para o lado; no celular, para cima. O botão com o preço fica fora da aba.

### Ficha "Seu pedido"

**Quando usar:** só em "Como pedir". É o único papel que fica inclinado: 2,5 graus. Mostra as duas últimas peças do pedido e o botão "Ver pedido". Vazia, convida a escolher a primeira peça.

### Janela da peça (modal)

**Quando usar:** para ver a foto maior e escolher tamanho e cor.

- **No celular:** tela cheia. A foto fica em cima, com nome, preço e botão embaixo.
- **No computador:** até 1040×720 px, com a foto à esquerda (48%) e as informações à direita. A página atrás escurece.
- **Fechar:** botão X de 44×44 px, tecla Esc, "voltar" do navegador ou, no computador, clique fora da janela.
- **X com o mouse em cima:** fundo vinho, ícone rosa.
- **Foco:** entra na janela e volta para a peça ao fechar.
- **Erro:** a mensagem aparece acima do botão, como "Escolha o tamanho e a cor."

O pedido usa uma janela parecida: tela cheia no celular e um painel de 460 px, preso à direita, no computador.

### Seletor de tamanho

**Quando usar:** dentro da janela da peça. Casacos, blazers e vestidos vão de PP a GG; calças, do 36 ao 44.

| Estado | Como fica |
|---|---|
| Normal | Caixa de pelo menos 52×48 px, borda vinho de 1 px (48×48 px em telas de até 380 px) |
| Mouse em cima | Borda mais grossa, 2 px no total |
| Selecionado | Fundo vinho, texto rosa. O tamanho também aparece ao lado do título "Tamanho" |
| Foco | Contorno vinho |
| Erro | Todas as opções ganham contorno interno de 2 px, e o aviso diz o que falta |

### Seletor de cor

**Quando usar:** junto do seletor de tamanho. Cada opção tem a bolinha e o **nome da cor escrito**.

Os estados são os mesmos do seletor de tamanho. Na opção selecionada, a borda da bolinha fica rosa.

No celular, há também um atalho com amostras quadradas sobre a foto:

| Estado | Como fica |
|---|---|
| Normal | Amostra com contorno fino em giz e vinho |
| Mouse em cima | Não muda |
| Selecionado | Contorno mais grosso em giz e vinho |
| Foco | Contorno vinho |
| Erro | Não muda |

O atalho some em telas com até 520 px de altura.

## 7. Fotos

| Onde | Enquadramento | Luz e fundo | Formatos |
|---|---|---|---|
| Capas do topo | Modelo na frente do título. No celular, a cabeça cobre a base das letras | Estúdio, fundo de uma cor só: azul, vinho ou verde | Computador: 2000×900 e 2880×1296 px. Celular: 640, 900 e 1200 px de largura, em 9:16 |
| Catálogo | Recorte 3:4, com posição e aproximação ajustadas em cada foto (`corte`, no `script.js`). As modelos ficam em escala parecida dentro de cada tipo de roupa; nas calças, ficam mais distantes, para a peça aparecer inteira | Variados: fundo branco, estúdio claro, rua e paisagem | 480, 800 e 1200 px de largura |
| "Roupa boa é…" | Modelo de corpo inteiro, recortada, com um pé à frente | Sem fundo, sobre o marfim | 363×900 e 476×1181 px |
| Pôster | Modelo de corpo inteiro, em um passo largo, para a perna da calça abrir | Estúdio, fundo verde | 1200×1750 px no celular e 3840×1600 px no computador, mais o recorte de 1200×1600 px |
| Combinações | As fotos do catálogo, com posição própria para as duas peças se alinharem | As do catálogo | As mesmas do catálogo |
| Forro | Detalhes de perto: a lateral do casaco fechado e o casaco aberto, com o forro | Estúdio, fundo vinho | 450×600 e 510×680 px |
| Capas de revista | Recorte 3:4, modelo na frente da logo. São nove | Estúdio, rua e um ambiente iluminado | 900×1200 e 1200×1600 px |

- Todas as fotos usadas no site são WebP. O navegador escolhe o tamanho certo nas fotos do topo e do catálogo.
- O pôster usa três arquivos: a foto com o fundo continuado para cima, no celular (`pagina-dupla-alta.webp`), a foto com o fundo continuado para os lados, no computador (`pagina-dupla-larga.webp`) e a modelo recortada (`recortes/calca-ampla.webp`), que fica na frente do título. Os três têm a modelo na mesma posição: trocar um exige trocar os outros. A foto sem mudança está em `originais/pagina-dupla.webp`.
- As fotos do forro são recortes da segunda capa do topo.
- As capas usam dois arquivos: a foto e um recorte da modelo com fundo transparente, que fica por cima do título.
- As outras cores de uma peça são a mesma foto recolorida.
- As fotos do catálogo vêm do Unsplash, menos a da Calça de alfaiataria, que é a mesma de "Roupa boa é…". O endereço de cada uma está no `script.js`, em `fonte`.
- As fotos das capas do topo e a de "Roupa boa é…" foram geradas com o Gemini.
- Os arquivos originais, que o site não carrega, estão em `imagens/originais`.

## 8. Animações

### Regras de movimento

1. **Todo movimento tem um motivo:** guiar o olhar, mostrar a roupa ou contar a história.
2. **Um momento forte só:** o pôster. As outras cenas são mais discretas.
3. **O movimento é de papel:** folhas viram, dobram, deslizam e pousam. Nada quica, brilha ou gira por enfeite.
4. **O preço e o botão de pedido ficam à vista** enquanto a cena acontece.
5. **O catálogo não se mexe com a rolagem.** É onde a pessoa compara.
6. **A rolagem prende pouco:** as combinações param na tela por 15% da altura dela cada uma, e o forro, por 70%, para dar tempo de ver o casaco antes de a aba abrir. O pôster se abre enquanto entra, sem prender a página.
7. **Nada anda sozinho o tempo todo.** As cenas seguem a rolagem ou acontecem uma vez.
8. **Sem animação, a página continua completa.** Vale para "reduzir movimento" e para quando o GSAP não carrega.

### Cenas que acompanham a rolagem

Usam o GSAP com o ScrollTrigger, na pasta `bibliotecas`. As que seguem a rolagem também voltam com ela.

| Cena | Motivo | O que acontece | Ritmo | Arquivo |
|---|---|---|---|---|
| Frase do editorial | Guiar a leitura | As palavras de "Roupa boa é…" ganham cor uma a uma, de 12% a 100% | Segue a rolagem; completa pouco antes de a página encostar no topo | `frase.js` |
| Pôster | Mostrar o caimento | O papel dobrado se abre e mostra o título impresso. No computador, duas dobras de cada lado saem de trás da foto e viram uma página dupla; no fim, os fios das legendas se desenham em 0,5 s. No celular, abrem a parte de baixo e depois a de cima | Segue a rolagem, sem prender a página, e termina quando o pôster chega perto do topo | `poster.js` |
| Combinações | Juntar as peças | As duas fotos chegam desencontradas e se alinham; cada página cobre a anterior | Segue a rolagem, com uma pausa de 15% da tela em cada par | `pares.js` |
| Aba do forro | Mostrar o que fica escondido | A folha se levanta e revela o forro coral | Segue a rolagem, com a página parada por 70% da altura da tela | `forro.js` |
| Ficha do pedido | Levar o olhar ao pedido | A ficha cai e pousa inclinada sobre o contorno tracejado | Uma vez, 1,6 s | `ficha.js` |
| Troca de seções | Dar continuidade | A seção que chega faz sombra e passa por cima; o conteúdo da anterior sobe mais devagar | Segue a rolagem. O atraso começa quase parado e chega a 22% da tela, 25% no papel da carta e 30% no "Olá," | `folhas.js` |

Entre o pôster e o catálogo, entre o catálogo e as combinações, e entre a contracapa e o rodapé, só a sombra aparece. Do editorial para o pôster não há troca, porque o papel se abre sobre o mesmo marfim.

### Outras animações

| Animação | Quando acontece | Duração |
|---|---|---|
| Virada de capa | Ao tocar nas miniaturas ou deslizar o dedo no topo, e em "Montar outra capa" | 900 ms |
| Cores da contracapa | Junto com a capa nova | 800 ms |
| Abertura com a logo | Só na primeira visita | 950 ms no total |
| Cor do menu | Acompanha a virada de capa | 400 ms, depois de 250 ms |
| Troca de filtro | As peças que ficam deslizam até o novo lugar; as outras somem ou aparecem, e a chamada do fim aparece junto com elas | 460 ms para deslizar, 180 ms para sumir e 300 ms para aparecer, depois de 120 ms |
| Dobra da foto | Mouse ou foco do teclado em uma peça | 420 ms |
| Troca de cor no card | A foto nova aparece por cima | 220 ms |
| Foto cresce até a janela | Ao abrir uma peça pelo catálogo | 520 ms |
| Informações da peça se abrem | Junto com a janela | 380 ms, depois de 80 ou 220 ms |
| Troca de cor da peça | A foto nova aparece por cima | 220 ms |
| Pedido entra pela direita | Ao abrir o pedido | 320 ms |
| Fundo escurece | Ao abrir a peça ou o pedido | 300 ms |

**Virada de capa:** a folha se curva como papel, dividida em 8 faixas em áreas com menos de 700 px de largura e 12 nas maiores. Para a frente, a capa atual vira; para trás, a anterior volta por cima. Ela nunca vira sozinha. Na contracapa, as nove capas passam uma vez cada, sempre na mesma ordem. Depois a ordem é sorteada a cada volta.

**Encaixe da rolagem:** no computador, a página termina o movimento quando a pessoa para perto do começo da capa, de "Roupa boa é…", do forro, de "Como pedir", de "Sobre nós" ou da contracapa. Se sobrar só um fio da tela vizinha, ela também se acerta. A duração é a do próprio navegador.

**Links para o catálogo:** no computador, a página para um pouco abaixo do começo dele, logo depois da ponta do sapato do pôster. A distância acompanha o tamanho do sapato.

**Pelo teclado:** se o foco cair em um botão coberto por outra seção, a página volta até ele aparecer. Se cair na ficha durante a queda, ela pousa na hora.

**Com "reduzir movimento" ligado:** nenhuma das animações acontece. A frase aparece inteira, o pôster já está aberto, o forro à mostra e a ficha no lugar, e as seções vêm uma depois da outra. A capa, a foto e as janelas trocam na hora, a abertura não aparece e a rolagem é direta.

## 9. Tom dos textos

| Característica | Exemplo do site |
|---|---|
| Frase curta, com jeito de revista | "Leve e solto", "Para o frio", "Alta e fluida" |
| Próximo, falando com a cliente | "Você pede pelo WhatsApp" |
| Opinião simples sobre roupa | "Roupa boa é a que você veste muitas vezes." |
| Detalhe real da peça | "Forro coral" e, embaixo, "aparece no movimento" |
| Descrição do que a foto mostra | "Abre da coxa até a barra." |
| Uma dose de humor nas capas de revista | "Salto ou tênis?" e, embaixo, "os dois" |
| Botão que diz o que acontece | "Enviar pelo WhatsApp" |
| Aviso que mostra o próximo passo | "Cor camel. Agora, o tamanho." |
| Vazio que convida a continuar | "Nenhuma peça por aqui. Escolha uma para começar." |

O "Sobre nós" tem forma de carta: começa com "Olá," e termina com a logo como assinatura.

## 10. Faça e não faça

> **Sugestão:** esta parte não está no código. São recomendações baseadas no que o site já faz.

**Faça**

1. Use as cores nos pares que já existem, como vinho sobre rosa e giz sobre azul.
2. Deixe um título grande mandar em cada tela, com o resto discreto.
3. Escreva o nome da cor junto da amostra.
4. Use a logo pequena em tamanhos reduzidos, para os traços finos não sumirem.
5. Escreva frases curtas, com um detalhe verdadeiro da peça.
6. Antes de animar algo novo, diga o motivo em uma frase. Se não houver, deixe parado.

**Não faça**

1. Não arredonde botões nem coloque sombra em volta deles.
2. Não use a fonte dos títulos em textos longos.
3. Não coloque texto pequeno sobre partes confusas da foto.
4. Não estique, incline ou redesenhe a logo.
5. Não crie outra cena do tamanho do pôster.
6. Não prometa prazo, desconto ou resultado que a loja não possa cumprir.

## O que continua diferente

As outras inconsistências da primeira versão deste documento foram corrigidas. Estas ficaram:

1. **Capas de revista:** alguns textos são mais difíceis de ler sobre a foto. Ficou assim por escolha, para parecer capa de revista de verdade.
2. **Fotos do catálogo:** misturam fundo branco, estúdio, rua e paisagem. A ordem das peças disfarça. Só fotos novas resolvem.
3. **Dados da loja:** frete, prazos, trocas, medidas, horários e perfis das redes são fictícios e estão marcados assim no `script.js`. Troque pelos reais antes de publicar.

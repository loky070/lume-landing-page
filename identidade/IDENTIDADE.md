# Identidade visual da Lume

Este documento registra o que existe hoje no site (`index.html`, `style.css`, `script.js` e as logos). Só a parte 10 é sugestão; o resto foi lido no código ou medido na página aberta.

Como ler as medidas:

- **Celular:** tela de 390×664 px. **Computador:** tela de 1366×650 px. Muitos tamanhos acompanham a tela, então mudam em outras medidas.
- `código assim` é o nome usado no `style.css`.

## 1. Resumo

A Lume parece uma revista de moda: capas em tela cheia, títulos enormes e a modelo passando na frente das letras. As cores aparecem em blocos chapados e fortes, sem cantos arredondados nos botões e sem sombras de enfeite. Os textos são curtos e próximos, e a compra termina em uma conversa no WhatsApp.

## 2. Logo

A logo é a palavra LUME em maiúsculas com serifa, com as letras encostadas umas nas outras. Ela é um desenho, então não depende de fonte instalada.

| Arquivo | O que é | Onde é usada |
|---|---|---|
| `logo/lume.svg` | Versão grande, com traços bem finos | Abertura do site e capas de "Faça a sua capa" |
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
| Vinho | Foto clara | Capa do Sobretudo clássico |
| Rosa antigo | Foto escura | Capa do Casaco de lapela |

Nas capas de "Faça a sua capa", a modelo cobre parte da logo.

## 3. Cores

![Paleta de cores da Lume](paleta.png)

### Cores principais

Os nomes são os da paleta. Os seis códigos HEX da paleta são iguais aos do site.

| Nome | HEX | No código | Onde é usada |
|---|---|---|---|
| Rosa antigo | `#EAB9B2` | `--rosa` | Fundo do catálogo, da janela da peça, do pedido e de "Faça a sua capa". Texto sobre o vinho. |
| Azul-cobalto | `#0B3F94` | `--cobalto` | Primeira capa, abertura, "Sobre nós", rodapé e ícone. |
| Vinho | `#4B0E1B` | `--vinho` | Textos, bordas e botões sobre o rosa. Segunda capa. Itens selecionados. |
| Verde-garrafa | `#103D2F` | `--verde` | Terceira capa. Texto e botão sobre o marfim. |
| Marfim | `#EFE8D6` | `--marfim` | Fundo da frase "Roupa boa é a que você veste muitas vezes." Texto sobre o verde. |
| Giz | `#F4F3EE` | `--giz` | Texto e botão sobre o azul. Contorno das amostras sobre fotos. |

### Cores de apoio, fora da paleta

| Cor | HEX | No código | Onde é usada |
|---|---|---|---|
| Branco | `#FFFFFF` | `--branco` | Fundo geral da página e das fotos do catálogo |
| Cinza muito claro | `#EEEFED` | `--nevoa` | Atrás das fotos da janela da peça e do pedido, enquanto carregam |
| Grafite | `#202427` | `--grafite` | Texto padrão. Na prática, só no atalho "Pular para as roupas" |
| Vinho mais escuro | `#33070F` | `--vinho-escuro` | Botão vinho com o mouse em cima. Com 72% de opacidade, escurece a página atrás das janelas |

### Pares de fundo e texto

| Fundo | Texto | Contraste |
|---|---|---|
| Rosa antigo | Vinho | 8,8 |
| Azul-cobalto | Giz | 8,8 |
| Marfim | Verde-garrafa | 9,9 |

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

## 4. Fontes

As duas vêm do Google Fonts:

- **Sofia Sans Extra Condensed, peso 900:** todos os títulos, nomes grandes e filtros.
- **Kumbh Sans, pesos 400 a 700:** todo o resto. 400 em textos, 500 em alguns preços e nas capas de revista, 600 em botões e nomes de peças, 700 só no nome da peça dentro do pedido.

### Títulos (Sofia Sans Extra Condensed)

| Onde | Celular | Computador | Altura da linha |
|---|---|---|---|
| Título das capas do topo | 152 px | 325 px | 0,70 a 0,76 |
| Frases curtas das capas | 22 px | 36 px | 0,86 a 0,88 |
| Filtros | 26 px | 94 px | 0,84 |
| Nome da peça em destaque | 42 px | 68 px | 0,84 |
| "Roupa boa é a que você veste…" | 101 px | 134 px | 0,87 a 0,93 |
| "Faça a sua capa" | 64 px | 118 px | 0,82 |
| Nome na capa de revista | 52 px | 63 px | 0,80 |
| Frases da capa de revista | 24 px | 29 px | 0,86 |
| Nome na janela da peça | 47 px | 70 px | 0,84 |
| "Seu pedido" | 47 px | 64 px | 0,84 |
| "Sobre nós" | 64 px | 150 px | 0,80 |
| Títulos do rodapé | 24 px | 22 px | 1,00 |

Os títulos têm letras levemente aproximadas: -0,01 a -0,025 em. Os do rodapé e o das medidas ficam no espaçamento normal.

### Textos (Kumbh Sans)

| Onde | Celular | Computador | Peso |
|---|---|---|---|
| Menu | 14,4 px | 16 px | 400 |
| "Edição 01" no topo | 14 px | 16 px | 400 |
| Botões | 17,6 px | 17,6 px | 600 |
| Linha menor do botão da capa | 14 px | 14 px | 400 |
| Nome da peça no catálogo | 16 px | 16 px | 600 |
| Preço no catálogo | 16 px | 16 px | 400 |
| Preço no destaque e na janela da peça | 18,4 px | 18,4 px | 500 |
| Descrição, tamanhos e cores | 16 px | 16 px | 400 |
| Condições de compra | 14,4 px | 15,2 px | 400 |
| Aviso acima do botão | 15,2 px | 15,2 px | 400 |
| Barra "Ver pedido" | 16,8 px | 16,8 px | 600 |
| Texto do "Sobre nós" | 18,7 px | 18,9 px | 400 |
| Rodapé | 14,8 px | 14 px | 400 |
| Texto menor da capa de revista | 11 px | 12,5 px | 500 |

## 5. Espaços, bordas e sombras

### Espaços

- **Margem lateral:** 16 px no celular e 46 px no computador, até o máximo de 64 px (`--margem`).
- **Entre as peças do catálogo:** 8 px na horizontal e 24 px na vertical no celular; 12 px e 32 px a partir de 760 px de largura.
- **Entre opções de cor e tamanho:** 8 px, ou 6 px em telas de até 380 px.
- **Colunas do catálogo:** 2 no celular e uma grade de 12 colunas a partir de 760 px.
- **Mudança para o layout de computador:** 820 px de largura.
- **Telas cheias:** no computador, a capa, a página dupla, "Faça a sua capa" e "Sobre nós" ocupam uma tela cada, com alturas mínimas para telas muito baixas.

Não existe uma escala única de espaços: os valores são definidos em cada parte.

### Bordas

- Botões, fotos, janelas e opções têm **cantos retos**. A única forma arredondada é a bolinha de cor, de 20 px.
- As opções de cor e tamanho têm borda de 1 px em vinho.
- O botão de linha tem contorno interno de 2 px em vinho.
- As linhas divisórias têm 1 px, em vinho a 30% ou giz a 35%.

### Sombras

- Não há sombra decorativa em botões, peças ou janelas.
- Sombra e luz aparecem só na folha de papel, durante a virada de capa.
- O `box-shadow` do código desenha contornos nítidos, não sombras.

## 6. Componentes

**Foco pelo teclado:** o padrão é um contorno de 2 px, afastado 3 px do item. A cor acompanha a área: a cor do texto da capa no topo, vinho sobre o rosa, verde-garrafa sobre o marfim e giz sobre o azul.

### Botão principal (`.botao`)

**Quando usar:** ações como "Adicionar ao pedido", "Enviar pelo WhatsApp" e "Montar outra capa".

| Estado | Como fica |
|---|---|
| Normal | Fundo vinho, texto rosa, altura mínima de 58 px, largura toda do espaço |
| Mouse em cima | Fundo vinho mais escuro |
| Selecionado | Não existe |
| Foco | Contorno vinho |
| Erro | O botão não muda. O aviso aparece acima dele |

Na janela da peça, o texto diz o próximo passo: "Escolher tamanho e cor", "Escolher tamanho", "Escolher cor" ou "Adicionar ao pedido".

### Botão de linha (`.botao-linha`)

**Quando usar:** segunda opção, ao lado do principal, como "Continuar escolhendo" e "Ver o casaco longo".

| Estado | Como fica |
|---|---|
| Normal | Sem fundo, contorno e texto em vinho |
| Mouse em cima | Fundo vinho, texto rosa |
| Selecionado | Não existe |
| Foco | Contorno vinho |
| Erro | Não existe |

### Botão com preço (`.comprar`)

**Quando usar:** para levar a uma peça, nas capas do topo e na página dupla. Mostra a ação à esquerda e o preço à direita.

| Estado | Como fica |
|---|---|
| Normal | Usa as duas cores da área, invertidas. Na primeira capa: fundo giz, texto azul |
| Mouse em cima | As cores se invertem e surge um contorno interno de 2 px |
| Selecionado | Não existe |
| Foco | Contorno na cor do texto da área |
| Erro | Não existe |

### Barra "Ver pedido" (`.ver-pedido`)

**Quando usar:** aparece sozinha quando há peças no pedido e a pessoa já passou da capa.

| Estado | Como fica |
|---|---|
| Normal | Fixa embaixo, fundo vinho, texto rosa, linha rosa de 1 px |
| Mouse em cima | Fundo vinho mais escuro |
| Selecionado | Não existe |
| Foco | Contorno duplo, giz e vinho |
| Erro | Não existe |

### Filtros

**Quando usar:** para escolher o tipo de roupa no catálogo: Todas, Casacos, Blazers, Vestidos e Calças. Ficam presos no topo enquanto o catálogo está na tela.

| Estado | Como fica |
|---|---|
| Normal | Texto vinho, sem fundo |
| Mouse em cima | Linha vinho embaixo da palavra |
| Selecionado | Fundo vinho, texto rosa |
| Foco | Contorno vinho |
| Erro | Não existe |

### Card de peça

**Quando usar:** para cada roupa do catálogo. O card inteiro é um botão que abre a janela da peça.

| Estado | Como fica |
|---|---|
| Normal | Foto na proporção 3:4, nome e preço embaixo, sem caixa nem borda |
| Mouse em cima | Nome sublinhado |
| Selecionado | Não existe |
| Foco | Contorno vinho |
| Erro | Não existe |

Com todas as peças na tela, a primeira é o destaque: ocupa mais espaço e mostra nome grande e descrição. No celular, a sexta peça também ocupa a largura toda, com nome grande.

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
| Catálogo | Recorte 3:4, ajustado peça a peça. A roupa aparece inteira ou quase | Variados: fundo branco, estúdio claro, rua e paisagem | 480, 800 e 1200 px de largura |
| Página dupla | Modelo caminhando | Estúdio, fundo verde | 1200×1600 px |
| Capas de revista | Recorte 3:4, modelo na frente da logo | Estúdio, rua e um ambiente iluminado | 900×1200 e 1200×1600 px |

- Todas as fotos usadas no site são WebP. O navegador escolhe o tamanho certo nas fotos do topo e do catálogo.
- As capas usam dois arquivos: a foto e um recorte da modelo com fundo transparente, que fica por cima do título.
- As outras cores de uma peça são a mesma foto recolorida.
- As fotos do catálogo vêm do Unsplash. O endereço de cada uma está no `script.js`, em `fonte`.

## 8. Animações

| Animação | Quando acontece | Duração |
|---|---|---|
| Virada de capa | Ao tocar nas miniaturas ou deslizar o dedo no topo, e em "Montar outra capa" | 900 ms |
| Abertura com a logo | Só na primeira visita | 950 ms no total |
| Cor do menu | Acompanha a virada de capa | 400 ms, depois de 250 ms |
| Troca de filtro | As peças reaparecem suavemente | 280 ms |
| Foto cresce até a janela | Ao abrir uma peça pelo catálogo | 520 ms |
| Informações da peça se abrem | Junto com a janela | 380 ms, depois de 80 ou 220 ms |
| Troca de cor da peça | A foto nova aparece por cima | 220 ms |
| Pedido entra pela direita | Ao abrir o pedido | 320 ms |
| Fundo escurece | Ao abrir a peça ou o pedido | 300 ms |

**Virada de capa:** a folha se curva como papel, dividida em 8 faixas em áreas com menos de 700 px de largura e 12 nas maiores. Para a frente, a capa atual vira; para trás, a anterior volta por cima. Ela nunca vira sozinha.

**Encaixe da rolagem:** no computador, a página termina o movimento quando a pessoa para perto do começo de uma tela cheia. A duração é a do próprio navegador.

**Com "reduzir movimento" ligado:** as animações da tabela não acontecem. A capa, a foto e as janelas trocam na hora, a abertura não aparece e a rolagem é direta.

## 9. Tom dos textos

| Característica | Exemplo do site |
|---|---|
| Frase curta, com jeito de revista | "Leve e solto" |
| Próximo, falando com a cliente | "Você pede pelo WhatsApp" |
| Opinião simples sobre roupa | "Roupa boa é a que você veste muitas vezes." |
| Detalhe real da peça | "Forro coral" e, embaixo, "aparece no movimento" |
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

**Não faça**

1. Não arredonde botões nem coloque sombra em volta deles.
2. Não use a fonte dos títulos em textos longos.
3. Não coloque texto pequeno sobre partes confusas da foto.
4. Não estique, incline ou redesenhe a logo.
5. Não prometa prazo, desconto ou resultado que a loja não possa cumprir.

## Inconsistências encontradas

Nada foi corrigido. A lista serve para decidir depois.

**Cores**

1. Giz (`#F4F3EE`) e o cinza muito claro (`#EEEFED`) são quase iguais. Giz, branco e marfim também são próximos.
2. Vinho (`#4B0E1B`) e vinho mais escuro (`#33070F`) são próximos, mas o segundo serve para mostrar o mouse em cima.
3. O grafite é a cor padrão do texto, mas quase não aparece.
4. A paleta mostra 6 cores e o site define 10. As 4 de apoio estão na parte 3.
5. Os nomes da paleta são mais completos que os do código: "Rosa antigo" é `--rosa` e "Verde-garrafa" é `--verde`.

**Textos e tamanhos**

6. Há muitos tamanhos quase iguais de texto: 14; 14,4; 14,8; 15,2; 16; 16,8; 17,6 e 18,4 px.
7. As alturas de linha dos títulos variam entre 0,70 e 1,00, sem um padrão.
8. O nome da peça tem peso 600 no catálogo e 700 no pedido.
9. Na tela de 1366 px, os títulos e textos do rodapé ficam menores que no celular.
10. A primeira capa tem um título de revista ("Leve e solto"); as outras duas mostram o nome da peça.
11. O botão da primeira capa diz o nome completo ("Ver o blazer leve"); os outros, não ("Ver o casaco", "Ver a calça").

**Componentes**

12. As alturas mínimas de botões e opções variam: 44, 48, 54, 58, 60 e 64 px.
13. Os botões reagem ao mouse de três jeitos: escurecer, preencher ou inverter as cores.
14. O contorno de foco da barra "Ver pedido" é diferente do padrão.
15. O catálogo muda de layout em 760 px, e o resto do site em 820 px.

**Leitura**

16. Em "Faça a sua capa", alguns textos ficam difíceis de ler sobre a foto. O contorno que resolvia isso foi retirado por escolha visual.

**Fotos e arquivos**

17. As fotos do catálogo misturam fundo branco, estúdio, rua e paisagem.
18. Os arquivos `logo/comparacao.html` e `logo/hero-com-logo.html` são testes antigos, e o site não os usa.
19. As pastas `imagens/melhoradas` e `imagens/png` e as fotos JPEG soltas em `imagens` são originais que o site não carrega.
20. A origem das fotos do topo não está registrada no código, ao contrário das do catálogo.

**Dados**

21. Frete, prazos, trocas, medidas, horários e perfis das redes são fictícios e estão marcados assim no `script.js`.

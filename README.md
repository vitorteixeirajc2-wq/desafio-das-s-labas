# Desafio das Sílabas

Crie uma página de vendas mobile-first, em português brasileiro, para o produto **“Palavra Certa — 60 Enigmas de Sílabas para Alfabetização”**.



Somos concorrentes diretos de uma oferta já validada. Preserve a arquitetura comercial validada: mesma ordem de seções, mesma densidade de texto, mesmos mecanismos, mesmas quantidades, mesma lógica de oferta e mesma quantidade/posição aproximada de imagens. Não redesenhe a estrutura, não invente seção nova, não adicione botão falso e não mude o posicionamento do produto.



Mude somente:

- o nome do produto para **Palavra Certa**;

- a copy, reescrita com sinônimos e frases próprias, mantendo aproximadamente o mesmo tanto de palavras;

- a identidade visual, mais limpa, bonita e premium;

- todas as imagens, que devem ser originais. ## Produto



É um baralho digital em PDF, pronto para imprimir e recortar, com **60 desafios de sílabas** divididos em **6 temas com 10 desafios cada**. Cada desafio traz **4 pistas**: quantas sílabas a palavra tem, como ela começa, como ela termina e o que ela é. Cada desafio possui uma carta-resposta ilustrada correspondente.



O produto é voltado para crianças em alfabetização, pré-escola, 1º e 2º ano e reforço escolar. Pode ser usado por professoras em sala de aula, por mães e pais em casa e por profissionais de reforço/atendimento individual.



A entrega é digital, por e-mail, após a confirmação do pagamento. Não é produto físico, não é curso, não tem videoaulas e não usa WhatsApp em nenhum lugar da página, da entrega ou do suporte.



Preço validado: **R$ 10,00**, pagamento único, Pix ou cartão, com **garantia incondicional de 7 dias**.



## Ângulos dinâmicos por parâmetro `?p=` — obrigatório



A oferta validada roda **uma única página** com vários ângulos de anúncio. Cada criativo aponta para a mesma página mudando só o parâmetro `p` na URL, e a página abre já falando a língua daquele anúncio. Replique exatamente esse mecanismo, com copy própria:



- É **uma página só, um produto só e um preço só (R$ 10)**. O parâmetro `p` **não** muda preço, produto, bônus, garantia nem checkout — muda somente a chamada do hero (headline + subtítulo) e, quando indicado abaixo, o selo de destaque do hero.

- Ao carregar, ler `p` da URL (`URLSearchParams`), validar contra a lista fechada abaixo e aplicar o ângulo correspondente **sem recarregar a página e sem piscar a headline padrão** (resolver o ângulo antes da primeira pintura do hero, ou renderizar o hero já com o ângulo certo).

- Sem `p`, com `p` vazio ou com valor fora da lista: usar o ângulo padrão `jogo`. Nunca quebrar a página por parâmetro inválido.

- Preservar todos os outros parâmetros da URL (UTMs, `fbclid` etc.) intactos. Os botões de rolagem e o checkout não podem apagar o `p` nem as UTMs.

- Guardar o ângulo ativo para uso técnico: `data-angle` no elemento raiz da página e campo oculto/metadata `angle` no checkout, para depois ligarmos Pixel/GA4/Clarity e sabermos qual ângulo vendeu. Isso não aparece para a cliente.

- O restante da página (temas, como jogar, para quem é, BNCC, bônus, empilhamento, checkout, garantia e FAQ) é **idêntico em todos os ângulos** — não duplicar a página por ângulo e não criar rotas separadas.



Ângulos que a página deve suportar, com headline e subtítulo próprios de cada um:



1. **`?p=jogo`** (padrão, sem parâmetro também cai aqui) — dor geral.

   - Headline: “Ela já conhece as letras, mas ainda trava nos sons das sílabas?”

   - Subtítulo: “No Palavra Certa, a criança descobre a palavra com 4 pistas: quantas sílabas tem, como começa, como termina e o que é. São 60 desafios prontos para imprimir.”

2. **`?p=turma`** — professora / sala de aula.

   - Headline: “Uma carta por dia para aquecer a turma na alfabetização”

   - Subtítulo: “60 enigmas de sílabas alinhados à BNCC para usar com a turma toda, em grupos ou em duplas — é só imprimir, ler as pistas e deixar a turma descobrir.”

3. **`?p=casa`** — mãe/pai em casa.

   - Headline: “5 minutos por dia, sem tela, para destravar as sílabas em casa”

   - Subtítulo: “Você lê as 4 pistas, seu filho descobre a palavra e confere na carta-resposta. Brincadeira de detetive que treina a leitura sem parecer lição.”

4. **`?p=familia`** — família / brincar junto.

   - Headline: “Um jogo de pistas para a família inteira brincar e aprender junto”

   - Subtítulo: “60 desafios de sílabas para jogar em família: um lê as pistas, os outros tentam adivinhar a palavra. Quem acerta mais?”

5. **`?p=ferias`** — férias / rotina leve.

   - Headline: “Nas férias, poucos minutos de jogo por dia mantêm a leitura viva”

   - Subtítulo: “Sem tela e sem cobrança: 60 enigmas de sílabas para imprimir e brincar nas férias, no ritmo da criança.”

6. **`?p=enigma`** — curiosidade / desafio.

   - Headline: “Quantas sílabas tem? Como começa? Como termina? Descubra a palavra”

   - Subtítulo: “Cada carta do Palavra Certa é um enigma de 4 pistas. A criança junta os sons, dá o palpite e vira a carta-resposta para conferir.”

7. **`?p=imprime`** — praticidade / imprimir e usar.

   - Headline: “Imprimiu, recortou, jogou: 60 desafios de sílabas prontos”

   - Subtítulo: “Baralho digital em PDF para imprimir em casa, na escola ou na papelaria — funciona até em preto e branco, sem precisar de impressora colorida.”

8. **`?p=kit`** — kit completo / tudo incluso.

   - Headline: “O kit completo: 60 desafios em 6 temas + 3 bônus”

   - Subtítulo: “Bichos, alimentos, casa, escola, natureza e diversão, cada tema com cartas-desafio e cartas-resposta ilustradas, mais 3 bônus para render a semana inteira.”



Exemplos de URL que devem funcionar e abrir já no ângulo certo:

- `/` e `/?p=jogo` → ângulo padrão

- `/?p=turma` → professora

- `/?p=casa` → mãe/pai em casa

- `/?p=familia` → família

- `/?p=ferias` → férias

- `/?p=enigma` → enigma

- `/?p=imprime` → imprimir

- `/?p=kit` → kit completo

- `/?p=qualquer-coisa` → cai no padrão `jogo`, sem erro

- `/?p=turma&utm_source=meta&utm_campaign=teste` → ângulo turma, UTMs preservadas



## Estrutura exata da página



### 1. Barra superior

Faixa fina no topo com o texto curto:



**60 desafios + 3 bônus**



Sem cronômetro, sem contagem regressiva e sem promessa de vagas.



### 2. Hero

Hero centralizado, mobile-first, com:

- chamada principal e subtítulo **dinâmicos pelo parâmetro `?p=`**, exatamente como definido na seção “Ângulos dinâmicos por parâmetro `?p=`” acima (padrão `jogo`: a criança já reconhece as letras, mas ainda trava ao juntar os sons das sílabas; mecanismo das 4 pistas — quantidade de sílabas, começo, final e significado);

- a troca de ângulo muda só headline e subtítulo do hero; imagem, selos, botão e todo o resto da página permanecem iguais em todos os ângulos;

- destaque para **60 desafios prontos para imprimir**;

- imagem principal original do baralho Palavra Certa, com cartas-desafio, cartas-resposta e caixinhas dos temas, em mockup bonito e proporcional, sem distorcer;

- três selos curtos abaixo da imagem: **60 desafios em 6 temas + 3 bônus**, **Alinhado à BNCC** e **Sala de aula, reforço ou casa**;

- botão principal **“Ver as cartas”**, rolando suavemente para a seção dos temas.



Não mostrar preço no hero.



### 3. O que a pessoa recebe

Título da seção equivalente a **“Um baralho com 6 temas e 60 desafios”**.  Texto curto explicando que cada carta-desafio apresenta quatro pistas e que cada uma tem sua carta-resposta ilustrada para conferir o acerto.



Criar carrossel ou cards deslizáveis, um para cada tema, nesta ordem:

1. **Bichos** — animais de casa, da fazenda e da natureza;

2. **Alimentos** — frutas, lanches e comidas do dia a dia;

3. **Dentro de Casa** — objetos que a criança vê todos os dias;

4. **Vida Escolar** — materiais da mochila e da sala de aula;

5. **Mundo Natural** — céu, chuva, mar, plantas e paisagens;

6. **Diversão e Passeios** — brinquedos, parque e momentos de lazer.



Em cada card mostrar:

- imagem original das cartas daquele tema;

- **10 desafios com 4 pistas**;

- **10 cartas-resposta ilustradas**;

- indicador simples de posição do carrossel.



### 4. Como jogar

Título equivalente a **“Leia as pistas, descubra e confira”**.



Mostrar 3 passos numerados:

1. **Pegue uma carta** — o adulto lê as pistas em voz alta ou a criança lê sozinha;

2. **Descubra a palavra** — a criança junta as quatro pistas e dá o palpite, sozinha, em dupla ou com a turma;

3. **Confira a resposta** — vire a carta-resposta ilustrada e veja se acertou.



Incluir uma imagem original da caixa do baralho com algumas cartas-resposta ao lado.



### 5. Para quem é

Título equivalente a **“Funciona na sala, no reforço e em casa”**.



Três blocos curtos:

- **Professoras** — para usar com a turma toda, em grupos ou duplas; uma carta por dia como aquecimento da aula, com alinhamento à BNCC;

- **Mães e pais** — poucos minutos por dia, sem tela; o adulto lê as pistas e a criança descobre a palavra como uma brincadeira de detetive;

- **Reforço e atendimento** — para treinar os sons das sílabas no ritmo de cada criança, conferindo a resposta na hora.



### 6. Alinhamento à BNCC

Título equivalente a **“Pensado para o planejamento: alinhado à BNCC”**.



Texto curto afirmando que os 60 desafios trabalham habilidades de Língua Portuguesa da BNCC voltadas à alfabetização.



Mostrar estes 6 códigos, cada um em card ou linha organizada, com explicação própria e curta de como aparece no baralho:

- **EF01LP06** — separar palavras em sílabas oralmente; no jogo, a pista da quantidade de sílabas;

- **EF01LP09** — comparar sons de sílabas iniciais, mediais e finais; no jogo, as pistas de começo e final da palavra;

- **EF01LP08** — relacionar sons das sílabas com a escrita; no jogo, a sílaba escrita na carta;

- **EF01LP05** — reconhecer a escrita alfabética como representação dos sons da fala; no jogo, ligar o que ouve ao que está escrito;

- **EF12LP01** — ler palavras novas e reconhecer palavras frequentes; no jogo, a palavra escrita na carta-resposta;

- **EI03EF09** — levantar hipóteses sobre a escrita e registrar palavras; no bônus de criar os próprios enigmas.



Nota pequena ao final informando que são códigos de habilidades da BNCC de Língua Portuguesa do Ensino Fundamental e da Educação Infantil.



### 7. Bônus

Título equivalente a **“Hoje você também leva 3 bônus”**.



Três cards, cada um com imagem original, nome, descrição curta e valor riscado com **HOJE GRÁTIS**:

1. **Mapa das Sílabas** — tabela ilustrada para a criança que ainda está aprendendo as sílabas encontrar sons como GA, TO e outros. De **R$ 9** por grátis;

2. **5 Formas de Brincar** — modos individual, em dupla, em grupo, contra o relógio e com placar, para render a semana inteira. De **R$ 8** por grátis;

3. **Crie Seu Enigma** — cartas em branco e 30 palavras extras para a criança escrever as próprias pistas e desafiar a turma ou a família. De **R$ 8** por grátis.



### 8. Empilhamento da oferta

Título equivalente a **“Tudo o que você recebe”**.



Imagem original do kit completo do Palavra Certa, com caixa principal e os seis temas.



Lista completa:

- Cartas do tema **Bichos** — 10 desafios + 10 respostas ilustradas — **R$ 12**;

- Cartas do tema **Alimentos** — 10 desafios + 10 respostas ilustradas — **R$ 12**;

- Cartas do tema **Dentro de Casa** — 10 desafios + 10 respostas ilustradas — **R$ 12**;

- Cartas do tema **Vida Escolar** — 10 desafios + 10 respostas ilustradas — **R$ 12**;

- Cartas do tema **Mundo Natural** — 10 desafios + 10 respostas ilustradas — **R$ 12**;

- Cartas do tema **Diversão e Passeios** — 10 desafios + 10 respostas ilustradas — **R$ 12**;

- Bônus **Mapa das Sílabas** — de R$ 9, grátis;

- Bônus **5 Formas de Brincar** — de R$ 8, grátis;

- Bônus **Crie Seu Enigma** — de R$ 8, grátis.



Fechamento do empilhamento:

- **Valor total: de R$ 97** riscado;

- **Hoje, tudo por R$ 10**;

- frase curta equivalente a **“Menos de R$ 0,20 por desafio”**.



### 9. Checkout embutido

Logo após o empilhamento, criar a seção de checkout embutido na própria página, com `id="checkout"`. Todos os botões de compra devem rolar para essa seção. Sem pop-up, sem redirecionamento para outra página e sem botão falso.



O checkout visual deve conter:

- resumo do produto **Palavra Certa — 60 Enigmas de Sílabas**;

- total **R$ 10,00**;

- campos de **nome completo**, **e-mail** e **CPF**;

- escolha entre **Pix** e **cartão de crédito**;

- no Pix, área visual para QR Code e código copia e cola;

- no cartão, campos visuais de número, validade, CVV e nome do titular;

- botão principal **“Quero o Palavra Certa por R$ 10”**;

- selos curtos: **Pix ou cartão**, **Acesso imediato pelo e-mail** e **Compra segura**;

- validação visual básica dos campos obrigatórios;

- espaço técnico preparado para integração posterior com Pagar.me, sem expor nenhuma chave no front-end;

- espaços preparados para Pixel da Meta, Google Analytics 4 e Microsoft Clarity;

- campo oculto/metadata `angle` carregando o ângulo ativo do parâmetro `?p=` (ou `jogo` no padrão), junto das UTMs preservadas, para atribuirmos a venda ao criativo/ângulo depois. Preço e total são os mesmos em todos os ângulos.



Não simular pagamento aprovado e não prometer cobrança real nesta etapa; o checkout deve ficar visualmente completo e pronto para ligarmos o backend depois.  ##Garantia   selo visual **7 dias**;

- título **“Garantia incondicional de 7 dias”**;

- texto curto: se a pessoa não gostar do material, pode pedir o dinheiro de volta dentro de 7 dias, sem perguntas.



### 11. Perguntas frequentes

FAQ em acordeão, com estas 8 perguntas e respostas curtas, reescritas com palavras próprias:

1. **Para qual idade serve?** Crianças em alfabetização, pré-escola, 1º e 2º ano e reforço; com quem ainda não lê, um adulto lê as pistas.

2. **Posso usar com a turma inteira?** Sim, com a turma toda, grupos, duplas ou individualmente; pode imprimir cópias para as turmas.

3. **Funciona em casa com uma criança só?** Sim; poucos minutos por dia, lendo as pistas e descobrindo a palavra.

4. **O material segue a BNCC?** Sim; os códigos e habilidades estão apresentados na página para facilitar o planejamento.

5. **Vou receber cartas físicas pelo correio?** Não; é um baralho digital em PDF, pronto para imprimir e recortar.

6. **Preciso de impressora colorida?** Não; colorido fica mais bonito, mas funciona em preto e branco, em casa, na escola ou na papelaria.

7. **Como recebo o material?** Após a confirmação do pagamento, o acesso chega por e-mail.

8. **Posso compartilhar ou revender?** O uso é pessoal, com a família ou com as próprias turmas; não é permitido revender, repassar ou publicar os arquivos.



### 12. Rodapé

Rodapé simples com o nome **Palavra Certa**, aviso de produto digital e espaço para links de termos e privacidade. Sem WhatsApp, sem telefone e sem endereço inventado.



## Direção visual



- Mobile-first, página centralizada, largura confortável de leitura e textos centralizados nos títulos e blocos principais.

- Visual educacional premium, alegre e limpo: fundo creme claro, verde-azulado como cor principal, coral e amarelo como acentos, cards brancos arredondados e sombras suaves.

- Tipografia arredondada e muito legível; títulos fortes, sem exagero.

- Imagens originais, leves, proporcionais e sem distorção: mockup do baralho no hero, cartas de cada tema, caixa com cartas-resposta, imagens dos 3 bônus e kit completo no empilhamento.

- Ilustrações infantis bonitas e consistentes, sem copiar personagens, cartas ou identidade de outro produto.

- Sem espaçamento morto, sem blocos vazios, sem imagem esticada e sem texto cortado no celular.

- Preço somente no empilhamento da oferta e no checkout.

- Botões grandes, fáceis de tocar, com contraste forte.

- Carrossel dos temas suave no toque e acordeão de FAQ funcional.

- Página rápida, responsiva e acessível, com textos alternativos nas imagens.            AQUI ESTÃO TODAS AS URLS Jogo: https://palavrasecreta.papelproposito.com.br/?p=jogo

Turma: https://palavrasecreta.papelproposito.com.br/?p=turma

Casa: https://palavrasecreta.papelproposito.com.br/?p=casa

Família: https://palavrasecreta.papelproposito.com.br/?p=familia

Férias: https://palavrasecreta.papelproposito.com.br/?p=ferias

Enigma: https://palavrasecreta.papelproposito.com.br/?p=enigma

Imprime: https://palavrasecreta.papelproposito.com.br/?p=imprime

Kit: https://palavrasecreta.papelproposito.com.br/?p=kit

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4ef4ed85-ad86-4163-8cfb-b74dba93522e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

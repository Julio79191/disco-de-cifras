# Disco de Cifras

Um disco de cifras interativo, feito para ensinar criptografia às crianças em sala de aula. O aluno gira o anel de dentro sobre o anel de letras de fora, igual a um disco de madeira de verdade, e usa o par de letras que aparece para cifrar e decifrar mensagens secretas.

É a **cifra de César**: cada letra anda um número fixo de casas no alfabeto, e esse número é a **chave**.

## O que dá para fazer

- **Girar o disco** arrastando com o dedo ou o mouse, pelos botões ↺ ↻ ou pelas setas do teclado. Ao soltar, o anel se encaixa sozinho na casa mais próxima.
- **Ver o par de cada letra** tocando numa letra do anel de fora.
- **Trocar o anel de dentro** entre letras (A B C) e números de 0 a 25 (1 2 3).
- **Ver a chave** (+N) ao lado do par de letras, ou escondê-la com o botão **Mostrar chave**.
- **Cifrar e decifrar** mensagens. Cada aba guarda o próprio texto, e acentos e ç viram letras simples.
- **Resolver desafios**: o site sorteia uma mensagem secreta e dá a chave como uma conta de matemática com resultado entre 1 e 25. Quando o aluno acerta, aparece uma mensagem de parabéns.

A página abre com uma tela de letras que se embaralham até formar **CRIPTOGRAFIA**, e essa palavra é o botão de entrada.

## Estrutura do projeto

```
disco-de-cifras/
├── index.html          estrutura da página (só HTML, sem estilos nem scripts dentro)
├── css/
│   └── estilos.css     todo o visual, dividido em 4 seções comentadas
├── js/
│   ├── disco.js        desenho do disco em SVG, giro, cifra, decifra e desafios
│   ├── titulo.js       efeito da palavra "cifras" no título
│   └── abertura.js     tela de abertura e fundo de letras animado
└── assets/
    ├── fonts/
    │   └── GothicJoker.ttf   fonte das letras do disco
    └── img/
        ├── carvalho.jpg      textura do anel de fora
        └── nogueira.jpg      textura do anel de dentro e do centro
```

Os três scripts são carregados no fim do `index.html`, nesta ordem: `disco.js`, `titulo.js` e `abertura.js`. Cada um fica dentro de um bloco `{ }` próprio, então nenhum interfere nas variáveis dos outros.

### Como o disco funciona (`js/disco.js`)

- O disco é desenhado em **SVG** com um `viewBox` de 400×400. As 26 casas ficam a cada 360°/26 ≈ 13,85°.
- O anel de dentro é um grupo `<g id="rot">` girado com `transform: rotate()`. O deslocamento em casas é `Math.round(rot / S)`, onde `S` é o ângulo de uma casa.
- A função `under(i)` diz qual símbolo do anel de dentro está embaixo da letra `i` de fora. Cifrar usa `under`, decifrar faz o caminho inverso.
- Os desafios usam a função `conta(k)`, que monta uma soma, subtração, multiplicação ou divisão com resultado `k` (de 1 a 25).

### Animações e acessibilidade

- Quem tem a opção **reduzir movimento** ligada no sistema vê a abertura e o título sem animação.
- O disco funciona pelo teclado: Tab até o disco e setas para girar. Leitores de tela recebem rótulos como "Chave: mais 3".

## Como rodar no computador

Não tem instalação nem build. Abra o `index.html` no navegador.

Se as imagens não carregarem ao abrir o arquivo direto, rode um servidor simples na pasta do projeto:

```bash
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

## Publicação (Vercel)

O site é estático, então a Vercel publica os arquivos do jeito que estão:

1. Em vercel.com, **Add New → Project** e importe este repositório.
2. Em **Framework Preset**, deixe **Other**, sem comando de build.
3. Clique em **Deploy**.

Depois disso, todo envio (push) para a branch `main` publica uma versão nova sozinho.

## Tecnologias

HTML, CSS e JavaScript puros, sem bibliotecas. As fontes de texto vêm do Google Fonts.

## Créditos e licenças

- **Fontes do Google Fonts** (Roboto, Josefin Sans, Special Elite, Playfair Display, Bebas Neue, Cinzel, Courier Prime, Abril Fatface e Bungee): licença livre (SIL Open Font License ou Apache 2.0).
- **Gothic Joker** e as **texturas de madeira**: arquivos fornecidos pelo autor. Antes de divulgar o site, confirme se as licenças permitem uso público.

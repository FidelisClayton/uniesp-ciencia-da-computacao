---
materia: logica-matematica
aula: 7
titulo: Portas lógicas
autoria: Profa. Priscilla Almeida
slides: 34
arquivo: LM-07.pdf
---

> Convenção: valores e expressões escritos sobre as figuras (em azul, vermelho, verde ou com marca-texto amarelo) são transcritos dentro da linha `[Figura: …]` que os contém, ou no texto do slide quando soltos. Células vazias estão em branco no slide. `[Figura: …]` descreve imagens e circuitos; `[Nota: …]` aponta algo do slide sem corrigi-lo. Negação: o slide a escreve com sobrebarra; aqui vira `¬X` para uma variável e `¬(…)` para uma barra sobre um grupo (ex.: `¬(A+B)` é a barra sobre A+B; `¬A+¬B` tem uma barra sobre cada letra). O produto aparece no slide como `.`, `·` ou `•`; aqui `.` e `·` são mantidos como escritos e `•` vira `·`.

## Slide 1

[Figura: fundo azul-escuro com linhas de circuito e contornos de portas lógicas (E e OU)]

PORTAS LÓGICAS EM SISTEMAS DIGITAIS (ÁLGEBRA DE BOOLE)

uniesp Centro Universitário
Lógica Matemática
Profa. Priscilla Almeida

## Slide 2

sistemas digitais

“Um sistema digital é um sistema matemático que define informações como valores numéricos. Dessa forma, é possível definir operações digitais como cálculos matemáticos. Comumente trabalhamos com valores numéricos na base decimal, mas um sistema digital trabalha no sistema binário, onde cada dígito possui apenas 2 valores possíveis. Esses dois valores são definidos como “**níveis lógicos**” e adota-se o valor de 0 (zero) ou 1 (um) apenas.

Transportando esse sistema para um sistema eletrônico, é necessário apresentar esses dois valores como sinais elétricos. Para tanto, podemos entendê-los como:

- Ligado ou desligado;
- Nível alto ou nível baixo;
- Alimentado ou em zero;
- VCC ou GND/Terra.

## Slide 3

sistemas digitais

As operações observáveis para esses níveis lógicos são definidas como **operações lógicas**. Todas as possíveis operações lógicas são baseadas em apenas **3 OPERAÇÕES PRIMÁRIAS**, que são:

- **Produto lógico**
- **Soma lógica**
- **Inversão**

[Figura: faixa cinza com três portas azuis. Porta AND: entradas A e B, saída `AB`. Porta OR: entradas A e B, saída `A + B`. Inversor (triângulo com bolinha, rótulo "inversor"): entrada A, saída `¬A`]

## Slide 4

Álgebra de Boole(?)

“É um ramo da matemática e da lógica que trata das operações sobre conjuntos finitos. Foi desenvolvida por George Boole no século XIX como uma formalização matemática da lógica. A álgebra de Boole é fundamental para a teoria dos circuitos digitais e para a computação, pois fornece uma estrutura para representar e manipular sistemas lógicos. Ela opera em variáveis que assumem apenas dois valores, tipicamente "verdadeiro" (1) e "falso" (0), e define operações como AND, OR e NOT, que correspondem às operações lógicas fundamentais. **Essas operações podem ser combinadas para criar expressões lógicas complexas** e são a base para o projeto e análise de circuitos digitais, bem como para a lógica de programação em computação”.

[Figura: quadro das portas AND (`AB`), OR (`A + B`) e inversor (`¬A`), igual ao do slide 3]

## Slide 5

Porta lógica AND (E)

As portas lógicas E (AND) utilizam-se do operador de produto lógico. A saída é igual a 1 se todas as entradas for 1. A saída é igual a zero se ao menos uma entrada for 0, se todas entradas não forem 1.

[Figura: título "PORTA E (AND)" e `C=A·B`; porta AND cinza com entradas A e B e saída C]

| A | B | C |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## Slide 6

Porta lógica AND (E)

Para se explicar o funcionamento da porta E (AND) pode-se fazer um paralelo com um circuito com interruptores, como na figura abaixo. Para que a lâmpada acenda é preciso que os dois interruptores estejam ligados.

[Figura: circuito com uma fonte, dois interruptores ligados um depois do outro (em série) e uma lâmpada, em um único laço]

## Slide 7

Porta lógica OR (OU)

A porta lógica OU (OR) utiliza-se do operador de soma lógica. A saída é igual a 1 se pelo menos uma das entradas for 1. A saída é igual a zero se nenhuma entrada for 1, todas forem zero.

[Figura: título "PORTA OU (OR)" e `C=A+B`; porta OR cinza com entradas A e B e saída C]

| A | B | C |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

## Slide 8

Porta lógica OR (OU)

Uma forma simples de se entender o funcionamento da porta OU (OR) é pensar em um circuito com interruptores em paralelo, como na figura abaixo. Para que a lâmpada acenda é preciso que um dos dois interruptores esteja ligado.

[Figura: circuito com uma fonte, dois interruptores em ramos paralelos (um sobre o outro) e uma lâmpada]

## Slide 9

EXEMPLO 1

[Figura: circuito com entradas A, B e C. Porta AND com entradas A e B; sua saída, rotulada `A.B`, entra na primeira entrada de uma porta OR; C entra na segunda entrada da OR. Saída da OR: `S=A.B+C`]

A=0    B=1    C=1

## Slide 10

EXEMPLO 1

[Figura: o mesmo circuito do slide 9, com valores em azul: A=0, B=1, C=1 nas entradas; sobre a saída da AND, `0·1=0` (o 0 final com marca-texto amarelo); sob a saída S, `0+1=1` (o 0 inicial em amarelo, o 1 final em ciano)]

A=0    B=1    C=1

## Slide 11

EXEMPLO 2

[Figura: circuito com entradas A, B, C e D. Porta OR 1 com entradas A e B; porta OR 2 com entradas C e D; as saídas das duas OR entram nas duas entradas de uma porta AND. Saída da AND: `S=`, sem expressão]

A = 0   B = 1   C = 1   D = 1

## Slide 12

EXEMPLO 2

[Figura: o mesmo circuito do slide 11, com valores em azul: A=0, B=1, C=1, D=1 nas entradas; saída da OR 1 rotulada em vermelho `(A+B)`, com `0+1=1`; saída da OR 2 rotulada em vermelho `(C+D)`, com `1+1=1`; saída final `S= (A+B)·(C+D)` em vermelho, com `1·1=1` (o 1 final em amarelo)]

A = 0   B = 1   C = 1   D = 1

## Slide 13

Porta lógica NOT (NÃO)

A porta NÃO ou inversora (NOT) utiliza o operador de inversão. Para um determinado valor na entrada, a saída possui um valor contrário ao da entrada. Se a entrada for 1, a saída será 0. Se a entrada for 0, a saída será 1. Ou seja, para um valor na entrada a saída será seu complemento, ou o inverso do valor na entrada.

[Figura: título "PORTA NÃO (NOT)"; inversor cinza (triângulo com bolinha) com entrada A e saída `¬A`]

| A | ¬A |
|---|----|
| 0 | 1 |
| 1 | 0 |

## Slide 14

EXEMPLO 3

[Figura: circuito com entradas A e B. A entra direto na primeira entrada de uma porta OR; B passa por um inversor (triângulo com bolinha) e a saída do inversor entra na segunda entrada da OR. A saída da OR não tem rótulo. Valores em azul: A=0, B=1]

## Slide 15

EXEMPLO 3

[Figura: o mesmo circuito do slide 14, com A=0 e B=1 em azul; em vermelho, `0` sob a saída do inversor (valor que entra na OR) e `0+0 = 0` na saída da OR]

## Slide 16

Portas lógicas em sistemas digitais

[Figura: tabela "BLOCOS LÓGICOS BÁSICOS", azul, transcrita abaixo]

| Porta | Símbolo usual | Tabela Verdade | Função Lógica | Expressão |
|---|---|---|---|---|
| E / AND | [porta AND, duas entradas] | A B S: 0 0 0; 0 1 0; 1 0 0; 1 1 1 | **Função E**: assume 1 quando todas as variáveis forem 1 e 0 nos outros casos. | S = A·B |
| OU / OR | [porta OR, duas entradas] | A B S: 0 0 0; 0 1 1; 1 0 1; 1 1 1 | **Função OU**: assume 0 quando todas as variáveis forem 0 e 1 nos outros casos. | S = A+B |
| NÃO / NOT | [inversor] | A S: 0 1; 1 0 | **Função NOT**: inverte a variável aplicada a sua entrada. | S = ¬A |

## Slide 17

Portas lógicas em sistemas digitais

[Figura: quadro "BLOCOS LÓGICOS BÁSICOS", igual ao do slide 16]

[Figura: balão verde-água com lâmpada e o texto "PEGA A DICA!"]

Fals0
Verda-
de1ro

[Figura: no "Fals0" o 0 final está em amarelo; no "Verda-de1ro" o 1 está em amarelo; ficam ao lado das linhas E (AND) e OU (OR) da tabela]

## Slide 18

Porta lógica NAND (NÃO E)

A porta lógica NÃO E (NAND) utiliza-se do operador de produto lógico e o de inversão. A saída é igual a 0 se todas as entradas for 1. A saída é igual a 1 se ao menos uma entrada for 0, se todas entradas não forem 1.

[Figura: título "PORTA NÃO E (NAND)" e `D= ¬(A·B)`. À esquerda, porta NAND (AND com bolinha na saída) com entradas A e B e saída D. Sinal `=`. À direita, porta AND com entradas A e B, saída C, que entra em um inversor (triângulo com bolinha) de saída D]

| A | B | C | D |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

## Slide 19

Porta lógica NOR (NÃO OU)

A porta lógica NÃO OU (NOR) utiliza-se do operador de soma lógica e o de inversão. A saída é igual a 0 se pelo menos uma das entradas for 1. A saída é igual a 1 se nenhuma entrada for 1, todas forem zero.

[Figura: título "PORTA NÃO OU (NOR)" e `D = ¬(A+B)`. À esquerda, porta NOR (OR com bolinha na saída) com entradas A e B e saída D. Sinal `=`. À direita, porta OR com entradas A e B, saída C, que entra em um inversor de saída D]

| A | B | C | D |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 |

## Slide 20

Porta lógica XOR (OU EXCLUSIVO)

As portas lógicas OU EXCLUSIVO (XOR) utilizam-se do operador de soma lógica, com um círculo. A saída é igual a 0 se as entradas forem iguais. A saída é igual a 1 se as entradas não forem iguais, se uma delas diferirem das outras.

[Figura: título "PORTA OU EXCLUSIVO (XOR)" e `C=A⊕B`; porta XOR cinza (OR com um arco duplo na entrada) com entradas A e B e saída C]

| A | B | C |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

## Slide 21

Porta lógica XNOR (NÃO OU EXCLUSIVO)

As portas lógicas NÃO OU EXCLUSIVO (XNOR) utilizam-se do operador de soma lógica, com um círculo e o de inversão. Tem as saídas inversas da operação XOR. A saída é igual a 1 se as entradas forem iguais. A saída é igual a 0 se se as entradas não forem iguais, se uma delas diferirem das outras.

[Figura: título "PORTA NÃO OU EXCLUSIVO (XNOR)" e `C=¬(A⊕B)`; porta XNOR cinza (XOR com bolinha na saída) com entradas A e B e saída C]

| A | B | C |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## Slide 22

EXEMPLO 4

[Figura: circuito com entradas A, B, C e D (valores em azul: A=0, B=1, C=0, D=1). Porta NOR 1 (OR com bolinha) com entradas A e B; porta NAND (AND com bolinha) com entradas C e D; as saídas da NOR 1 (entrada de cima) e da NAND (entrada de baixo) entram em uma porta NOR 2 (OR com bolinha). Saída da NOR 2: S, sem expressão]

## Slide 23

EXEMPLO 4

[Figura: o mesmo circuito do slide 22, com valores em amarelo nas entradas: A=0, B=1, C=0, D=1. Acima da NOR 1: `¬(A+B)    0 + 1 = 1    negando 0` (o 1 em amarelo, o 0 final em verde). Abaixo da NAND: `¬(C . D)    0 . 1 = 0  negando 1` (o 0 em amarelo, o 1 final em verde). À direita, sob a saída S: `¬((A +B) + (C*D)) =` e, na linha de baixo, `0 + 1 = 1 negando 0` (`0 + 1 = 1` em verde, o 0 final em amarelo)]

[Nota: no slide a sobrebarra de `(A +B) + (C*D)` cobre a expressão inteira; as barras separadas sobre `(A+B)` e `(C . D)` aparecem só nos rótulos de cada porta.]

## Slide 24

EXEMPLO 5

[Figura: circuito com entradas A, B e C (valores com marca-texto amarelo: A=0, B=1, C=0). Porta XNOR (XOR com bolinha) com entradas A e B (B vem de um ponto de derivação na linha de B); porta AND com entradas B (do mesmo ponto de derivação) e C (de um ponto de derivação na linha de C); a saída da XNOR (entrada de cima) e a saída da AND (entrada de baixo) entram em uma porta XOR (sem bolinha). Saída da XOR: sem rótulo]

## Slide 25

EXEMPLO 5

[Figura: o mesmo circuito do slide 24, com A=0, B=1, C=0 em amarelo. Sobre a XNOR, em vermelho: `XNOR   Iguais = 1  Diferentes 0`; acima dela, em verde: `¬(A⊕B) = 0`. Sob a AND, em verde: `B . C = 1 . 0 = 0`. Sob a XOR, em vermelho: `XOR  Iguais = 0  Diferentes 1`. À direita da XOR, em verde: `¬(A ⊕ B) ⊕ (B.C)=` e, abaixo, `0 ⊕ 0 = 0`]

[Nota: no slide a sobrebarra de `(A ⊕ B )` cobre só esse parêntese, não a expressão toda.]

## Slide 26

[Figura: tabela "BLOCOS LÓGICOS BÁSICOS", transcrita abaixo; símbolos como no slide 16, mais NAND, NOR, XOR e XNOR]

| PORTA | Símbolo Usual | Tabela da Verdade | Função Lógica | Expressão |
|---|---|---|---|---|
| E / AND | [porta AND, entradas A e B, saída S] | A B S: 0 0 0; 0 1 0; 1 0 0; 1 1 1 | Função E: Assume 1 quando todas as variáveis forem 1 e 0 nos outros casos. | S=A.B |
| OU / OR | [porta OR, entradas A e B, saída S] | A B S: 0 0 0; 0 1 1; 1 0 1; 1 1 1 | Função E: Assume 0 quando todas as variáveis forem 0 e 1 nos outros casos. | S=A+B |
| NÃO / NOT | [inversor, entrada A, saída S] | A S: 0 1; 1 0 | Função NÃO: Inverte a variável aplicada à sua entrada. | S=¬A |
| NE / NAND | [porta NAND, entradas A e B, saída S] | A B S: 0 0 1; 0 1 1; 1 0 1; 1 1 0 | Função NE: Inverso da função E. | S=¬(A.B) |
| NOU / NOR | [porta NOR, entradas A e B, saída S] | A B S: 0 0 1; 0 1 0; 1 0 0; 1 1 0 | Função NOU: Inverso da função OU. | S=¬(A+B) |
| OU Exclusivo / XOR | [porta XOR, entradas A e B, saída S] | A B S: 0 0 0; 0 1 1; 1 0 1; 1 1 0 | Função OU Exclusivo: Assume 1 quando as variáveis assumirem valores diferentes entre si. | S=A⊕B; S=¬A.B+A.¬B |
| Coincidência / XNOR | [porta XNOR, entradas A e B, saída S] | A B S: 0 0 1; 0 1 0; 1 0 0; 1 1 1 | Função Coincidência: Assume 1 quando houver coincidência entre os valores das variáveis. | S=¬(A⊙B); S=¬A.¬B+A.B |

[Nota: a linha OU traz "Função E:" no lugar de "Função OU:". O símbolo da coincidência é desenhado como ⊙ (círculo com ponto) e, no slide 28, a sobrebarra cobre `A⊙B`.]

## Slide 27

[Figura: as três primeiras linhas (E, OU, NÃO) da tabela "BLOCOS LÓGICOS BÁSICOS" do slide 26, ampliadas, com os mesmos símbolos, tabelas da verdade, funções e expressões (`S=A.B`, `S=A+B`, `S=¬A`); a linha OU traz "Função E:" como no slide 26]

Fals0
Verda-
de1ro

[Figura: no "Fals0" o 0 final está em amarelo; no "Verda-de1ro" o 1 está em amarelo; ficam ao lado das linhas E e OU]

## Slide 28

[Figura: as linhas NE, NOU, OU Exclusivo e Coincidência da tabela do slide 26, ampliadas, com o cabeçalho PORTA / Símbolo Usual / Tabela da Verdade / Função Lógica / Expressão e o mesmo conteúdo: NAND `S=¬(A.B)`; NOR `S=¬(A+B)`; XOR `S=A⊕B` e `S=¬A.B+A.¬B`; XNOR `S=¬(A⊙B)` e `S=¬A.¬B+A.B`]

Iguais =0
Diferentes = 1

Iguais =1
Diferentes = 0

[Figura: `Iguais =0 / Diferentes = 1` (marca-texto amarelo) ao lado da linha XOR; `Iguais =1 / Diferentes = 0` (amarelo) ao lado da linha XNOR]

## Slide 29

Portas lógicas:  Teorema de De Morgan

- Uma operação NAND é igual a uma operação OR com todas as entradas invertidas;
- Uma operação NOR é igual a uma operação AND com todas as entradas invertidas.

## Slide 30

Portas lógicas:  Teorema de De Morgan

- Uma operação NAND é igual a uma operação OR com todas as entradas invertidas;
- Uma operação NOR é igual a uma operação AND com todas as entradas invertidas.

[Figura: `C = ¬(A·B) = ¬A+¬B`. À esquerda, porta NAND (AND com bolinha na saída) com entradas A e B e saída C; sinal `=`; à direita, porta OR com uma bolinha em cada entrada (A e B) e saída C]

[Figura: `C = ¬(A+B) = ¬A·¬B`. À esquerda, porta NOR (OR com bolinha na saída) com entradas A e B e saída C; sinal `=`; à direita, porta AND com uma bolinha em cada entrada (A e B) e saída C]

## Slide 31

Associação de portas lógicas

Se utilizarmos expressões booleanas, podemos determinar diretamente a expressão lógica de saída de um circuito.

[Figura: `C= ¬(A·B)`. Porta NAND com entradas A e B e saída C; C entra na primeira entrada de uma porta OR e D entra na segunda; saída da OR: E. À direita: `E=C+D` e `E=¬(A·B)+D`]

[Nota: no slide a sobrebarra de `E=(A•B)+D` cobre só `A•B`, dentro do parêntese.]

## Slide 32

Associação de portas lógicas

Todo circuito lógico, por mais complexo que seja, é formado pela combinação de portas lógicas básicas.

Todo o circuito lógico executa uma função booleana e, por mais complexo que seja, é formado pela interligação das portas lógicas básicas. Assim, pode-se obter a expressão booleana que é executada por um circuito lógico qualquer.

[Figura: circuito com entradas A, B, C e D. Porta OR com entradas A e B, saída rotulada `A+B`; porta OR com entradas C e D, saída rotulada `C+D`; as duas saídas entram em uma porta AND. Saída da AND: `(A+B).(C+D)`, ligada a S]

## Slide 33

Associação de portas lógicas

é possível desenhar um circuito lógico que executa uma função booleana qualquer, ou seja, pode-se desenhar um circuito a partir de sua expressão característica

Exemplo
expressão S=(A+B).C.(B+D)

[Figura: imagem de uma mão segurando uma caneta, à esquerda]

[Figura: captura de tela do site "Logic Gate Simulator" (descrição em inglês: simulador online de portas AND, OR, NOT, NAND, NOR e XOR), com um circuito montado: três chaves de entrada (a de cima OFF, as outras duas ON), uma porta AND com as duas primeiras entradas, uma porta OR com a saída da AND e a terceira entrada, e um bloco OUTPUT; ao lado, a lista de portas (INPUT, OUTPUT, NOT, AND, AND (3 inputs), NAND, OR, NOR, XOR) com OR selecionado]

## Slide 34

Exemplo
expressão S=(A+B).C.(B+D)

Para o primeiro parêntese tem-se uma soma booleana A+B, logo o circuito que o executa será uma porta OU. Para o segundo, tem-se outra soma booleana B+D, logo o circuito será uma porta OU. Posteriormente tem-se a multiplicação booleana de dois parênteses juntamente com a variável C, sendo o circuito que executa esta multiplicação uma porta E. Para finalizar, unem-se as respectivas ligações obtendo o circuito completo.

[Figura: quadro de três colunas, "Primeiro Passo", "Segundo Passo" e "Terceiro Passo". Primeiro Passo: porta OR com entradas A e B, saída `S1` (rótulo `(A+B)`); porta OR com entradas B e D, saída `S2` (rótulo `(B+D)`). Segundo Passo: porta AND de três entradas `S1`, `C` e `S2`, saída `S`. Terceiro Passo: circuito completo; a entrada A vai à primeira entrada da OR de cima; B (com ponto de derivação) vai à segunda entrada da OR de cima e à primeira da OR de baixo; D vai à segunda entrada da OR de baixo; C atravessa o desenho e entra no meio da AND de três entradas; a saída da OR de cima entra na entrada de cima da AND e a da OR de baixo na entrada de baixo; saída da AND: S]

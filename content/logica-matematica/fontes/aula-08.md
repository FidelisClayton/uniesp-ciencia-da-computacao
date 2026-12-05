---
materia: logica-matematica
aula: 8
titulo: Portas lógicas + exercício
autoria: Profa. Priscilla Almeida
slides: 31
arquivo: LM-08.pdf
---

> Convenção: valores escritos sobre as figuras (em vermelho, verde ou com marca-texto amarelo) são transcritos dentro da linha `[Figura: …]` que os contém. Em tabelas, uma célula com marca-texto amarelo aparece marcada `(amarelo)`. Células vazias estão em branco no slide. `[Figura: …]` descreve imagens e circuitos; `[Nota: …]` aponta algo do slide sem corrigi-lo. Negação: o slide a escreve com sobrebarra; aqui vira `¬X` para uma variável e `¬(…)` para uma barra sobre um grupo (ex.: `¬(A+B)` é a barra sobre A+B; `¬A+¬B` tem uma barra sobre cada letra). O produto aparece no slide como `.`, `·` ou `•`; aqui `.` e `·` são mantidos como escritos e `•` vira `·`.

## Slide 1

[Figura: fundo azul-escuro com linhas de circuito e contornos de portas lógicas (E e OU)]

PORTAS LÓGICAS EM SISTEMAS DIGITAIS (ÁLGEBRA DE BOOLE)

uniesp Centro Universitário
Lógica Matemática
Profa. Priscilla Almeida

## Slide 2

Portas lógicas em sistemas digitais

[Figura: tabela azul "BLOCOS LÓGICOS BÁSICOS", transcrita abaixo]

| Porta | Símbolo usual | Tabela Verdade | Função Lógica | Expressão |
|---|---|---|---|---|
| E / AND | [porta AND, duas entradas] | A B S: 0 0 0; 0 1 0; 1 0 0; 1 1 1 | **Função E**: assume 1 quando todas as variáveis forem 1 e 0 nos outros casos. | S = A·B |
| OU / OR | [porta OR, duas entradas] | A B S: 0 0 0; 0 1 1; 1 0 1; 1 1 1 | **Função OU**: assume 0 quando todas as variáveis forem 0 e 1 nos outros casos. | S = A+B |
| NÃO / NOT | [inversor] | A S: 0 1; 1 0 | **Função NOT**: inverte a variável aplicada a sua entrada. | S = ¬A |

## Slide 3

[Figura: tabela de quatro linhas, com o cabeçalho PORTA / Símbolo Usual / Tabela da Verdade / Função Lógica / Expressão, transcrita abaixo]

| PORTA | Símbolo Usual | Tabela da Verdade | Função Lógica | Expressão |
|---|---|---|---|---|
| NE / NAND | [porta NAND, entradas A e B, saída S] | A B S: 0 0 1; 0 1 1; 1 0 1; 1 1 0 | Função NE: Inverso da função E. | S=¬(A.B) |
| NOU / NOR | [porta NOR, entradas A e B, saída S] | A B S: 0 0 1; 0 1 0; 1 0 0; 1 1 0 | Função NOU: Inverso da função OU. | S=¬(A+B) |
| OU Exclusivo / XOR | [porta XOR, entradas A e B, saída S] | A B S: 0 0 0; 0 1 1; 1 0 1; 1 1 0 | Função OU Exclusivo: Assume 1 quando as variáveis assumirem valores diferentes entre si. | S=A⊕B; S=¬A.B+A.¬B |
| Coincidência / XNOR | [porta XNOR, entradas A e B, saída S] | A B S: 0 0 1; 0 1 0; 1 0 0; 1 1 1 | Função Coincidência: Assume 1 quando houver coincidência entre os valores das variáveis. | S=¬(A⊙B); S=¬A.¬B+A.B |

Iguais =0
Diferentes = 1

Iguais =1
Diferentes = 0

[Figura: `Iguais =0 / Diferentes = 1` (marca-texto amarelo) ao lado da linha XOR; `Iguais =1 / Diferentes = 0` (amarelo) ao lado da linha XNOR]

[Nota: a sobrebarra da expressão da coincidência cobre `A⊙B`; o símbolo é desenhado como círculo com ponto.]

## Slide 4

[Figura: tabela "BLOCOS LÓGICOS BÁSICOS" com as sete portas, transcrita abaixo]

| PORTA | Símbolo Usual | Tabela da Verdade | Função Lógica | Expressão |
|---|---|---|---|---|
| E / AND | [porta AND, entradas A e B, saída S] | A B S: 0 0 0; 0 1 0; 1 0 0; 1 1 1 | Função E: Assume 1 quando todas as variáveis forem 1 e 0 nos outros casos. | S=A.B |
| OU / OR | [porta OR, entradas A e B, saída S] | A B S: 0 0 0; 0 1 1; 1 0 1; 1 1 1 | Função E: Assume 0 quando todas as variáveis forem 0 e 1 nos outros casos. | S=A+B |
| NÃO / NOT | [inversor, entrada A, saída S] | A S: 0 1; 1 0 | Função NÃO: Inverte a variável aplicada à sua entrada. | S=¬A |
| NE / NAND | [porta NAND, entradas A e B, saída S] | A B S: 0 0 1; 0 1 1; 1 0 1; 1 1 0 | Função NE: Inverso da função E. | S=¬(A.B) |
| NOU / NOR | [porta NOR, entradas A e B, saída S] | A B S: 0 0 1; 0 1 0; 1 0 0; 1 1 0 | Função NOU: Inverso da função OU. | S=¬(A+B) |
| OU Exclusivo / XOR | [porta XOR, entradas A e B, saída S] | A B S: 0 0 0; 0 1 1; 1 0 1; 1 1 0 | Função OU Exclusivo: Assume 1 quando as variáveis assumirem valores diferentes entre si. | S=A⊕B; S=¬A.B+A.¬B |
| Coincidência / XNOR | [porta XNOR, entradas A e B, saída S] | A B S: 0 0 1; 0 1 0; 1 0 0; 1 1 1 | Função Coincidência: Assume 1 quando houver coincidência entre os valores das variáveis. | S=¬(A⊙B); S=¬A.¬B+A.B |

[Nota: a linha OU traz "Função E:" no lugar de "Função OU:".]

## Slide 5

Portas lógicas:  Teorema de De Morgan

- Uma operação NAND é igual a uma operação OR com todas as entradas invertidas;
- Uma operação NOR é igual a uma operação AND com todas as entradas invertidas.

[Figura: `C = ¬(A·B) = ¬A+¬B`. À esquerda, porta NAND (AND com bolinha na saída) com entradas A e B e saída C; sinal `=`; à direita, porta OR com uma bolinha em cada entrada (A e B) e saída C]

[Figura: `C = ¬(A+B) = ¬A·¬B`. À esquerda, porta NOR (OR com bolinha na saída) com entradas A e B e saída C; sinal `=`; à direita, porta AND com uma bolinha em cada entrada (A e B) e saída C]

## Slide 6

Associação de portas lógicas

Se utilizarmos expressões booleanas, podemos determinar diretamente a expressão lógica de saída de um circuito.

[Figura: `C= ¬(A·B)`. Porta NAND com entradas A e B e saída C; C entra na primeira entrada de uma porta OR e D entra na segunda; saída da OR: E. À direita: `E=C+D` e `E=¬(A·B)+D`]

[Nota: no slide a sobrebarra de `E=(A•B)+D` cobre só `A•B`, dentro do parêntese.]

## Slide 7

Associação de portas lógicas

Todo circuito lógico, por mais complexo que seja, é formado pela combinação de portas lógicas básicas.

Todo o circuito lógico executa uma função booleana e, por mais complexo que seja, é formado pela interligação das portas lógicas básicas. Assim, pode-se obter a expressão booleana que é executada por um circuito lógico qualquer.

[Figura: circuito com entradas A, B, C e D. Porta OR com entradas A e B, saída rotulada `A+B`; porta OR com entradas C e D, saída rotulada `C+D`; as duas saídas entram em uma porta AND. Saída da AND: `(A+B).(C+D)`, ligada a S]

## Slide 8

Associação de portas lógicas

é possível desenhar um circuito lógico que executa uma função booleana qualquer, ou seja, pode-se desenhar um circuito a partir de sua expressão característica

Exemplo
expressão S=(A+B).C.(B+D)

[Figura: imagem de uma mão segurando uma caneta, à esquerda]

[Figura: captura de tela do site "Logic Gate Simulator" (texto em inglês: simulador online de portas AND, OR, NOT, NAND, NOR e XOR), com três chaves de entrada (a de cima OFF, as outras duas ON), uma porta AND com as duas primeiras entradas, uma porta OR com a saída da AND e a terceira entrada, e um bloco OUTPUT; ao lado, a lista de portas (INPUT, OUTPUT, NOT, AND, AND (3 inputs), NAND, OR, NOR, XOR) com OR selecionado]

## Slide 9

Exemplo
expressão S=(A+B).C.(B+D)

Para o primeiro parêntese tem-se uma soma booleana A+B, logo o circuito que o executa será uma porta OU. Para o segundo, tem-se outra soma booleana B+D, logo o circuito será uma porta OU. Posteriormente tem-se a multiplicação booleana de dois parênteses juntamente com a variável C, sendo o circuito que executa esta multiplicação uma porta E. Para finalizar, unem-se as respectivas ligações obtendo o circuito completo.

[Figura: quadro de três colunas, "Primeiro Passo", "Segundo Passo" e "Terceiro Passo". Primeiro Passo: porta OR com entradas A e B, saída `S1` (rótulo `(A+B)`); porta OR com entradas B e D, saída `S2` (rótulo `(B+D)`). Segundo Passo: porta AND de três entradas `S1`, `C` e `S2`, saída `S`. Terceiro Passo: circuito completo; a entrada A vai à primeira entrada da OR de cima; B (com ponto de derivação) vai à segunda entrada da OR de cima e à primeira da OR de baixo; D vai à segunda entrada da OR de baixo; C atravessa o desenho e entra no meio da AND de três entradas; a saída da OR de cima entra na entrada de cima da AND e a da OR de baixo na entrada de baixo; saída da AND: S]

## Slide 10

Exemplos

S = A . B + C

[Figura: imagem de uma mão segurando uma caneta, à esquerda]

https://logic.ly/demo/

https://academo.org/demos/logic-gate-simulator/

[Figura: os dois endereços estão com marca-texto amarelo]

## Slide 11

Exemplos

S = A . B + C

[Figura: circuito com entradas A, B e C (valores com marca-texto amarelo: A=0, B=1, C=1). Porta AND com entradas A e B; sua saída, rotulada `A.B`, com `0 * 1 = 0` em vermelho (o 0 final em amarelo), entra na primeira entrada de uma porta OR; C entra na segunda. Saída da OR: `S=A.B+C`, com `0 + 1 = 1` em vermelho (o 1 final em amarelo)]

[Figura: captura de tela do simulador com o mesmo circuito: chave de A OFF, chaves de B e C ON, porta AND, porta OR e bloco OUTPUT aceso (amarelo)]

https://logic.ly/demo/

https://academo.org/demos/logic-gate-simulator/

[Figura: imagem de uma mão segurando uma caneta; os dois endereços estão com marca-texto amarelo]

## Slide 12

Exemplos

https://academo.org/demos/logic-gate-simulator/

[Figura: endereço com marca-texto amarelo]

[Figura: três circuitos à esquerda, cada um com a captura do simulador à direita.

1. O circuito do slide 11, `S=A.B+C`, com A=0, B=1, C=1 (amarelo), `0 * 1 = 0` e `0 + 1 = 1` em vermelho. Simulador: chave de A OFF, B e C ON, OUTPUT aceso (amarelo).

2. Duas portas OR e uma AND: OR com entradas A e B (A=0, B=1, em amarelo), saída `(A+B)` com `0 + 1 = 1` em vermelho; OR com entradas C e D (C=1, D=1, em amarelo), saída `(C+D)` com `1 + 1 = 1` em vermelho; as saídas das duas OR entram na AND, de saída `S=(A+B).(C+D)` com `1 . 1 = 1` em vermelho (o 1 final em amarelo). Simulador: chave de A OFF, as de B, C e D ON, OUTPUT aceso.

3. Porta OR com A direto na primeira entrada e B passando por um inversor antes da segunda (A= 0, B= 1, em amarelo); `0` em verde sob a saída do inversor; saída da OR: `0 + 0 = 0` em vermelho. Simulador: chave de A OFF, chave de B ON ligada a um bloco NOT, a OR, e o OUTPUT apagado (sem cor).]

## Slide 13

EXERCÍCIO EM SALA 01

S= (A+B) · (C+D)

## Slide 14

EXERCÍCIO EM SALA 01

S= (A+B) · (C+D)

[Figura: circuito com entradas A, B, C e D (pontos pretos). Porta OR com entradas A e B; porta OR com entradas C e D; as saídas das duas OR entram nas duas entradas de uma porta AND. Saída da AND: `S=(A+B).(C+D)`]

## Slide 15

EXERCÍCIO EM SALA 02

S= (A · B) + C

## Slide 16

EXERCÍCIO EM SALA 02

S= (A · B) + C

[Figura: circuito com entradas A, B e C. Porta AND com entradas A e B; sua saída, rotulada `A.B`, entra na primeira entrada de uma porta OR; C entra na segunda. Saída da OR: `S=A.B+C`]

## Slide 17

EXERCÍCIO EM SALA 03

S= (A+¬B)

[Nota: a sobrebarra cobre só o B.]

## Slide 18

EXERCÍCIO EM SALA 03

S= (A+¬B)

[Figura: circuito com entradas A e B. A entra direto na primeira entrada de uma porta OR; B passa por um inversor (triângulo com bolinha) antes da segunda entrada. Saída da OR: `S= (A+¬B)`]

## Slide 19

EXERCÍCIO EM SALA 04

S= ¬(¬(A +B) + ¬(C · D))

[Nota: a sobrebarra de cima cobre toda a expressão; abaixo dela há uma sobrebarra sobre `(A +B)` e outra sobre `(C · D)`.]

## Slide 20

EXERCÍCIO EM SALA 04

S= ¬(¬(A +B) + ¬(C · D))

[Figura: circuito com entradas A, B, C e D. Porta NOR (OR com bolinha na saída) com entradas A e B; porta NAND (AND com bolinha na saída) com entradas C e D; a saída da NOR (entrada de cima) e a da NAND (entrada de baixo) entram em uma porta NOR (OR com bolinha). Saída da NOR final: S]

## Slide 21

EXERCÍCIO EM SALA 05

S=¬(A ⊕ B ) ⊕ (B · C)

[Nota: a sobrebarra cobre só `A ⊕ B `, dentro do primeiro parêntese.]

## Slide 22

EXERCÍCIO EM SALA 05

S=¬(A ⊕ B ) ⊕ (B · C)

[Figura: circuito com entradas A, B e C. Porta XNOR (XOR com bolinha na saída) com entradas A e B (B vem de um ponto de derivação da linha de B); porta AND com entradas B (do mesmo ponto de derivação) e C (de um ponto de derivação da linha de C); a saída da XNOR (entrada de cima) e a da AND (entrada de baixo) entram em uma porta XOR (sem bolinha). Saída da XOR: sem rótulo]

## Slide 23

EXERCÍCIO EM SALA 06

S=¬(B+¬D) · [(B · ¬C) + ¬(A+¬D)]

[Nota: a sobrebarra grande cobre `(B+D̄)`, com uma sobrebarra menor sobre o D; a seguinte cobre só o C; a última cobre `(A+D̄)`, com uma sobrebarra menor sobre o D.]

## Slide 24

EXERCÍCIO EM SALA 06

S=¬(B+¬D) · [(B · ¬C) + ¬(A+¬D)]

[Figura: quatro linhas verticais rotuladas A, B, C e D, de onde saem as entradas. Porta NOR 1 (OR com bolinha na saída) com entradas B (em cima) e D (embaixo, com bolinha de inversão na entrada): `¬(B+¬D)`. Porta AND com entradas B (em cima) e C (embaixo, com bolinha de inversão na entrada): `B·¬C`. Porta NOR 2 (OR com bolinha na saída) com entradas A (em cima) e D (embaixo, com bolinha de inversão na entrada): `¬(A+¬D)`. As saídas da AND e da NOR 2 entram em uma porta OR (sem bolinha). A saída dessa OR (entrada de baixo) e a da NOR 1 (entrada de cima) entram em uma porta AND final, de saída sem rótulo]

## Slide 25

TABELA VERDADE

[Figura: foto de uma mulher gritando, com a legenda azul "OLHA ELAAAAAAAAA" e o logotipo de uma emissora de TV no canto]

## Slide 26

TABELA VERDADE

[Figura: circuito com entradas A, B e C. Porta AND com entradas A e B, saída rotulada `S1` (em vermelho), entra na primeira entrada de uma porta OR; C entra na segunda. Saída da OR: `S` (em vermelho)]

| A | B | C | S1 | S |
|---|---|---|----|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 (amarelo) | 1 (amarelo) | 0 | 1 (amarelo) | 1 |
| 1 (amarelo) | 1 (amarelo) | 1 | 1 (amarelo) | 1 |

## Slide 27

TABELA VERDADE

[Figura: o circuito do slide 26 (S1 em vermelho na saída da AND, S na saída da OR)]

| A | B | C | S1 |
|---|---|---|----|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 |
| 1 (amarelo) | 1 (amarelo) | 0 | 1 (amarelo) |
| 1 (amarelo) | 1 (amarelo) | 1 | 1 (amarelo) |

[Figura: duas capturas do simulador, só com a porta AND: na de cima, uma chave ON e outra OFF, OUTPUT apagado; na de baixo, as duas chaves ON, OUTPUT aceso (amarelo)]

## Slide 28

TABELA VERDADE

[Figura: o circuito do slide 26 (S1 na saída da AND, S na saída da OR, em vermelho)]

| A | B | C | S1 | S |
|---|---|---|----|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 (amarelo) | 0 | 1 (amarelo) |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 (amarelo) | 0 | 1 (amarelo) |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 (amarelo) | 0 | 1 (amarelo) |
| 1 (amarelo) | 1 (amarelo) | 0 | 1 | 1 (amarelo) |
| 1 | 1 | 1 (amarelo) | 1 | 1 (amarelo) |

[Figura: duas capturas do simulador com AND e OR: na de cima, chaves de A e B OFF e a de C ON, OUTPUT aceso (amarelo); na de baixo, chaves de A e B ON e a de C OFF, OUTPUT aceso (amarelo)]

## Slide 29

TABELA VERDADE

[Figura: circuito com entradas A e B. A entra direto na primeira entrada de uma porta OR; B passa por um inversor, cuja saída é rotulada `S1` (em vermelho), e entra na segunda. Saída da OR: `S` (em vermelho)]

| A | B | S1 | S |
|---|---|----|---|
| 0 | 0 | 1 | 1 (amarelo) |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 (amarelo) |
| 1 | 1 | 0 | 1 (amarelo) |

[Figura: duas capturas do simulador com NOT e OR: na de cima, as duas chaves OFF, OUTPUT aceso (amarelo); na de baixo, as duas chaves ON, OUTPUT aceso (amarelo)]

## Slide 30

EXERCÍCIO

1- Esboce (à mão) os circuitos obtidos a partir das seguintes expressões:
S = A·B + ¬C + ¬(C·D)
S = (A+B)·(C+D)

2- Sendo A=1, B=0, C=0, D=1, escreva a expressão referente e represente no https://academo.org/demos/logic-gate-simulator/ o seguinte circuito:

[Figura: circuito com entradas A, B, C e D. Porta NAND (AND com bolinha na saída) com entradas A e B; porta NAND com entradas C e D; a saída da primeira (entrada de cima) e a da segunda (entrada de baixo) entram em uma porta NOR (OR com bolinha). Saída da NOR: ponto preto, sem rótulo]

[Nota: na expressão 1, a sobrebarra cobre só o C do segundo termo e só `(C·D)` do terceiro. O endereço aparece como link, em azul sublinhado.]

## Slide 31

EXERCÍCIO

3. Considere a seguinte expressão lógica representada por uma função booleana:

[Figura: imagem da expressão `F(A,B,C) = (A · ¬B + ¬C) ⊕ (A · B)`, com sobrebarra sobre o B e outra sobre o C]

a) Desenvolva o esboço do circuito lógico que representa a expressão acima, utilizando portas lógicas básicas (AND, OR, NOT, XOR).

b) Crie a tabela verdade correspondente à esta expressão.

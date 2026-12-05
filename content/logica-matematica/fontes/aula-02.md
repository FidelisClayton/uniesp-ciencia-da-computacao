---
materia: logica-matematica
aula: 2
titulo: Tabela verdade
autoria: Prof(a) Priscilla K. P. Almeida
slides: 33
arquivo: LM-02.pdf
---

> Convenção: valores escritos sobre a tabela em vermelho aparecem marcados `(vermelho)`. Uma célula com mais de um valor lista todos, da esquerda para a direita. Células vazias estão em branco no slide. `[Figura: …]` descreve imagens; `[Nota: …]` aponta algo do slide sem corrigi-lo. O "ou exclusivo" é o `v` sublinhado do slide, escrito aqui como `⊻`.

## Slide 1

[Figura: ilustração de um cérebro luminoso no centro de circuitos eletrônicos, com "0-1" no canto inferior direito]

uniesp Centro Universitário
Aula 02 – Logica Matemática
Prof(a) Priscilla K. P. Almeida

## Slide 2

Cursos
Ciências da Computação | Sistemas para Internet

Disciplina
Lógica Matemática

AULA 02
• REVISÃO
• OPERAÇÕES LÓGICAS
• **TABELA VERDADE**
• EXERCÍCIOS

Profa. Priscilla Almeida

[Figura: ícone de calendário com a palavra "AGENDA", ao lado da lista]

## Slide 3

[Figura: meme de um professor de braços abertos diante de um quadro-negro, com a legenda "TÁ NA HORA DA REVISÃO"]

Vimos que...

**Proposições** podem ser conectadas através dos seguintes **conectivos lógicos**:

" ¬ " ou "~" (negação);

" ∧ " (conectivo "e");

" ∨ " (conectivo "ou");

" ⊻ " (conectivo "ou ou");

" → " (conectivo "se então");

" ↔ " (conectivo "se e somente se").

[Figura: "Proposições" e "conectivos lógicos" estão em vermelho]

## Slide 4

[Figura: meme do slide 3 ("TÁ NA HORA DA REVISÃO")]

CONECTIVOS LÓGICOS

| OPERAÇÃO LÓGICA | SÍMBOLOS | LÊ-SE | ESQUEMA | ESTRUTURA LÓGICA | VALOR LÓGICO | EXEMPLOS |
|---|---|---|---|---|---|---|
| Negação | ~ ou ¬ | não | ~p ou ¬p | **não** p | Terá valor falso se a proposição for verdadeira e vice-versa | O carro **não** é amarelo |
| Conjunção | ^ | e | p ^ q | p **e** q | Será verdadeira, somente se todas as proposições forem também verdadeiras | Pedro é enfermeiro **e** Márcia é médica |
| Disjunção inclusiva | v | ou | p v q | p **ou** q | será verdadeira se todas as proposições forem verdadeiras | Pedro é enfermeiro **ou** Márcia é médica |
| Disjunção exclusiva | ⊻ | ou...ou | p ⊻ q | **ou** p **ou** q | Será verdadeira se uma das partes for falsa e a outra verdadeira (independentemente da ordem) | **ou** Pedro é enfermeiro **ou** Márcia é médica |
| Condicional | → | se...então | p → q | **se** p **então** q | Será falsa quando a proposição antecedente for verdadeira e a consequente for falsa | **Se** Pedro é enfermeiro **então** Márcia é médica |
| Bicondicional | ↔ | ...se e somente se... | p ↔ q | p **se e somente se** q | Será verdadeira quando ambas as proporções forem verdadeiras ou ambas falsas | Pedro é enfermeiro **se e somente se** Márcia é médica |

[Nota: na linha "Disjunção inclusiva" a coluna VALOR LÓGICO diz "será verdadeira se todas as proposições forem verdadeiras"; na linha "Bicondicional" diz "proporções" em vez de "proposições". Os "..." das colunas LÊ-SE aparecem com sublinhado ondulado de corretor ortográfico.]

## Slide 5

❑ Operações lógicas

ATIVIDADE

1. Dada as seguintes proposições:

p : está quente
q : está chovendo

Traduzir para a linguagem natural as seguintes proposições:

a) ~p
b) p ^ q
c) p v q
d) q ↔ p
e) P → ~q
f) p v ~q
g) ~p ^ ~q
h) p ↔ ~q
i) p ^ ~q → p

[Figura: cronômetro com "5 min"]

## Slide 6

❑ Operações lógicas

ATIVIDADE

1. Dada as seguintes proposições:

p : está quente
q : está chovendo

Traduzir para a linguagem natural as seguintes proposições:

a) ~p: Não está quente.
b) p ^ q: Está quente e está chovendo.
c) p v q: Está quente ou está chovendo.
d) q ↔ p: Está chovendo se e somente se está quente.
e) p → ~q: Se está quente, então não está chovendo.
f) p v ~q: Está quente ou não está chovendo.
g) ~p ^ ~q: Não está quente e não está chovendo.
h) p ↔ ~q: Está quente se e somente se não está chovendo.
i) p ^ ~q → p: Se está quente e não está chovendo, então está quente.

[Figura: cronômetro com "5 min"]

## Slide 7

❑ Operações lógicas

ATIVIDADE

2. Dada as seguintes proposições:

p : Maria é bonita
q : Carlos é feliz

Traduzir para a linguagem natural as seguintes proposições:

a) q → p
b) ~p
c) ~(~p ^ ~q)

[Figura: cronômetro com "5 min"]

## Slide 8

❑ Operações lógicas

ATIVIDADE

2. Dada as seguintes proposições:

p : Maria é bonita
q : Carlos é feliz

Traduzir para a linguagem natural as seguintes proposições:

a) q → p: Se Carlos é feliz, então Maria é bonita.
b) ~p: Maria não é bonita.
c) ~(~p ^ ~q): Maria é bonita OU Carlos é feliz.

*distribuição de De Morgan

[Figura: cronômetro com "5 min"; "OU" na alternativa c) e "distribuição de De Morgan" estão em vermelho]

## Slide 9

* Distribuição de De Morgan

É um conjunto de duas regras que envolvem a negação de proposições compostas, como conjunções (e) e disjunções (ou). Essas regras permitem transformar a negação de uma proposição composta em uma forma equivalente que envolve as negações das proposições individuais e a operação complementar (ou seja, transformar e em ou e vice-versa).

As duas **regras** de distribuição de De Morgan são:

❑ **Negação da Conjunção:** A negação de uma conjunção é equivalente à disjunção das negações das proposições individuais.
Matematicamente: **~(P ^ Q) é equivalente a (~P v ~Q)**

❑ **Negação da Disjunção:** A negação de uma disjunção é equivalente à conjunção das negações das proposições individuais.
Matematicamente: **~(P v Q) é equivalente a (~P ^ ~Q)**

[Figura: "transformar e em ou e vice-versa" está em vermelho, com "e" e "ou" sublinhados]

## Slide 10

Essas regras são frequentemente utilizadas para **simplificar** expressões lógicas e converter a negação de uma proposição composta em uma forma mais compreensível.

Elas são especialmente utilizáveis ao lidar com álgebra booleana, em circuitos digitais, análise de expressões lógicas e em muitos outros contextos onde a manipulação de proposições lógicas é necessária.

Portanto, a distribuição de De Morgan é uma ferramenta para transformar negações de proposições compostas, tornando mais fácil trabalhar com expressões lógicas complexas.

## Slide 11

Considere as proposições a seguir:

**R: Mateus é bancário.**
**S: Júlio tem 1,50m.**

Com base nas estruturas lógicas básicas e nas equivalências de De Morgan, analise as assertivas a seguir:

I - A conjunção lógica das proposições S e R, respectivamente, corresponde a **Júlio tem 1,50m e Mateus é bancário.**
II- A operação lógica condicional das proposições R e S, respectivamente, corresponde a **se Mateus é bancário, então Júlio tem 1,50m.**
III- A proposição composta **Mateus não é bancário e Júlio tem 1,50m** é equivalente a **¬(R∧S).**

É CORRETO o que se afirma em:
**A)** I, II e III.
**B)** I apenas.
**C)** II e III apenas.
**D)** III apenas.
**E)** I e II apenas.

## Slide 12

Considere as proposições a seguir:

**R: Mateus é bancário.**
**S: Júlio tem 1,50m.**

Com base nas estruturas lógicas básicas e nas equivalências de De Morgan, analise as assertivas a seguir:

I - A conjunção lógica das proposições S e R, respectivamente, corresponde a **Júlio tem 1,50m e Mateus é bancário.**
II- A operação lógica condicional das proposições R e S, respectivamente, corresponde a **se Mateus é bancário, então Júlio tem 1,50m.**
III- A proposição composta **Mateus não é bancário e Júlio tem 1,50m** é equivalente a **¬(R∧S).**

É CORRETO o que se afirma em:
**A)** I, II e III.
**B)** I apenas.
**C)** II e III apenas.
**D)** III apenas.
**E)** I e II apenas.

Gabarito no slide: alternativa E, "I e II apenas.", destacada em amarelo.

## Slide 13

❑ Tabela verdade

[Figura: tabela verdade com colunas P, Q, P ∧ Q, P ∨ Q, P ⊻ Q, P → Q, P ↔ Q, com cada coluna ligada por uma seta a um rótulo em vermelho; transcrita abaixo]

| P | Q | P ∧ Q | P ∨ Q | P ⊻ Q | P → Q | P ↔ Q |
|---|---|---|---|---|---|---|
| V | V | V | V | F | V | V |
| V | F | F | V | V | F | F |
| F | V | F | V | V | V | F |
| F | F | F | F | F | V | V |

Rótulos das setas (em vermelho), cada um com a leitura abaixo:
- Conjunção: "p e q" (coluna P ∧ Q)
- Disjunção inclusiva: "p ou q" (coluna P ∨ Q)
- Disjunção exclusiva: "ou p ou q" (coluna P ⊻ Q)
- Condicional: "se p então q" (coluna P → Q)
- Bicondicional: "p se e somente se q" (coluna P ↔ Q)

[Figura: na tabela, os V estão em azul e os F em laranja-avermelhado]

## Slide 14

❑ Tabela verdade

[Figura: lâmpada acesa sobre uma linha horizontal]

é uma representação organizada das possíveis combinações de valores de verdade (verdadeiro ou falso) para diferentes proposições lógicas. Ela é usada para mostrar **todas as respostas possíveis para diferentes cenários de avaliação lógica.**

Quadro: Dá o valor lógico da conexão das proposições através da tabuada lógica

[Figura: imagem laranja "Tabuada lógica" (cortada na borda inferior do slide):
E → Tudo V = V
OU → Tudo F = F
OU...OU → Igual = F; Diferente = V
SE...ENTÃO → VF = F
SE somente SE → Igual = V; Diferente = F]

## Slide 15

❑ Tabela verdade

3 PASSOS

1° Passo : Encontrar o número de linhas da tabela, que é expresso por 2^n, onde n é a quantidade de proposições simples.

Exemplo: n = 2 proposições
2² = 4 linhas
n = 3 proposições
2³ = 8 linhas

2° Passo : Distribuir (V) e (F) na tabela com o macete "A IDEIA DO DOBRO"

3° Passo : APLICAR a tabuada lógica dos operadores.

[Figura: "3 PASSOS" em destaque vermelho; os títulos dos passos estão sublinhados; o n de 2^n é expoente]

## Slide 16

❑ Tabela verdade

1° Passo : Encontrar o número de linhas da tabela, que é expresso por 2 , onde n é a quantidade de proposições simples.
Exemplo: n = 2 proposições
2² = 4 linhas
n = 3 proposições
2³ = 8 linhas

2° Passo: Distribuir (v) e (f) na tabela com o macete "A IDEIA DO DOBRO"

3° Passo: APLICAR a tabuada lógica dos operadores.

| p | q |
|---|---|
| V | V |
| V | F |
| F | V |
| F | F |

[Nota: no slide o expoente n de "2 , onde n" não aparece (o texto do slide o tem separado, no lugar do expoente).]

[Figura: "2² = 4 linhas" destacado em amarelo; setas amarelas apontam para as quatro linhas da tabela; acima das colunas, "2" sobre p e "1" sobre q, com uma seta curva "x2" de q para p]

## Slide 17

❑ Tabela verdade

1° Passo: Encontrar o número de linhas
n = 3 proposições
2³ = 8 linhas

2° Passo: Distribuir (V) e (F) na tabela com o macete "A IDEIA DO DOBRO"

3° Passo: APLICAR a tabuada lógica dos operadores.

| p | q | r |
|---|---|---|
| V | V | V |
| V | V | F |
| V | F | V |
| V | F | F |
| F | V | V |
| F | V | F |
| F | F | V |
| F | F | F |

[Figura: "n = 3 proposições" e "2³ = 8 linhas" destacados em amarelo; setas amarelas apontam para as oito linhas; acima das colunas, "4" sobre p, "2" sobre q e "1" sobre r, com duas setas curvas "x2" (de r para q e de q para p)]

## Slide 18

❑ Tabela verdade

Utilizamos a tabuada lógica dos conectivos para encontrarmos o resultado que é a TABELA VERDADE da dada proposição composta.

| TABUADA LÓGICA | |
|---|---|
| e<br>^ | Tudo V dá V |
| ou<br>v | Tudo F dá F |
| ou...ou<br>⊻ | Iguais dá F<br>Diferentes dá V |
| se...,então<br>→ | V com F dá F |
| se e somente se<br>↔ | Iguais dá V<br>Diferentes dá F |

[Figura: o cabeçalho "TABUADA LÓGICA" está em faixa vermelha e os símbolos (^, v, ⊻, →, ↔) estão em vermelho]

## Slide 19

❑ Tabela verdade

Difícil?

[Figura: meme de uma mulher confusa, com fórmulas de geometria, trigonometria e cálculo ao redor]

## Slide 20

ATIVIDADE

1. Monte a tabela verdade de (~p) v (q→r).

[Figura: cronômetro com "5 min" ao lado de "ATIVIDADE"; meme de um homem espiando por uma porta com corrente, com a legenda "COMO É QUE É?"]

## Slide 21

ATIVIDADE

1. Monte a tabela verdade de (~p) v (q→r).

1° Passo: Encontrar o número de linhas da tabela
2° Passo: Distribuir (v) e (f) na tabela com "a ideia do dobro"
3° Passo: Saber a tabuada lógica dos operadores

[Figura: cronômetro com "5 min"; meme de dois bonecos de brinquedo com a legenda "É ISSO MESMO"]

## Slide 22

ATIVIDADE

1. Monte a tabela verdade de (~p) v (q→r).

[Figura: cronômetro com "5 min"; quadro "TABUADA LÓGICA", igual ao do slide 18, no canto superior direito]

| p | q | r | (~p) | (q→r) | (~p) v (q→r) |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

## Slide 23

ATIVIDADE

1. Monte a tabela verdade de (~p) v (q→r).

[Figura: cronômetro com "5 min"; quadro "TABUADA LÓGICA", igual ao do slide 18]

| p | q | r | (~p) | (q→r) | (~p) v (q→r) |
|---|---|---|---|---|---|
| | | V | | | |
| | | F | | | |
| | | V | | | |
| | | F | | | |
| | | V | | | |
| | | F | | | |
| | | V | | | |
| | | F | | | |

## Slide 24

ATIVIDADE

1. Monte a tabela verdade de (~p) v (q→r).

[Figura: cronômetro com "5 min"; quadro "TABUADA LÓGICA", igual ao do slide 18]

| p | q | r | (~p) | (q→r) | (~p) v (q→r) |
|---|---|---|---|---|---|
| | V | V | | | |
| | V | F | | | |
| | F | V | | | |
| | F | F | | | |
| | V | V | | | |
| | V | F | | | |
| | F | V | | | |
| | F | F | | | |

## Slide 25

ATIVIDADE

1. Monte a tabela verdade de (~p) v (q→r).

[Figura: cronômetro com "5 min"; quadro "TABUADA LÓGICA", igual ao do slide 18]

| p | q | r | (~p) | (q→r) | (~p) v (q→r) |
|---|---|---|---|---|---|
| V | V | V | | | |
| V | V | F | | | |
| V | F | V | | | |
| V | F | F | | | |
| F | V | V | | | |
| F | V | F | | | |
| F | F | V | | | |
| F | F | F | | | |

## Slide 26

ATIVIDADE

1. Monte a tabela verdade de (~p) v (q→r).

[Figura: cronômetro com "5 min"; quadro "TABUADA LÓGICA", igual ao do slide 18]

| p | q | r | (~p) | (q→r) | (~p) v (q→r) |
|---|---|---|---|---|---|
| V | V | V | F | | |
| V | V | F | F | | |
| V | F | V | F | | |
| V | F | F | F | | |
| F | V | V | V | | |
| F | V | F | V | | |
| F | F | V | V | | |
| F | F | F | V | | |

## Slide 27

ATIVIDADE

1. Monte a tabela verdade de (~p) v (q→r).

[Figura: cronômetro com "5 min"; quadro "TABUADA LÓGICA", igual ao do slide 18]

| p | q | r | (~p) | (q→r) | (~p) v (q→r) |
|---|---|---|---|---|---|
| V | V | V | F | V | |
| V | V | F | F | F | |
| V | F | V | F | V | |
| V | F | F | F | V | |
| F | V | V | V | V | |
| F | V | F | V | F | |
| F | F | V | V | V | |
| F | F | F | V | V | |

## Slide 28

ATIVIDADE

1. Monte a tabela verdade de (~p) v (q→r).

[Figura: cronômetro com "5 min"; quadro "TABUADA LÓGICA", igual ao do slide 18]

| p | q | r | (~p) | (q→r) | (~p) v (q→r) |
|---|---|---|---|---|---|
| V | V | V | F | V | V |
| V | V | F | F | F | F |
| V | F | V | F | V | V |
| V | F | F | F | V | V |
| F | V | V | V | V | V |
| F | V | F | V | F | V |
| F | F | V | V | V | V |
| F | F | F | V | V | V |

## Slide 29

ATIVIDADE

P1: "Se há carência de recursos tecnológicos no setor Alfa, então ,o trabalho dos servidores públicos que atuam nesse setor pode ficar prejudicado."

Se a proposição "O trabalho dos servidores públicos que atuam nesse setor pode ficar prejudicado." for falsa e a proposição "Há carência de recursos tecnológicos no setor Alfa." for verdadeira, então a proposição P1 será falsa.

[Figura: cronômetro com "5 min"; um grande "?" abaixo do texto]

## Slide 30

ATIVIDADE

P1: "Se há carência de recursos tecnológicos no setor Alfa, então ,o trabalho dos servidores públicos que atuam nesse setor pode ficar prejudicado."

Se a proposição "O trabalho dos servidores públicos que atuam nesse setor pode ficar prejudicado." for falsa e a proposição "Há carência de recursos tecnológicos no setor Alfa." for verdadeira, então a proposição P1 será falsa.

[Figura: cronômetro com "5 min"; quadro "TABUADA LÓGICA", igual ao do slide 18; em P1, "há carência de recursos tecnológicos no setor Alfa" está destacado em ciano, com "(V)" acima; "o trabalho dos servidores públicos que atuam nesse setor pode ficar prejudicado" está destacado em amarelo, com "(F)" abaixo]

## Slide 31

❑ Tabela verdade

[Figura: tabela vazia de 7 colunas (cabeçalho cinza) e 4 linhas]

| | | | | | | |
|---|---|---|---|---|---|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |
| | | | | | | |

[Figura: abaixo, a tabela verdade do slide 13 (sem os rótulos das setas), com as colunas P, Q, P ∧ Q, P ∨ Q, P ⊻ Q, P → Q, P ↔ Q e os mesmos valores]

## Slide 32

❑ Tabela verdade

As tabelas verdade são amplamente usadas em lógica matemática e ciência da computação para analisar e avaliar a validade de argumentos lógicos, construir circuitos digitais e entender o comportamento de proposições lógicas em diferentes situações.

[Figura: duas capturas de código Python: à esquerda, um `app.py` com `names = ["John", "Mary"]`, `found = False`, um `for name in names:` com `if name.startswith("J"):`, `print("Found")`, `found = True`, `break`, depois `if not found:` e `print("Not found")`; à direita, a função `get_capital(country)` com `if country == 'India': return 'New Delhi'`, `elif country == 'France': return 'Paris'`, `elif country == 'UK': return 'London'`, `else: return None`]

## Slide 33

[Figura: logotipo "Google Classroom"]

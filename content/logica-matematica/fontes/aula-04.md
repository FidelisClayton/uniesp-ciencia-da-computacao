---
materia: logica-matematica
aula: 4
titulo: Tautologia, contradição e contingência
autoria: Prof(a) Priscilla K. P. Almeida
slides: 43
arquivo: LM-04.pdf
---

> Convenção: valores escritos sobre a tabela em vermelho aparecem marcados `(vermelho)`. Uma célula com mais de um valor lista todos, da esquerda para a direita. Células vazias estão em branco no slide. `[Figura: …]` descreve imagens; `[Nota: …]` aponta algo do slide sem corrigi-lo.

## Slide 1

[Figura: ilustração de um cérebro luminoso no centro de circuitos eletrônicos, com "0-1" no canto inferior direito]

uniesp Centro Universitário
Aula 04 – Logica Matemática
Prof(a) Priscilla K. P. Almeida

## Slide 2

Cursos
Ciências da Computação | Sistemas para Internet

Disciplina
Lógica Matemática

AULA 04 · AGENDA
1. TAUTOLOGIA
2. CONTRADIÇÃO
3. CONTINGENCIA
4. EXERCÍCIOS

Profa. Priscilla Almeida

[Figura: ícone de calendário ao lado da agenda]

## Slide 3

TAUTOLOGIA

É toda proposição composta cujo resultado é **todo verdadeiro**.

Exemplo:
Renato é vascaíno ou Renato não é vascaíno.

[Figura: balão azul com a palavra "BIZU"]

AFIRMAÇÃO ou NEGAÇÃO DA AFIRMAÇÃO (VICE-VERSA) ⇒ TAUTOLOGIA

[Figura: o "ou" da faixa inferior está circulado em vermelho]

## Slide 4

TAUTOLOGIA

Uma proposição que é sempre verdadeira, independentemente das circunstâncias. Em lógica, isso é representado por **uma afirmação que é verdadeira em todas as linhas de uma tabela verdade.**

| p ^ q | p v q | (p^q) → (pvq) |
|---|---|---|
| V | V | V |
| F | F | V |
| V | V | V |
| F | F | V |

[Nota: a tabela não tem colunas de p e q; nas quatro linhas, as duas primeiras colunas têm sempre o mesmo valor (V V, F F, V V, F F).]

TUDO VERDADE

## Slide 5

CONTRADIÇÃO

É toda proposição composta cujo resultado é **todo falso**.

Exemplo:
Marcos Antônio é flamenguista e Marcos Antônio não é flamenguista.

[Figura: balão azul com a palavra "BIZU"]

AFIRMAÇÃO e NEGAÇÃO DA AFIRMAÇÃO (VICE-VERSA) ⇒ CONTRADIÇÃO

[Figura: o "e" da faixa inferior está circulado em vermelho]

## Slide 6

CONTRADIÇÃO

Uma proposição que é sempre falsa, independentemente das circunstâncias. Em uma tabela verdade, isso é representado por **uma afirmação que é falsa em todas as linhas.**

| p | ~p | p ↔ ~p |
|---|---|---|
| V | F | F |
| F | V | F |

TUDO FALSO

## Slide 7

CONTINGÊNCIA

São proposições cujo os resultados **não são todos verdadeiros nem todos falsos.**

Exemplo:
Renato é vascaíno ou Marcos Antônio é flamenguista.

## Slide 8

CONTINGÊNCIA

Uma proposição que pode ser verdadeira ou falsa, dependendo das circunstâncias. Em uma tabela verdade, isso é representado por **uma afirmação que é verdadeira em algumas linhas e falsa em outras.**

| p | q | p ^ q | p ↔ (p ^ q) |
|---|---|---|---|
| V | V | V | V |
| V | F | F | F |
| F | V | F | V |
| F | F | F | V |

"VARIA"

## Slide 9

VAMOS PRATICAR

1. Considere a seguinte proposição:

**"Ao participar de um concurso público, João será aprovado ou não será aprovado."**

Do ponto de vista lógico, a proposição acima é um exemplo de:

(A) tautologia
(B) silogismo
(C) contradição
(D) equivalência

## Slide 10

VAMOS PRATICAR

1. Considere a seguinte proposição:

**"Ao participar de um concurso público, João será aprovado ou não será aprovado."**

Do ponto de vista lógico, a proposição acima é um exemplo de:

(A) tautologia
(B) silogismo
(C) contradição
(D) equivalência

[Figura: "João será aprovado ou" está sublinhado e rotulado em vermelho "AFIRMAÇÃO"; "não será aprovado" está sublinhado e rotulado em vermelho "NEGAÇÃO DA AFIRMAÇÃO"; uma seta vermelha liga o rótulo à alternativa (A), que está circulada]

Gabarito no slide: (A) tautologia (alternativa circulada).

E SE FOSSE "e"?

## Slide 11

VAMOS PRATICAR

2. A proposição (A ^ B) → (A v B) é uma tautologia.

[Figura: meme de um personagem de desenho animado de olhos semicerrados, com a legenda "sera?...."]

## Slide 12

VAMOS PRATICAR

2. A proposição (A ^ B) → (A v B) é uma tautologia.

[Figura: quadro "TABUADA LÓGICA" no canto superior direito, transcrito abaixo]

| TABUADA LÓGICA | |
|---|---|
| e ^ | Tudo V dá V |
| ou v | Tudo F dá F |
| ou...ou v̲ | Iguais dá F; Diferentes dá V |
| se...,então → | V com F dá F |
| se e somente se ↔ | Iguais dá V; Diferentes dá F |

| A | B | A ^ B | A v B | (A ^ B) → (A v B) |
|---|---|---|---|---|
| V | V | | | |
| V | F | | | |
| F | V | | | |
| F | F | | | |

## Slide 13

VAMOS PRATICAR

2. A proposição (A ^ B) → (A v B) é uma tautologia.

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12]

| A | B | A ^ B | A v B | (A ^ B) → (A v B) |
|---|---|---|---|---|
| V | V | V | | |
| V | F | F | | |
| F | V | F | | |
| F | F | F | | |

## Slide 14

VAMOS PRATICAR

2. A proposição (A ^ B) → (A v B) é uma tautologia.

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12]

| A | B | A ^ B | A v B | (A ^ B) → (A v B) |
|---|---|---|---|---|
| V | V | V | V | |
| V | F | F | V | |
| F | V | F | V | |
| F | F | F | F | |

## Slide 15

VAMOS PRATICAR

2. A proposição (A ^ B) → (A v B) é uma tautologia.

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12]

| A | B | A ^ B | A v B | (A ^ B) → (A v B) |
|---|---|---|---|---|
| V | V | V | V | V |
| V | F | F | V | V |
| F | V | F | V | V |
| F | F | F | F | V |

## Slide 16

VAMOS PRATICAR

2. A proposição (A ^ B) → (A v B) é uma tautologia.

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12]

| A | B | A ^ B | A v B | (A ^ B) → (A v B) |
|---|---|---|---|---|
| V | V | V | V | V |
| V | F | F | V | V |
| F | V | F | V | V |
| F | F | F | F | V |

[Figura: meme de um homem de polegares para cima diante de casas, com a legenda "TA SERTO"]

## Slide 17

VAMOS PRATICAR

3. Se A e B são proposições simples, então, completando a coluna em branco na tabela abaixo, se necessário, conclui-se que a última coluna da direita corresponde à tabela-verdade da proposição composta A → (B→A)

| A | B | B → A | A → (B→A) |
|---|---|---|---|
| V | V | | V |
| V | F | | V |
| F | F | | V |
| F | V | | F |

## Slide 18

VAMOS PRATICAR

3. Se A e B são proposições simples, então, completando a coluna em branco na tabela abaixo, se necessário, conclui-se que a última coluna da direita corresponde à tabela-verdade da proposição composta A → (B→A)

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| A | B | B → A | A → (B→A) |
|---|---|---|---|
| V | V | V (vermelho) | V |
| V | F | V (vermelho) | V |
| F | F | V (vermelho) | V |
| F | V | F (vermelho) | F |

[Figura: a coluna B → A está circulada em vermelho]

## Slide 19

VAMOS PRATICAR

3. Se A e B são proposições simples, então, completando a coluna em branco na tabela abaixo, se necessário, conclui-se que a última coluna da direita corresponde à tabela-verdade da proposição composta A → (B→A)

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| A | B | B → A | A → (B→A) |
|---|---|---|---|
| V | V | V (vermelho) | V |
| V | F | V (vermelho) | V |
| F | F | V (vermelho) | V |
| F | V | F (vermelho) | F |

[Figura: as colunas A e B → A estão circuladas em vermelho]

## Slide 20

VAMOS PRATICAR

3. Se A e B são proposições simples, então, completando a coluna em branco na tabela abaixo, se necessário, conclui-se que a última coluna da direita corresponde à tabela-verdade da proposição composta A → (B→A)

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| A | B | B → A | A → (B→A) |
|---|---|---|---|
| V | V | V (vermelho) | V, V (vermelho) |
| V | F | V (vermelho) | V, V (vermelho) |
| F | F | V (vermelho) | V, V (vermelho) |
| F | V | F (vermelho) | F, V (vermelho) |

[Figura: as colunas A e B → A estão circuladas em vermelho, e os valores vermelhos de A → (B→A) estão circulados]

## Slide 21

VAMOS PRATICAR

3. Se A e B são proposições simples, então, completando a coluna em branco na tabela abaixo, se necessário, conclui-se que a última coluna da direita corresponde à tabela-verdade da proposição composta A → (B→A)

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| A | B | B → A | A → (B→A) |
|---|---|---|---|
| V | V | V (vermelho) | V, V (vermelho) |
| V | F | V (vermelho) | V, V (vermelho) |
| F | F | V (vermelho) | V, V (vermelho) |
| F | V | F (vermelho) | F, V (vermelho) |

[Figura: as colunas A e B → A estão circuladas em vermelho, e os valores vermelhos de A → (B→A) estão circulados]

[Figura: meme de um personagem de capuz vermelho com a legenda "ALGO ERRADO / NÃO ESTÁ CERTO"]

## Slide 22

VAMOS PRATICAR

4. Na tabela abaixo, a última coluna da direita corresponde à tabela-verdade da proposição (¬A)v B → ¬(AvB).

| A | B | ¬A | (¬A) v B | ¬(AvB) | (¬A)v B → ¬(AvB) |
|---|---|---|---|---|---|
| V | V | | | | V |
| V | F | | | | F |
| F | V | | | | V |
| F | F | | | | V |

## Slide 23

VAMOS PRATICAR

4. Na tabela abaixo, a última coluna da direita corresponde à tabela-verdade da proposição (¬A)v B → ¬(AvB).

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| A | B | ¬A | (¬A) v B | ¬(AvB) | (¬A)v B → ¬(AvB) |
|---|---|---|---|---|---|
| V | V | F (vermelho) | | | V |
| V | F | F (vermelho) | | | F |
| F | V | V (vermelho) | | | V |
| F | F | V (vermelho) | | | V |

## Slide 24

VAMOS PRATICAR

4. Na tabela abaixo, a última coluna da direita corresponde à tabela-verdade da proposição (¬A)v B → ¬(AvB).

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| A | B | ¬A | (¬A) v B | ¬(AvB) | (¬A)v B → ¬(AvB) |
|---|---|---|---|---|---|
| V | V | F (vermelho) | V (vermelho) | | V |
| V | F | F (vermelho) | F (vermelho) | | F |
| F | V | V (vermelho) | V (vermelho) | | V |
| F | F | V (vermelho) | V (vermelho) | | V |

## Slide 25

VAMOS PRATICAR

4. Na tabela abaixo, a última coluna da direita corresponde à tabela-verdade da proposição (¬A)v B → ¬(AvB).

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| A | B | ¬A | (¬A) v B | ¬(AvB) | (¬A)v B → ¬(AvB) |
|---|---|---|---|---|---|
| V | V | F (vermelho) | V (vermelho) | V, F (vermelho) | V |
| V | F | F (vermelho) | F (vermelho) | V, F (vermelho) | F |
| F | V | V (vermelho) | V (vermelho) | V, F (vermelho) | V |
| F | F | V (vermelho) | V (vermelho) | F, V (vermelho) | V |

[Figura: os valores vermelhos de ¬(AvB) estão circulados]

## Slide 26

VAMOS PRATICAR

4. Na tabela abaixo, a última coluna da direita corresponde à tabela-verdade da proposição (¬A)v B → ¬(AvB).

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| A | B | ¬A | (¬A) v B | ¬(AvB) | (¬A)v B → ¬(AvB) |
|---|---|---|---|---|---|
| V | V | F (vermelho) | V (vermelho) | V, F (vermelho) | V, F (vermelho) |
| V | F | F (vermelho) | F (vermelho) | V, F (vermelho) | F, V (vermelho) |
| F | V | V (vermelho) | V (vermelho) | V, F (vermelho) | V, F (vermelho) |
| F | F | V (vermelho) | V (vermelho) | F, V (vermelho) | V, V (vermelho) |

[Figura: as colunas (¬A) v B e ¬(AvB) (valores vermelhos) estão circuladas; uma seta vermelha liga a última célula da última coluna à faixa inferior]

Gabarito no slide: ERRADO

## Slide 27

VAMOS PRATICAR

5. Na tabela abaixo, a última coluna da direita corresponde à tabela-verdade da proposição ¬(A∧B)→A∧(¬B)

| A | B | ¬B | ¬(A ^ B ) | A ^ (¬B) | ¬(A^B) → A ^ (¬ B) |
|---|---|---|---|---|---|
| V | V | | | | F |
| V | F | | | | V |
| F | V | | | | V |
| F | F | | | | V |

## Slide 28

VAMOS PRATICAR

5. Na tabela abaixo, a última coluna da direita corresponde à tabela-verdade da proposição ¬(A∧B)→A∧(¬B)

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| A | B | ¬B | ¬(A ^ B ) | A ^ (¬B) | ¬(A^B) → A ^ (¬ B) |
|---|---|---|---|---|---|
| V | V | F (vermelho) | V, F (vermelho) | F (vermelho) | F, V (vermelho) |
| V | F | V (vermelho) | F, V (vermelho) | V (vermelho) | V, V (vermelho) |
| F | V | F (vermelho) | F, V (vermelho) | F (vermelho) | V, F (vermelho) |
| F | F | V (vermelho) | F, V (vermelho) | F (vermelho) | V, F (vermelho) |

[Figura: os valores vermelhos de ¬(A ^ B ) e a coluna A ^ (¬B) estão circulados]

Gabarito no slide: ERRADO

## Slide 29

VAMOS PRATICAR

6. A última coluna da tabela-verdade abaixo corresponde à proposição (¬P) ∨ (Q → R).

| P | Q | R | ¬P | Q → R | (¬P) v (Q → R) |
|---|---|---|---|---|---|
| V | V | V | | | V |
| V | V | F | | | F |
| V | F | V | | | V |
| V | F | F | | | V |
| F | V | V | | | V |
| F | V | F | | | V |
| F | F | V | | | V |
| F | F | F | | | V |

## Slide 30

VAMOS PRATICAR

6. A última coluna da tabela-verdade abaixo corresponde à proposição (¬P) ∨ (Q → R).

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| P | Q | R | ¬P | Q → R | (¬P) v (Q → R) |
|---|---|---|---|---|---|
| V | V | V | F (vermelho) | | V |
| V | V | F | F (vermelho) | | F |
| V | F | V | F (vermelho) | | V |
| V | F | F | F (vermelho) | | V |
| F | V | V | V (vermelho) | | V |
| F | V | F | V (vermelho) | | V |
| F | F | V | V (vermelho) | | V |
| F | F | F | V (vermelho) | | V |

## Slide 31

VAMOS PRATICAR

6. A última coluna da tabela-verdade abaixo corresponde à proposição (¬P) ∨ (Q → R).

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| P | Q | R | ¬P | Q → R | (¬P) v (Q → R) |
|---|---|---|---|---|---|
| V | V | V | F (vermelho) | V (vermelho) | V |
| V | V | F | F (vermelho) | F (vermelho) | F |
| V | F | V | F (vermelho) | V (vermelho) | V |
| V | F | F | F (vermelho) | V (vermelho) | V |
| F | V | V | V (vermelho) | V (vermelho) | V |
| F | V | F | V (vermelho) | F (vermelho) | V |
| F | F | V | V (vermelho) | V (vermelho) | V |
| F | F | F | V (vermelho) | V (vermelho) | V |

## Slide 32

VAMOS PRATICAR

6. A última coluna da tabela-verdade abaixo corresponde à proposição (¬P) ∨ (Q → R).

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (menor, no canto superior direito)]

| P | Q | R | ¬P | Q → R | (¬P) v (Q → R) |
|---|---|---|---|---|---|
| V | V | V | F (vermelho) | V (vermelho) | V |
| V | V | F | F (vermelho) | F (vermelho) | F |
| V | F | V | F (vermelho) | V (vermelho) | V |
| V | F | F | F (vermelho) | V (vermelho) | V |
| F | V | V | V (vermelho) | V (vermelho) | V |
| F | V | F | V (vermelho) | F (vermelho) | V |
| F | F | V | V (vermelho) | V (vermelho) | V |
| F | F | F | V (vermelho) | V (vermelho) | V |

Gabarito no slide: CERTO

## Slide 33

VAMOS PRATICAR

Considerando as alternativas abaixo, assinale a que representa uma tautologia.

(A) p ∨ q
(B) p ∧ q
(C) p ∧ p
(D) p ∨ ~p
(E) p → q

[Figura: questão em imagem de site de questões, alternativas em círculos laranja, ícone de tesoura à esquerda da alternativa A]

## Slide 34

VAMOS PRATICAR

Considerando as alternativas abaixo, assinale a que representa uma tautologia.

(A) p ∨ q
(B) p ∧ q
(C) p ∧ p
(D) p ∨ ~p
(E) p → q

[Figura: questão em imagem de site de questões, alternativas em círculos laranja, ícone de tesoura à esquerda da alternativa A]

Gabarito no slide: D

## Slide 35

VAMOS PRATICAR

Um exemplo de **tautologia** é apresentado na alternativa:

(A) A prova está fácil.
(B) João estudou para a prova do concurso público.
(C) Porto Alegre é a capital do Rio Grande do Sul.
(D) Maria é uma moça estudiosa.
(E) O Brasil é um país grande.

[Figura: questão em imagem de site de questões, com botão "Responder" desabilitado]

## Slide 36

VAMOS PRATICAR

Um exemplo de **tautologia** é apresentado na alternativa:

(A) A prova está fácil.
(B) João estudou para a prova do concurso público.
(C) Porto Alegre é a capital do Rio Grande do Sul.
(D) Maria é uma moça estudiosa.
(E) O Brasil é um país grande.

[Figura: questão em imagem de site de questões, com botão "Responder" desabilitado]

Gabarito no slide: C

## Slide 37

VAMOS PRATICAR

É uma **tautologia**, ou seja, uma proposição sempre verdadeira, a proposição mostrada na alternativa:

(A) A prova está difícil.
(B) João é alto.
(C) Tapejara é uma cidade bonita.
(D) O Brasil é um país localizado na América do Sul.
(E) Maria é alta.

[Figura: questão em imagem de site de questões, com botão "Responder" desabilitado]

## Slide 38

VAMOS PRATICAR

É uma **tautologia**, ou seja, uma proposição sempre verdadeira, a proposição mostrada na alternativa:

(A) A prova está difícil.
(B) João é alto.
(C) Tapejara é uma cidade bonita.
(D) O Brasil é um país localizado na América do Sul.
(E) Maria é alta.

[Figura: questão em imagem de site de questões, com botão "Responder" desabilitado]

Gabarito no slide: D

## Slide 39

VAMOS PRATICAR

| p | q | p v q | p v q -> p |
|---|---|---|---|
| V | V | | |
| V | F | | |
| F | V | | |
| F | F | | |

TAUTOLOGIA, CONTRADIÇÃO OU CONTINGÊNCIA?

## Slide 40

VAMOS PRATICAR

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (canto superior direito)]

| p | q | p v q | p v q -> p |
|---|---|---|---|
| V | V | V | V |
| V | F | V | V |
| F | V | V | F |
| F | F | F | V |

TAUTOLOGIA, CONTRADIÇÃO OU CONTINGÊNCIA?

Gabarito no slide: CONTINGENCIA

## Slide 41

VAMOS PRATICAR

| p | q | p v q | p ^ ~(p v q) |
|---|---|---|---|
| V | V | | |
| V | F | | |
| F | V | | |
| F | F | | |

TAUTOLOGIA, CONTRADIÇÃO OU CONTINGÊNCIA?

## Slide 42

VAMOS PRATICAR

[Figura: quadro "TABUADA LÓGICA", igual ao do slide 12 (canto superior direito)]

| p | q | p v q | p ^ ~(p v q) |
|---|---|---|---|
| V | V | V | V, F (vermelho), F |
| V | F | V | V, F (vermelho), F |
| F | V | V | F, F (vermelho), F |
| F | F | F | F, F (vermelho), V |

[Nota: a última célula da última coluna mostra V, embora a faixa inferior indique CONTRADIÇÃO (todos os valores F).]

TAUTOLOGIA, CONTRADIÇÃO OU CONTINGÊNCIA?

Gabarito no slide: CONTRADIÇÃO

## Slide 43

REFERENCIAS

QUESTÕES – QCONCURSOS
RACIOCÍNIO LÓGICO - PROF RENATO OLIVEIRA
(@MATEMATICAPRAPASSAR)

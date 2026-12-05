---
materia: logica-matematica
aula: 5
titulo: Implicações e Equivalências Lógicas
autoria: Prof(a) Priscilla K. P. Almeida
slides: 31
arquivo: LM-05.pdf
---

> Convenção: valores escritos sobre as questões em vermelho aparecem marcados `(vermelho)`; trechos destacados com marca-texto aparecem como `destacado em amarelo`. `[Figura: …]` descreve imagens; `[Nota: …]` aponta algo do slide sem corrigi-lo. Os slides 28 a 31 (Atividades desafio) não trazem gabarito.

## Slide 1

[Figura: ilustração de um cérebro luminoso no centro de circuitos eletrônicos, com "0-1" no canto inferior direito]

uniesp Centro Universitário
Aula 05 – Logica Matemática
Prof(a) Priscilla K. P. Almeida

## Slide 2

❑ Implicações e Equivalências Lógicas

No estudo da Lógica Matemática, a implicação e a equivalência lógica são conceitos fundamentais para a análise de proposições e raciocínio dedutivo.

[Figura: "análise de proposições" e "raciocínio dedutivo" estão sublinhados; uma seta vermelha vazada aponta do texto para o quadro abaixo]

[Figura: quadro rosa com borda vermelha, transcrito abaixo]

É o processo lógico de tirar uma conclusão a partir de um conjunto de premissas ou fatos já estabelecidos, de forma que, se as premissas forem verdadeiras, a conclusão deve ser verdadeira. A implicação lógica, em particular, é fundamental na estruturação e validação de argumentos dedutivos

## Slide 3

❑ Implicações e Equivalências Lógicas

[Figura: fotografia de mãos digitando num notebook com código na tela e uma caneca ao lado]

Essas operações são essenciais para a resolução de problemas computacionais e na definição de regras lógicas utilizadas na programação.

## Slide 4

❑ PROPOSIÇÕES LOGICAMENTE EQUIVALENTES

Duas proposições são ditas equivalentes quando são formadas pelas mesmas proposições simples e os resultados das tabelas-verdade são idênticos.

[Figura: quadro com borda vermelha contendo a fórmula abaixo]

A → B ≡ ~A v B

*Ser equivalente não significa ser igual, pois ser equivalente é produzir o mesmo resultado.
Ex: assim como na matemática, dois terços e quatro sextos são as chamadas frações equivalentes, elas não são iguais, mas elas são equivalentes, pois produzem os mesmos resultados.

[Figura: as frações 2/3 e 4/6, escritas lado a lado à direita do texto]

## Slide 5

As equivalências lógicas são relações entre expressões lógicas que possuem o mesmo valor verdade para todas as possíveis combinações de valores verdade das proposições envolvidas. Ou seja, duas expressões são equivalentes se produzirem os mesmos resultados em todas as situações possíveis.

Exemplo:
A equivalência "p ^ q" é logicamente equivalente a "q ^ p". Isso porque a conjunção é comutativa*, ou seja, a ordem das proposições não importa.

[Figura: "comutativa" está sublinhado]

## Slide 6

As leis da lógica, ou leis lógicas, são regras fundamentais que regem o funcionamento do raciocínio lógico e das operações em proposições. Elas são usadas para derivar conclusões válidas a partir de premissas e para simplificar expressões lógicas complexas. Algumas das leis lógicas mais importantes são:

[Figura: quadro rosa com a lista abaixo; "leis lógicas" e "derivar conclusões válidas a partir de premissas e para simplificar expressões lógicas complexas" estão destacados no texto (vermelho e sublinhado)]

❑ Lei da Identidade
❑ Lei da Negação Dupla
❑ Lei da Comutatividade
❑ Lei da Associatividade
❑ Lei da Distribuição
❑ Lei do Absorvente
❑ Lei de De Morgan

## Slide 7

LEIS LÓGICAS

Lei da Identidade:
Afirma que uma proposição é equivalente a ela mesma.
Representada como: p ^ p = p (na conjunção) ou p v p = p (na disjunção).

Lei da Dupla Negação:
Afirma que uma proposição é equivalente à falsidade da sua negação
Representada como: ~~p = p.

Lei da Comutatividade:
Afirma que a ordem das proposições não afeta o resultado de uma operação.
Representada como: p ^ q = q ^ p (na conjunção) ou p v q = q v p (na disjunção).

## Slide 8

LEIS LÓGICAS

Lei da Associatividade:
Afirma que a forma como as proposições são agrupadas não afeta o resultado de uma operação.
Representada como:
(p ^ q) ^ r = p ^ (q ^ r) (na conjunção) ou
(p v q) v r = p v (q v r) (na disjunção).

Lei da Distribuição:
Afirma que uma operação distribui sobre a outra operação.
Representada como:
p ^ (q v r) = (p ^ q) v (p ^ r) (na conjunção distribuída sobre a disjunção) ou
p v (q ^ r) = (p v q) ^ (p v r) (na disjunção distribuída sobre a conjunção).

## Slide 9

LEIS LÓGICAS

Lei do Absorvente:
Afirma que a conjunção de uma proposição com ela mesma é ela mesma.
Representada como:
p ^ (p v q) = p (na conjunção) ou
p v (p ^ q) = p (na disjunção).

também conhecida como Lei da Idempotência.

“A Lei do Absorvente nos diz que repetir a mesma proposição em uma conjunção (E) ou disjunção (OU) não adiciona nenhuma informação nova. A informação essencial já está presente na proposição original”.

## Slide 10

LEIS LÓGICAS

Lei do Absorvente:
Afirma que a conjunção de uma proposição com ela mesma é ela mesma.
Representada como:
p ^ (p v q) = p (na conjunção) ou
p v (p ^ q) = p (na disjunção).

[Figura: imagem de uma tabela-verdade sobre fundo laranja, transcrita abaixo; a imagem é cortada na borda inferior]

| p | q | p ∨ q | p ∧ (p ∨ q) | p |
|---|---|---|---|---|
| V | V | V | V | V |
| V | F | V | V | V |
| F | V | V | F | F |
| F | F | F | F | F |

## Slide 11

LEIS LÓGICAS

Lei de De Morgan:

Permite transformar expressões lógicas negadas em outras equivalentes.

Afirma como negar uma conjunção ou disjunção.

Representada como:
~(p ^ q) = ~p v ~q (negação de uma conjunção) e
~(p v q) = ~p ^ ~q (negação de uma disjunção).

## Slide 12

LEIS LÓGICAS

Lei de De Morgan:

Exemplos para entender melhor:

Exemplo 1 (Negação da Conjunção):
p: "Está chovendo".
q: "As ruas estão molhadas".

¬(p ∧ q): "Não está chovendo OU as ruas não estão molhadas".
¬p ∨ ¬q: "Não está chovendo OU as ruas não estão molhadas".

As duas expressões significam a mesma coisa.

## Slide 13

LEIS LÓGICAS

Lei de De Morgan:

Exemplos para entender melhor:

Exemplo 2 (Negação da Disjunção):
p: "Eu vou ao cinema".
q: "Eu vou ao restaurante".

¬(p ∨ q): "Eu não vou ao cinema E eu não vou ao restaurante".
¬p ∧ ¬q: "Eu não vou ao cinema E eu não vou ao restaurante".

As duas expressões significam a mesma coisa.

## Slide 14

LEIS LÓGICAS

Essas são apenas algumas das leis lógicas básicas que ajudam a validar e simplificar argumentos lógicos e expressões. Elas formam a base do raciocínio lógico e são usadas em matemática, ciência da computação, filosofia e muitos outros campos.

Essas equivalências são fundamentais para simplificar expressões lógicas complexas e provar proposições.

Elas também são usadas na otimização de circuitos digitais e na análise de argumentos lógicos.

## Slide 15

ATIVIDADES

Proposições compostas

Julgue o item a seguir.

A proposição

“Os cartões pré-pagos são uma evolução dos cartões tradicionais, pois podem ser usados, por exemplo, pelo público jovem”
é equivalente a

“Se podem ser usados, por exemplo, pelo público jovem, então os cartões pré-pagos são uma evolução dos cartões tradicionais”.


## Slide 16

ATIVIDADES

Proposições compostas

Julgue o item a seguir.

A proposição

“Os cartões pré-pagos são uma evolução dos cartões tradicionais, pois podem ser usados, por exemplo, pelo público jovem”
(se) (vermelho)
é equivalente a

“Se podem ser usados, por exemplo, pelo público jovem, então os cartões pré-pagos são uma evolução dos cartões tradicionais”.

CORRETO

[Figura: a palavra "pois" está em vermelho e destacada em amarelo, com "(se)" em vermelho logo abaixo; CORRETO está destacado em amarelo]

Gabarito no slide: CORRETO.


## Slide 17

❑ IMPLICAÇÃO LÓGICA

A implicação lógica é uma relação entre duas proposições, expressa como:

P→Q

[Figura: imagem de uma tabela-verdade sobre fundo bege, transcrita abaixo]

| P | Q | P → Q |
|---|---|---|
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

Em Lógica Proposicional, a implicação P→Q é logicamente equivalente a outras expressões, ou seja, pode ser escrita de outras formas equivalentes.

## Slide 18

❑ IMPLICAÇÃO LÓGICA : LEI CONDICIONAL

As formas equivalentes mais comuns são:

[Figura: imagem de uma tabela sobre fundo bege, transcrita abaixo]

| Forma Lógica | Nome | Lê-se |
|---|---|---|
| P → Q | Implicação Original | Se P, então Q. |
| ¬P ∨ Q | Equivalência pela Disjunção | Não P ou Q. |
| ¬Q → ¬P | Equivalência pela Contrapositiva | Se não Q, então não P. |
| ¬(P ∧ ¬Q) | Negação da Falha da Implicação | Não é verdade que P e não Q. |

[Figura: quadro "Observação", transcrito abaixo]

Observação:
Todas essas três formas são tautologias, ou seja, elas têm a mesma tabela-verdade da implicação original (P→Q), o que confirma que são logicamente equivalentes.

## Slide 19

❑ IMPLICAÇÃO LÓGICA : LEI CONDICIONAL

As formas equivalentes mais comuns são:

[Figura: imagem de uma tabela sobre fundo bege, transcrita abaixo]

| Forma Lógica | Nome | Lê-se |
|---|---|---|
| P → Q | Implicação Original | Se P, então Q. |
| ¬P ∨ Q | Equivalência pela Disjunção | Não P ou Q. |
| ¬Q → ¬P | Equivalência pela Contrapositiva | Se não Q, então não P. |
| ¬(P ∧ ¬Q) | Negação da Falha da Implicação | Não é verdade que P e não Q. |

[Figura: um retângulo preto desenhado à mão envolve as linhas "¬P ∨ Q" e "¬Q → ¬P"; um visto preto está ao lado esquerdo de cada uma dessas duas linhas]

EQUIVALÊNCIAS NOTÁVEIS*

## Slide 20

❑ IMPLICAÇÃO LÓGICA : EQUIVALÊNCIAS

▪ Pela disjunção:
(nego a primeira ou mantenho a segunda “ne y mar”)

P → Q ≡ ¬P v Q

▪ Pela contrapositiva ou contrarecíproca
(inversão e negação “eu cruzo mas eu nego”)

P → Q ≡ ¬Q → ¬P

## Slide 21

❑ IMPLICAÇÃO LÓGICA : EQUIVALÊNCIAS

Lei Condicional

❑ Contrapositiva ou Contrarecíproca
(inversão e negação “eu cruzo mas eu nego”):

P → Q ≡ ¬Q → ¬P

P: Está chovendo.
Q: O chão está molhado.

Implicação: P→Q Se está chovendo, então o chão está molhado.

Forma contrapositiva: ¬Q→¬P Se o chão não está molhado, então não está chovendo.

## Slide 22

❑ IMPLICAÇÃO LÓGICA : EQUIVALÊNCIAS

[Figura: captura de tela de uma resposta de assistente, com borda preta, transcrita abaixo]

A forma contrapositiva inverte e nega as proposições.

¬Q → ¬P ≡ "Se a rua NÃO ficar molhada, então NÃO choveu."

| Situação | P → Q (Se chove, molha) | ¬Q → ¬P (Se não molha, não chove) |
|---|---|---|
| Exemplo 1: A rua não está molhada. | Se a consequência (Q) é FALSA, a premissa (P) não pode ter sido VERDADEIRA para que a implicação seja válida. | Se a rua NÃO está molhada (¬Q é V), é garantido que NÃO choveu (¬P é V). |
| Exemplo 2: Choveu. | A rua DEVE estar molhada. | Para a contrapositiva ser V, a negação de P (¬P) deve ser F, o que significa que a negação de Q (¬Q) também deve ser F (ou seja, Q é V). |

[Figura: botão "Exportar para Sheets" sob a tabela]

Conclusão: É intuitivamente claro que, se a consequência ("rua molhada") não ocorreu, a causa ("chover") também não pode ter ocorrido. Por isso, a Contrapositiva é logicamente idêntica à implicação original.

## Slide 23

❑ IMPLICAÇÃO LÓGICA : EQUIVALÊNCIAS

Lei Condicional:

❑ Pela disjunção "ou":
(nego a primeira ou mantenho a segunda “ne y mar”)

P → Q ≡ ¬P v Q

Dizer que "Se P, então Q" é o mesmo que dizer que não podemos ter P e ¬Q simultaneamente. Se P for falso (¬P é verdadeiro), a implicação é verdadeira. Se P for verdadeiro, então Q deve ser verdadeiro (o que torna ¬P v Q verdadeiro).

## Slide 24

❑ IMPLICAÇÃO LÓGICA : EQUIVALÊNCIAS

Lei Condicional:

❑ Pela disjunção "ou":
(nego a primeira ou mantenho a segunda “ne y mar”)

P → Q ≡ ¬P v Q

P: João estuda para a prova
Q: João passará na prova

Implicação: P → Q Se João estuda para a prova, então ele passará na prova.

Forma equivalente com "ou": ¬P v Q
João não estuda, ou ele passará na prova.

## Slide 25

❑ IMPLICAÇÃO LÓGICA : EQUIVALÊNCIAS

Lei Condicional:

❑ Pela disjunção "ou":
(nego a primeira ou mantenho a segunda “ne y mar”)

P → Q ≡ ¬P v Q

P: João estuda para a prova
Q: João passará na prova

[Figura: quadro com borda vermelha, transcrito abaixo]

Se João não estudar (¬P), a frase é verdadeira independentemente de Q.

Se João estudar (P) e passar (Q), a frase também é verdadeira.

Se João estudar (P) e não passar (¬Q), então a afirmação original (P → Q) seria falsa, o que está de acordo com a tabela-verdade da implicação

## Slide 26

[Figura: captura de tela de uma resposta de assistente, sem o título do slide; a borda superior mostra fragmentos cortados de texto; transcrita abaixo]

Tabela de Análise de Cenários

| Situação | P → Q (Se estuda, passará) | ¬P ∨ Q (Não estuda OU passará) |
|---|---|---|
| Cenário 1: João estuda (P é V) | Para a implicação ser V, ele DEVE passar na prova (Q é V). | Se ¬P é F, o valor de verdade depende de Q. Como Q é V, a disjunção é VERDADEIRA. |
| Cenário 2: João não estuda (P é F) | A implicação é V, independentemente do resultado de João. | Se ¬P é V, a disjunção (¬P ∨ Q) é automaticamente VERDADEIRA, independentemente de Q. |
| Cenário de Falha: João estuda, mas não passa. | A implicação é FALSA. | P é V e Q é F. Logo, ¬P é F e Q é F. A disjunção é F ∨ F, que é FALSA. |

[Figura: botão "Exportar para Sheets" sob a tabela]

Conclusão

Dizer que "Se João estuda, ele passa" é o mesmo que proibir a situação onde João estuda (P é V) e não passa (Q é F).

A equivalência pela disjunção (¬P ∨ Q) cobre todas as situações válidas:

- Se João não estuda (¬P), a proposição é V.
- Se João passa (Q), a proposição é V.

O único problema é se João estuda E não passa, mas isso é exatamente o que a forma ¬P ∨ Q (ou seja, ¬(P ∧ ¬Q)) proíbe, tornando a expressão logicamente equivalente à original.

[Nota: a última linha da captura está esmaecida na borda inferior do slide.]

## Slide 27

❑ IMPLICAÇÃO LÓGICA

[Figura: cartaz com um megafone e a palavra "ATENÇÃO"]

P:chove
Q: molha

[Figura: imagem cinza com as formas de ler "se p, então q", transcrita abaixo, em duas colunas]

Coluna da esquerda:
“se p, então q”
“se p, q”
“p é suficiente para q”
“q se p”
“q quando ocorrer p”
“uma condição necessária para p é q”
“q a menos que ¬p”

Coluna da direita:
“p implica q”
“p apenas se q”
“uma condição suficiente para q é p”
“q sempre que p”
“q é necessário para p”
“q segue de p”

## Slide 28

ATIVIDADES DESAFIO

[Figura: ícones de quatro figuras com símbolos (interrogação, engrenagens, lâmpada, exclamação) no canto superior direito]

1)Assinale a alternativa que apresenta uma afirmação logicamente equivalente à seguinte afirmação:‘Se os catadores coletaram todas as latinhas, então a sacola arrebenta ou fica pesada’

A) A sacola arrebenta ou fica pesada e os catadores coletaram todas as latinhas.

B) Se a sacola não arrebenta e não fica pesada, então os catadores não coletaram todas as latinhas.

C) Se a sacola arrebenta e não fica pesada, então os catadores coletaram todas as latinhas.

D) Se a sacola não arrebenta e fica pesada, então os catadores não coletaram todas as latinhas.

E) Os catadores coletaram todas as latinhas e a sacola arrebenta e fica pesada.

## Slide 29

ATIVIDADES DESAFIO

[Figura: ícones de quatro figuras com símbolos (interrogação, engrenagens, lâmpada, exclamação) no canto superior direito]

2)Assinale a alternativa que apresenta uma afirmação logicamente equivalente à seguinte afirmação:‘Ameaça chuva e saio com capa ou, ameaça chuva e saio com guarda-chuva’

A) Ameaça chuva ou não saio com capa e saio com guarda-chuva.

B) Ameaça chuva e, saio com capa ou saio com guarda-chuva.

C) Se não ameaça chuva, saio com capa e não saio com guarda-chuva.

D) Ameaça chuva ou saio com capa ou saio com guarda-chuva.

E) Não ameaça chuva e não saio com capa ou saio com guarda-chuva.

## Slide 30

ATIVIDADES DESAFIO

[Figura: ícones de quatro figuras com símbolos (interrogação, engrenagens, lâmpada, exclamação) no canto superior direito]

3)Considere a seguinte afirmação:
Se subir a montanha é difícil, então a paisagem compensa.
Assinale a alternativa que contém uma equivalente lógica à afirmação apresentada.

A) Subir a montanha é difícil e a paisagem compensa.
B) Subir a montanha não é difícil e a paisagem não compensa
C) Se a paisagem não compensa, então subir a montanha não é difícil.
D) Se subir a montanha é difícil, então a paisagem não compensa.
E) Subir a montanha não é difícil ou a paisagem não compensa.

## Slide 31

ATIVIDADES DESAFIO

[Figura: ícones de quatro figuras com símbolos (interrogação, engrenagens, lâmpada, exclamação) no canto superior direito]

4) Considere a seguinte afirmação:
Hélio é casado ou Luana é solteira.

Uma equivalência lógica para a proposição apresentada está contida na alternativa:

A) Se Hélio não é casado, então Luana é solteira.

B) Hélio e Luana são solteiros.

C) Se Hélio é solteiro, então Luana é casada.

D) Hélio e Luana são casados.

E) Se Hélio é casado, então Luana não é solteira.

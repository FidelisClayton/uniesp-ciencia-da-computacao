---
materia: interacao-humano-computador
aula: 8
titulo: UI / UX
autoria: Profa Priscilla Almeida
slides: 28
arquivo: IHC-08.pdf
---

> Convenção: `[Figura: …]` descreve imagens e diagramas; `[Nota: …]` aponta algo do slide sem corrigi-lo. Negrito, cor e sublinhado dentro dos textos são indicados na descrição do slide quando importam.

## Slide 1

[Figura: ilustração de um cérebro luminoso ligado por filamentos de luz a uma tela translúcida com gráficos e mapa, sobre fundo preto]

IHC INTERAÇÃO
HUMANO-COMPUTADOR

uniesp Centro Universitário
CIÊNCIAS DA COMPUTAÇÃO | PROFA PRISCILLA ALMEIDA

## Slide 2

[Figura: fundo cinza azulado com a silhueta de perfil de uma pessoa de óculos, a mão no queixo, com circuitos, ícones de internet, casa, wifi e dados luminosos azuis preenchendo a cabeça]

RELAÇÃO UI E UX

“Não projetamos a experiência, mas para a experiência”

[Figura: seta azul apontando para cima, logo abaixo da palavra "projetamos" da frase]

## Slide 3

PROCESSO DE DESENVOLVIMENTO DE SOFTWARE

**A Engenharia de Software é a área da computação que trata do desenvolvimento de sistemas de forma organizada, planejada e com qualidade. Ela envolve:**

- análise de requisitos
- projeto (design)
- Implementação
- Testes
- manutenção

[Figura: quadro com borda azul fina, no canto inferior direito: "O engenheiro de software é o profissional responsável por **planejar, desenvolver e manter sistemas**." (as três ações em azul escuro)]

## Slide 4

[Figura: infográfico azul escuro "ENGENHARIA DE SOFTWARE" (monitor com "</>" e engrenagem, no centro). Três blocos ligados ao centro:

1 O QUE É ENGENHARIA DE SOFTWARE?
"É a área da computação que trata do desenvolvimento de sistemas de forma organizada, planejada e com qualidade." (destaque em azul claro: "organizada, planejada e com qualidade")
ENVOLVE (cinco ícones em sequência por setas): Análise de requisitos → Projeto (Design) → Implementação (Codificação) → Testes → Manutenção

2 O QUE FAZ O ENGENHEIRO DE SOFTWARE?
"O engenheiro de software é o profissional responsável por planejar, desenvolver e manter sistemas."
PRINCIPAIS ATIVIDADES: Entender o que o usuário precisa (requisitos); Projetar o sistema (estrutura e interface); Desenvolver o software; Testar e corrigir erros; Melhorar o sistema ao longo do tempo
Em IHC: também deve considerar usabilidade, acessibilidade e experiência do usuário.

Caixa sob o monitor central: "Em IHC: garante que o sistema funcione corretamente, enquanto a IHC garante que ele seja fácil de usar."

3 POR QUE É IMPORTANTE? (cinco ícones): Garante qualidade no sistema; Reduz erros e falhas; Organiza o processo de desenvolvimento; Melhora a experiência do usuário; Evita retrabalho e desperdício

CONEXÃO COM IHC: "Engenharia de Software + IHC = sistema que funciona bem e é fácil de usar." Cadeia de cinco ícones: Entende o usuário → Desenvolve com qualidade → Interface fácil de usar → Melhor experiência → Sistema útil, eficiente e satisfatório

SEM ENGENHARIA DE SOFTWARE (alerta): Sistemas confusos; Instáveis; Difíceis de usar; Retrabalho constante; Baixa satisfação do usuário]

## Slide 5

[Figura: tirinha de dez quadros sobre fundo branco, em duas fileiras de cinco, mostrando a mesma encomenda, um balanço pendurado em uma árvore, em cada etapa de um projeto. Cada quadro tem uma legenda:
Fileira de cima:
1. "Como o cliente explicou…": balanço de madeira com três tábuas, em escada, preso à árvore
2. "Como o líder de projeto entendeu…": balanço com assento em uma tábua, fixado no tronco
3. "Como o analista projetou…": balanço preso a dois troncos, com um toco abaixo e um tronco no meio
4. "Como o programador construiu…": corda enrolada no tronco da árvore e a tábua caída no chão
5. "Como o Consultor de Negócios descreveu…": poltrona azul pendurada no balanço, com sol ao fundo
Fileira de baixo:
6. "Como o projeto foi documentado…": quadro vazio, só céu, grama e sombra
7. "Que funcionalidades foram instaladas…": árvore com apenas uma corda solta pendurada
8. "Como o cliente foi cobrado…": uma montanha-russa com bandeiras no lugar da árvore
9. "Como foi mantido…": só um toco de árvore
10. "O que o cliente realmente queria…": um pneu pendurado por uma corda na árvore]

## Slide 6

PROCESSO DE DESENVOLVIMENTO DE SOFTWARE

O problema não é técnico: é de comunicação, entendimento e foco no usuário

A tirinha mostra várias versões diferentes de um mesmo “produto” (um balanço), **dependendo de quem participa do processo**:

1. Cliente explica de um jeito
2. Líder entende de outro
3. Analista projeta diferente
4. Programador implementa outra coisa
5. Consultor vende algo ainda diferente
6. Documentação não reflete a realidade
7. Cobrança não condiz com o valor
8. Manutenção piora o sistema
9. Resultado final não atende ao que o cliente queria
10. No último quadro aparece o que o cliente realmente queria: algo simples, mas que nunca foi corretamente entendido.

[Figura: "dependendo de quem participa do processo" aparece em azul escuro e negrito]

## Slide 7

[Figura: infográfico azul escuro. No canto superior esquerdo, o título "VOLTANDO À TIRINHA…" sobre a tirinha de dez quadros do slide 5 (os quadros de cima com as legendas "Como o cliente explicou…", "Como o líder de projeto entendeu…", "Como o analista projetou…", "Como o programador construiu…", "Como o consultor de negócios descreveu…"; os de baixo "Como o projeto foi documentado…", "Que funcionalidades foram instaladas…", "Como o cliente foi cobrado…", "Como foi mantido…", "O que o cliente realmente queria…"). O quadro "Como o projeto foi documentado…" tem borda tracejada amarela e uma grande seta amarela aponta para ele, do lado de fora, à esquerda.

À direita, "DOCUMENTAR O PROJETO": "É registrar, de forma clara, organizada e acessível, tudo o que foi planejado, decidido, projetado, construído e testado ao longo do desenvolvimento do sistema."

QUAL O PAPEL DA DOCUMENTAÇÃO? (quatro ícones em sequência): Comunica e alinha entendimento entre todos os envolvidos → Registra decisões, requisitos e justificativas → Serve de guia para desenvolvimento, testes e manutenção → Facilita manutenção, evolução e novas implementações

O QUE DOCUMENTAR? (doze itens em três colunas): Requisitos do cliente e do sistema; Regras de negócio; Casos de uso e fluxos de interação; Protótipos, wireframes e interface; Arquitetura e design do sistema; Decisões técnicas e justificativas; Testes realizados e resultados; Manuais de uso e instalação; Planos e cronogramas; Riscos e mudanças; Versões e histórico do projeto

O QUE SIGNIFICA "DOCUMENTAR O PROJETO"? "É transformar ideias, conversas e decisões em registros formais que possam ser consultados por qualquer pessoa da equipe (agora ou no futuro)." "Na tirinha, o painel "Como o projeto foi documentado…" mostra um campo vazio, porque nada foi realmente registrado de forma útil e fiel ao que o cliente precisava."

COMO FAZER? 1. ESCOLHER O QUE SERÁ DOCUMENTADO (Defina o que é importante para o projeto.) 2. USAR UMA LINGUAGEM CLARA (Textos simples, objetivos e sem jargões desnecessários.) 3. MANTER ORGANIZADO (Estruture por pastas, tópicos e padrões.) 4. ATUALIZAR SEMPRE (Documentação desatualizada é tão ruim quanto não ter.) 5. DISPONIBILIZAR PARA A EQUIPE (Todos devem ter acesso fácil às informações.)

POR QUE É IMPORTANTE? Evita retrabalho e erros de entendimento; Garante continuidade mesmo com mudanças de equipe; Apoia testes, manutenção e evolução do sistema; Ajuda no alinhamento com o cliente; É evidência de qualidade e profissionalismo

RESUMO: "Documentar é dar "memória" ao projeto. Sem documentação, cada pessoa entende de um jeito. Com documentação, todos falam a mesma língua."

O QUE ACONTECE QUANDO NÃO DOCUMENTAMOS? Cada um entende de um jeito (como na tirinha); Decisões se perdem; Erros se repetem; Manutenção vira um pesadelo; Cliente não recebe o que precisava (ilustração de uma pessoa preocupada com um pneu de balanço em balão de pensamento)]

## Slide 8

PROCESSO DE DESENVOLVIMENTO DE SOFTWARE

**O problema não é técnico**: é de comunicação, entendimento e foco no usuário

[Figura: "O problema não é técnico" em azul escuro; três quadros com borda azul lado a lado, cada um com um ícone-emoji]

Foco no usuário (ícone: pessoa em pé)
O sistema falhou porque:
- ninguém realmente entendeu o usuário
- ninguém validou com o usuário

Comunicabilidade (ícone: balão de fala)
A interface (e o sistema como um todo):
- não comunica corretamente o que faz
- não representa a intenção do usuário

Engenharia Cognitiva (ícone: cérebro)
Cada profissional:
- interpretou de forma diferente
- usou seu próprio modelo mental

“Não adianta construir certo aquilo que foi entendido errado.”

[Figura: a frase final aparece em azul escuro, em negrito]

## Slide 9

PROCESSO DE DESENVOLVIMENTO DE SOFTWARE

Olhando para essa charge do “balanço na árvore”…

[Figura: foto de um gato cinza listrado, de perfil, saltando com as patas dianteiras esticadas, sobre fundo branco]

O problema não é só construir — é entender, validar e ajustar ao longo do caminho.

**Os modelos** de processo de desenvolvimento diferem exatamente em *quando* e *como* isso acontece.

[Figura: "Os modelos" em azul, "quando" e "como" em azul e itálico]

## Slide 10

PROCESSO DE DESENVOLVIMENTO DE SOFTWARE

[Figura: imagem azul escura "1 MODELO CASCATA", ilustração de uma cachoeira em degraus com cinco placas de madeira, uma em cada degrau, da esquerda para a direita e de cima para baixo: "Requisitos", "Projeto", "Implementação", "Testes", "Manutenção". Texto abaixo: "Processo linear: uma fase só começa quando a anterior termina."; "Pouco espaço para mudanças."; "Entrega final única." Faixa "Quando usar?": "Projetos com requisitos muito bem definidos e mudanças pouco prováveis."]

Pontos fortes
•Organização clara
•Documentação detalhada
•Fácil de gerenciar (no papel)

Problemas
Se o requisito inicial estiver errado, **tudo sai errado**
•Pouca participação do usuário ao longo do processo
•Mudanças são difíceis e caras

(*)Alto risco de entregar um sistema **que ninguém queria**

[Figura: o ícone de aviso (triângulo amarelo com "!") fica antes de "Problemas"; a linha "(*)Alto risco…" está em vermelho]

## Slide 11

PROCESSO DE DESENVOLVIMENTO DE SOFTWARE

[Figura: diagrama do modelo cascata, caixas azuis claras em degraus ligadas por setas: "Requisitos do Sistema" → "Requisitos do Software" → "Design do Software" → "Codificação" → "Teste" → "Lançamento". Uma seta de retorno sai de "Teste", segue para a esquerda e sobe até "Requisitos do Sistema"]

Pontos fortes
•Organização clara
•Documentação detalhada
•Fácil de gerenciar (no papel)

Problemas
Se o requisito inicial estiver errado, **tudo sai errado**
•Pouca participação do usuário ao longo do processo
•Mudanças são difíceis e caras

(*)Alto risco de entregar um sistema **que ninguém queria**

[Figura: o ícone de aviso (triângulo amarelo com "!") fica antes de "Problemas"; a linha "(*)Alto risco…" está em vermelho]

## Slide 12

PROCESSO DE DESENVOLVIMENTO DE SOFTWARE

[Figura: imagem azul escura "2 MODELO ESPIRAL", espiral colorida no centro cercada por um anel de quatro etapas com setas: "1 Planejamento: Definir objetivos, alternativas e restrições."; "Análise de riscos: Avaliar riscos e definir estratégias para mitigá-los."; "Desenvolvimento: Construir e testar uma solução para o ciclo."; "Avaliação com o usuário: Obter feedback e planejar a próxima iteração." Faixa "Quando usar?": "Projetos grandes, complexos ou com muitos riscos e requisitos em evolução."]

Pontos fortes
•Identifica problemas cedo
•Permite ajustes progressivos
•Envolve o usuário ao longo do processo

Limitações
•Mais complexo de gerenciar
•Pode ser mais caro
•Exige experiência da equipe

Ajuda a evitar erros graves, pois há **validação contínua**

[Figura: o ícone de aviso (triângulo amarelo com "!") fica antes de "Limitações"]

## Slide 13

PROCESSO DE DESENVOLVIMENTO DE SOFTWARE

[Figura: diagrama do modelo espiral, uma espiral roxa de voltas crescentes cortada por uma cruz vermelha em quatro quadrantes. Quadrantes: "Analise de Requisitos" (superior esquerdo), "Testes" (superior direito), "Código" (inferior direito), "Projeto" (inferior esquerdo). O eixo vertical, na parte de cima, traz a palavra "lançamento", escrita na vertical]

Pontos fortes
•Identifica problemas cedo
•Permite ajustes progressivos
•Envolve o usuário ao longo do processo

Limitações
•Mais complexo de gerenciar
•Pode ser mais caro
•Exige experiência da equipe

Ajuda a evitar erros graves, pois há **validação contínua**

[Figura: o ícone de aviso (triângulo amarelo com "!") fica antes de "Limitações"]

[Nota: o diagrama escreve "Analise" sem acento.]

## Slide 14

PROCESSO DE DESENVOLVIMENTO DE SOFTWARE

[Figura: imagem azul escura "3 MODELO ÁGIL": cinco ícones em sequência por setas, "Backlog do produto" (prancheta com visto), "Planejamento da sprint" (quadro com post-its), "Sprint (1 a 4 semanas)" (seta circular), "Entrega incremental" (caixa) e "Feedback do usuário" (pessoas com balão de fala). Texto abaixo: "Iterações curtas e entregas frequentes."; "Mudanças são bem-vindas."; "Colaboração constante com o usuário." Faixa "Quando usar?": "Projetos com mudanças frequentes, inovação e necessidade de rápida adaptação."]

Ideia central:
Desenvolvimento **iterativo, incremental e colaborativo**, com foco no usuário.

Dividido em ciclos curtos (sprints)
Entregas frequentes
Feedback constante do usuário

Pontos fortes
Alta adaptação a mudanças
Forte participação do usuário
Foco em valor e usabilidade

Desafios
Menos documentação formal
Requer boa comunicação da equipe
Pode perder organização sem disciplina

[Figura: o ícone de aviso (triângulo amarelo com "!") fica antes de "Desafios"]

## Slide 15

PROCESSO DE DESENVOLVIMENTO DE SOFTWARE

[Figura: infográfico azul escuro comparando os três modelos lado a lado, ligados por linhas:

1 MODELO CASCATA (Linear e sequencial)
ETAPAS: 1 Requisitos; 2 Projeto; 3 Implementação; 4 Testes; 5 Manutenção
PONTOS FORTES: Organização clara; Documentação detalhada; Fácil de gerenciar (no papel)
PROBLEMAS: Requisitos mal entendidos comprometem todo o projeto; Pouca participação do usuário; Mudanças são difíceis e caras
EM IHC: Alto risco de entregar um sistema que ninguém queria.

2 MODELO ESPIRAL (Iterativo com foco em riscos)
COMO FUNCIONA: O desenvolvimento ocorre em ciclos. Cada ciclo envolve: 1 Planejamento; Análise de riscos; 3 Desenvolvimento; 4 Avaliação com o usuário
PONTOS FORTES: Identifica problemas cedo; Permite ajustes progressivos; Envolve o usuário ao longo do processo
LIMITAÇÕES: Mais complexo de gerenciar; Pode ser mais caro; Exige experiência da equipe
EM IHC: Ajuda a evitar erros graves, pois há validação contínua com o usuário.

3 MODELO ÁGIL (Iterativo, incremental e colaborativo)
COMO FUNCIONA: Projeto dividido em ciclos curtos (sprints). Entregas frequentes com feedback constante do usuário. Sequência: Backlog do produto → Planejamento da sprint → Desenvolvimento da sprint → Entrega incremental → Feedback do usuário
PONTOS FORTES: Alta adaptação a mudanças; Forte participação do usuário; Foco em valor e usabilidade; Entregas rápidas e incrementais
DESAFIOS: Menos documentação formal; Requer boa comunicação da equipe; Pode perder organização sem disciplina
EM IHC: É o modelo mais alinhado, pois prioriza feedback, testes com usuários e melhoria contínua.]

“Quanto mais cedo o usuário participa, menor a chance de construir o produto errado.”

## Slide 16

[Figura: mesmo fundo do slide 2 (silhueta de perfil com circuitos azuis)]

RELAÇÃO UI E UX

“Não projetamos a experiência, mas para a experiência”

[Figura: seta azul apontando para cima, sob a palavra "experiência" da primeira metade da frase, mais à direita do que no slide 2]

## Slide 17

[Figura: mesmo fundo do slide 2 (silhueta de perfil com circuitos azuis)]

MAS COMO VOU PROJETAR PARA EXPERIÊNCIAS?

## Slide 18

[Figura: mesmo fundo do slide 2 (silhueta de perfil com circuitos azuis)]

MAS COMO VOU PROJETAR PARA EXPERIÊNCIAS?

CONHECENDO OS ELEMENTOS DESSAS EXPERIÊNCIAS

[Figura: "OS ELEMENTOS" em amarelo, o resto da frase em azul escuro]

## Slide 19

MEX

[Figura: diagrama do MEX (descrito aqui, repetido nos slides 20 a 25): círculo azul claro com as camadas "CONTEXTO" (mais externa, no alto), "ATIVIDADES" e "MOMENTOS" (mais interna), em tons que vão do azul ao verde. Dentro dele, à esquerda, a figura vermelha de uma pessoa estilizada rotulada "INDIVÍDUO"; ao centro, uma seta dupla laranja "INTERAÇÕES"; à direita, um celular, uma janela de software e um controle de videogame, rotulados "ARTEFATOS". Uma grande seta verde à direita atravessa e sai do círculo]

MEX
(Modelo Genérico de Experiência do Usuário)
foi proposto no intuito de auxiliar o estudo das experiências de uso de produtos e serviços interativos.

As variáveis do MEX, também chamadas de **elementos**, são:
- Indivíduo
- Atividade
- Contexto
- Artefatos
- Interação
- Momentos

Fonte: Carvalho, C. R. M. MEX – Um Modelo Genérico para o Estudo das Experiências dos Usuários com Produtos Interativos

[Figura: "elementos" tem marca-texto amarelo]

## Slide 20

MEX - INDIVIDUO

[Figura: diagrama do MEX, igual ao do slide 19]

O elemento indivíduo corresponde ao conjunto de fatores internos ao ser humano que interferem em sua maneira de interagir com o mundo.

Na análise do elemento MEX indivíduo, podem-se fazer as perguntas:

- Que informações do indivíduo são relevantes para que se possa entendê-lo?
- Que aspectos do indivíduo influenciam a experiência? Como influenciam?

[Figura: "indivíduo" em azul; "fatores internos ao ser humano" sublinhado; as perguntas em azul escuro]

[Nota: o título do slide escreve "INDIVIDUO" sem acento.]

## Slide 21

MEX - ATIVIDADES

[Figura: diagrama do MEX, igual ao do slide 19]

O elemento atividades se refere às ações ligadas às metas do usuário que justificam a experiência e delimitam seu escopo.

As principais questões a se observar são:

- Quais as principais atividades que os usuários vão executar, baseado em suas necessidades e desejos?
- Que aspectos dessas atividades podem influenciar a experiência?

[Figura: "atividades" em azul; as perguntas em azul escuro]

## Slide 22

MEX - CONTEXTO

[Figura: diagrama do MEX, igual ao do slide 19]

O elemento contexto diz respeito ao estudo das situações e ambientes nas quais as experiências acontecem.
Somente dentro de um contexto é possível a um determinado *artefato* adquirir significado e importância, o que o possibilita de fazer parte do “desenrolar” da experiência, influenciando o seu curso.

As principais questões a serem levantadas aqui são:

- Quais os principais tipos de situação na qual a experiência poderia ocorrer?
- Quais as principais características dos ambientes onde essas situações ocorrem?

[Figura: "contexto" em azul; "artefato" em itálico; as perguntas em azul escuro]

## Slide 23

MEX - ARTEFATOS

[Figura: diagrama do MEX, igual ao do slide 19]

Os artefatos são os elementos que preenchem o ambiente e são relevantes para a experiência. Pode ser tanto o objeto principal (com o qual o usuário interage diretamente) quanto os que estão à sua volta e interferem de alguma forma nessa interação. A usabilidade exerce papel central.

As principais perguntas a serem respondidas são:

- Que artefatos são importantes para a experiência?
- Que atributos desses artefatos devem ser levantados? Ex.: Aparência, apelo aos sentidos, usabilidade, etc.

[Figura: "artefatos" em azul; as perguntas em azul escuro]

## Slide 24

MEX - INTERAÇÃO

[Figura: diagrama do MEX, igual ao do slide 19]

A interação é o elemento mais dinâmico da experiência do usuário, no qual existe uma constante troca de estímulos que definem como os artefatos se relacionam. Estímulo é o conceito chave da interação, um sinal enviado ou recebido que pode fazer a experiência fluir ou pará-la. Tratando-se de seres humanos, os tipos de interações dependem diretamente dos estímulos ao sistema nervoso do indivíduo: podem ser visuais, auditivas, táteis, olfativas, degustativas e mentais.

É importante saber:

- Quais os tipos de interação entre o indivíduo e os artefatos? Que sentidos são afetados?
- Que trocas de estímulos entre artefatos são relevantes para a experiência?

[Figura: "interação" e "Estímulo é o conceito chave da interação" em azul; as perguntas em azul escuro]

## Slide 25

MEX - MOMENTOS

[Figura: diagrama do MEX, igual ao do slide 19]

Os momentos se referem a como a experiência é afetada em função do transcorrer do tempo.

Segundo Dewey (1980) uma experiência precisa ter início, meio e fim, para ser completa e significativa. Shedroff (2001) segue nesta mesma linha de pensamento, colocando que as experiências significativas possuem, portanto, os seguintes estágios: atração (um sinal para qualquer um dos sentidos), engajamento (o ápice da experiência, onde geralmente ocorre o fenômeno de flow) e conclusão (a qual sempre deve prover algum tipo de resolução, seja pelo seu significado ou atividade prazerosa).

Assim, é necessário saber:

- Que aspectos dos momentos influenciam a experiência?
- Existe a possibilidade de se alcançar o flow?
- Quais os momentos chave?

[Figura: "momentos" em azul; as perguntas em azul escuro]

## Slide 26

E AGORA? QUAL PROCESSO ADOTAR?

[Figura: foto de um homem desfocado, ao fundo, desenhando com uma caneta num vidro transparente um fluxograma de software, visto espelhado (de trás do vidro). Caixas e elipses, em inglês: "XML Documents", "Application Code", "Engine", "Message Queue", "Driver I", "Driver II", "Database I", "Database II", "XML Schema", "Mapper", "XML Mapping", ligadas por setas]

## Slide 27

PROCESSO DE DESENVOLVIMENTO DE INTERFACES

[Figura: um círculo grande com três círculos coloridos ligados por setas em ciclo: "Analisar e Projetar" (vermelho, no alto) → "Fazer" (verde, embaixo à direita) → "Avaliar" (roxo, embaixo à esquerda) → de volta a "Analisar e Projetar". À direita do círculo, três sinais "+ + +"]

Ocorre em ciclos até a obtenção do produto final (Experiência do Usuário)

[Figura: o texto fica em caixa azul clara, no canto inferior direito]

## Slide 28

PROCESSO DE DESENVOLVIMENTO DE INTERFACES

[Figura: três diagramas lado a lado. À esquerda, o modelo cascata do slide 11 ("Requisitos do Sistema" → "Requisitos do Software" → "Design do Software" → "Codificação" → "Teste" → "Lançamento", com seta de retorno de "Teste" a "Requisitos do Sistema"). No centro, o modelo espiral do slide 13 ("Analise de Requisitos", "Testes", "Código", "Projeto", eixo "lançamento"; o "o" final de "Código" está cortado na borda da imagem). À direita, um ciclo de setas coloridas em anel com rótulos em inglês, no sentido horário a partir da seta vermelha: "REQUIREMENT & ANALYSIS" (vermelha, seta horizontal inicial), "SYSTEM DESIGN" (verde), "IMPLEMENTATION" (azul claro), "TESTING" (roxa), "DEVELOPMENT" (cinza) e "DEVELOPMENT" (turquesa); uma seta preta horizontal sai do anel para a direita, "LAUNCH"]

PODE ADEQUAR-SE A DIVERSOS MODELOS DE TRABALHO

[Figura: o título "PROCESSO DE DESENVOLVIMENTO DE INTERFACES" e a frase "PODE ADEQUAR-SE…" ficam em faixas azul marinho com texto branco]

[Nota: o diagrama da direita mostra os rótulos "DEVELOPMENT" duas vezes, um em cinza e outro em turquesa.]

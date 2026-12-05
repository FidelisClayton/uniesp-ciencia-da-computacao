---
materia: interacao-humano-computador
aula: 10
titulo: Uso de informações de usuários, UML, MEX e prototipação
autoria: Profa Priscilla Almeida
slides: 17
arquivo: IHC-10.pdf
---

> Convenção: `[Figura: …]` descreve imagens, diagramas e capturas de tela; `[Nota: …]` aponta algo do slide sem corrigi-lo. Este PDF reúne a aula 10 e as orientações da 2ª avaliação (slides 12 a 15); o `titulo` acima foi composto a partir dos títulos de seção dos slides, porque a lista de arquivos da turma o chama de "Aula 10 + orientações da 2ª avaliação". Datas, tempo de apresentação e demais instruções da avaliação estão transcritos como no slide.

## Slide 1

[Figura: faixa azul-escura com a sigla "IHC" em branco, seguida de "INTERAÇÃO" em azul; abaixo, imagem de um cérebro luminoso à esquerda com fios de luz ligados a uma tela translúcida com gráficos e mapa, sobre fundo preto]

IHC INTERAÇÃO
HUMANO-COMPUTADOR

[Figura: logotipo "uniesp Centro Universitário" ao lado do texto do rodapé]
CIÊNCIAS DA COMPUTAÇÃO | PROFA PRISCILLA ALMEIDA

## Slide 2

*USO DE INFORMAÇÕES DE USUÁRIOS

[Figura: caixa com borda azul]
A HISTÓRIA DO FACEBOOK | O MONOPÓLIO DA INTERNET
https://www.youtube.com/watch?v=i5klEW1wllU

[Figura: imagem cinza com os ícones dos aplicativos da Meta ao redor de um celular que mostra o logotipo "Meta": Facebook, Instagram, Threads, WhatsApp, Messenger, o círculo azul do Meta AI e o símbolo dos óculos Oculus]

[Figura: caixa azul-clara]
Vamos fazer uma análise crítica da interação entre pessoas e plataformas digitais.

- experiência do usuário (UX)
- engenharia cognitiva
- persuasão digital
- design de interação (UI)
- computação ubíqua
- algoritmos
- interfaces viciantes
- engenharia semiótica
- coleta de dados
- ética em IHC
- **Cultura data-driven**

## Slide 3

*USO DE INFORMAÇÕES DE USUÁRIOS

[Figura: caixa azul-clara à esquerda]
FERRAMENTAS ANALYCTS

são softwares para coletar, processar e analisar dados de sites e aplicativos. Elas permitem entender o comportamento do usuário, otimizar estratégias de marketing e tomar decisões baseadas em dados concretos, transformando informações brutas em insights significativos.

- Google Analytics
- Hotjar
- Mixpanel
- Firebase Analytics

CULTURA DATA-DRIVEN

**O que essas ferramentas analisam exatamente?**
- cliques
- navegação
- tempo de uso
- taxa de abandono
- dispositivos usados
- páginas mais acessadas

## Slide 4

[Figura: imagem de capa de seção (silhueta de perfil de pessoa de óculos, a mão no queixo, com circuitos e ícones digitais azuis na cabeça)]

interfaces digitais moldam comportamento humano?

## Slide 5

[Figura: imagem de capa de seção, igual à do slide 4]

Quando uma interface é boa demais em prender atenção, ela ainda é ética?

## Slide 6

PROCESSO DE DESENVOLVIMENTO DE INTERFACES

[Figura: círculo grande azul contendo um ciclo de três círculos coloridos ligados por setas no sentido horário: "Analisar e Projetar" (vermelho, em cima) → "Fazer" (verde, embaixo à direita) → "Avaliar" (roxo, embaixo à esquerda) → de volta a "Analisar e Projetar"]

[Figura: três sinais "+ + +" em azul-escuro à direita do círculo]

[Figura: seta verde larga vinda da direita apontando para o círculo "Fazer"]

Ocorre em ciclos até a obtenção do produto final (Experiência do Usuário)

## Slide 7

UML

A **UML (Unified Modeling Language)** é uma LINGUAGEM DE MODELAGEM VISUAL (azul) usada para **representar sistemas de software,** ajudando a representar usuários, tarefas e interações (sendo muito útil na fase de análise e projeto em IHC)

**É uma forma de desenhar e organizar ideias sobre como o sistema funciona.**

DIAGRAMAS MAIS USADOS EM IHC (azul)

“Antes de construir a interface, você precisa entender e representar o sistema (a UML ajuda nisso)” (em caixa)

[Figura: foto desfocada de um homem desenhando um diagrama num vidro, visto espelhado (letras invertidas): caixas "XML Document", "Application Code", "Engine", "Message Queue", "Driver I", "Driver II", "Database I", "Database II", "Mapper", "XML Mapping", "XML Schema", ligadas por setas]

## Slide 8

MEX

As variáveis do MEX, também chamadas de **elementos** (palavra destacada em amarelo sobre fundo azul-escuro), são:
- Indivíduo
- Atividade
- Contexto
- Artefatos (destacado em amarelo)
- Interação (destacado em amarelo)
- Momentos

[Figura: seta amarela curva saindo de "Artefatos" e "Interação" e apontando para baixo, para a caixa amarela]

[Figura: caixa amarela]
São os elementos mais prováveis de se controlar, pois tratam-se das coisas que nós desenvolvemos.

[Figura: diagrama do MEX. Uma esfera azul-clara cortada por camadas concêntricas rotuladas "CONTEXTO" (camada externa, em azul), "ATIVIDADES" (verde-azulada) e "MOMENTOS" (verde-oliva), e uma grande seta verde horizontal atravessando a esfera da esquerda para a direita. Dentro, uma figura humana vermelha rotulada "INDIVÍDUO" à esquerda e, à direita, um celular, uma janela de computador e um controle de videogame rotulados "ARTEFATOS", ligados por uma seta laranja de duas pontas rotulada "INTERAÇÕES"]

[Nota: o slide escreve "Atividade" na lista e "ATIVIDADES" no diagrama; "Interação" na lista e "INTERAÇÕES" no diagrama]

## Slide 9

MEX

ARTEFATOS (azul)

**Produtos**
Softwares, roupas, equipamentos eletrônicos, etc

**Conceitos e idéias**
Marcas (Nokia, Apple, Fiat, etc), ideologias, etc

**Demais objetos presentes na experiência**
Não são o principal artefato, mas interferem no que está acontecendo. Ex: teclado de um computador com teclas defeituosas durante  a redação de uma monografia.

## Slide 10

MEX

ARTEFATOS (azul)

[Figura: matriz 2 por 2 de quatro quadrados coloridos sobre um losango rosa-claro, com um rótulo em cada ponta do losango. Quadrados: "1 Funcionalidades" (vermelho, em cima à esquerda), "2 Estética" (verde, em cima à direita), "3 Usabilidade" (roxo, embaixo à esquerda), "4 Significado" (azul-turquesa, embaixo à direita). Rótulos nas pontas: "Utilidade" (em cima), "Apelo aos sentidos" (à direita), "Facilidade de uso" (embaixo), "Status social, valor sentimental, metáforas, etc" (à esquerda)]

AS 4 DIMENSÕES DE UM ARTEFATO

## Slide 11

BIBLIOGRAFIA SUGERIDA

**Design da Informação, Instrucional e de Interação sob uma perspectiva de uso em Artefatos Digitais de Aprendizagem**
Oliveira, R, et al.

## Slide 12

[Figura: foto desfocada de mãos montando peças de Lego coloridas, uma delas segurando um boneco de papel desenhado, como maquete de protótipo; crédito no canto inferior esquerdo: "Image: Elias Bar..." (cortado)]

HORA DE PROTOTIPAÇÃO! (amarelo sobre faixa azul-escura)

Depois de tudo que vimos até aqui, já temos o mínimo de **informação** sobre a experiência do usuário...

## Slide 13

2ª AVALIAÇÃO DE APRENDIZAGEM (vermelho)

Em grupos, vocês deverão criar uma proposta de sistema digital utilizando o **Google Stitch.**

[Figura: ícone de celular] **Aplicativo Mobile (App)** e [Figura: ícone de notebook] **Sistema Web**

**O sistema deve:**
✔ resolver um problema real
✔ considerar a experiência do usuário
✔ apresentar interface coerente e intuitiva
✔ demonstrar aplicação dos conceitos de IHC vistos em aula

[Figura: captura de tela da página inicial do Google Stitch (endereço "stitch.withgoogle.com" na barra do navegador, selo "BETA", botão "Try now"), com o título "Design at the speed of AI", o subtítulo "Transform ideas into UI designs for mobile and web applications" e uma caixa de texto com o texto "Que experiência na web para computador devemos criar?" e os botões "App", "Web" e "3 Flash"]

[Figura: caixa azul-clara]
**Apresentação oral**
Tempo:
[Figura: ícone de cronômetro] 10 minutos por grupo

[Figura: caixa azul-clara]
**Entrega 04/12/2026**

**O grupo deverá apresentar:**

✔ link/protótipo do Google Stitch
✔ nome do sistema
✔ objetivo do sistema
✔ público-alvo
✔ principais telas
✔ justificativa das escolhas de IHC

## Slide 14

2ª AVALIAÇÃO DE APRENDIZAGEM (vermelho)

ETAPAS (azul)

[Figura: duas caixas azul-claras lado a lado, com ícones numerados de 1 a 4 nos títulos]

Caixa da esquerda:

1 **Escolha do problema**
O grupo deverá definir:
- qual problema deseja resolver;
- quem são os usuários;
- qual o contexto de uso.

2 **Definição do público-alvo**
Descrever:
- faixa etária;
- nível de conhecimento;
- necessidades;
- dificuldades;
- modelo mental esperado.

Caixa da direita:

3 **Protótipo com diagrama /UML**
**linguagem de modelagem visual**

4 **Protótipo no Google Stitch**
Criar telas principais contendo:
- navegação;
- menus;
- botões;
- feedback visual;
- organização de informações;
- interação coerente.

**E Aplicação dos conceitos de IHC***

## Slide 15

**(*)O grupo deverá explicar ESSENCIALMENTE:**

[Figura: ícone de cérebro] **Engenharia Cognitiva**
Como a interface facilita:
- atenção;
- aprendizado;
- memorização;
- redução de erros.

[Figura: ícone de balão de fala] **Engenharia Semiótica**
Como a interface “se comunica” com o usuário:
- ícones;
- mensagens;
- metáforas;
- feedbacks.
necessários.

[Figura: ícone de celular] **Paradigmas de interação**
Identificar quais paradigmas aparecem:
- GUI
- ubíqua
- vestível
- tangível

[Figura: ícone de gráfico de barras] **Cultura data-driven**
Explicar:
- quais dados poderiam ser coletados;
- como melhorariam a experiência;
- quais cuidados éticos seriam

[Nota: a palavra "necessários." aparece sozinha embaixo da lista de "Engenharia Semiótica"; a lista de "Cultura data-driven" termina em "quais cuidados éticos seriam", sem o fecho. Transcrito como está]

## Slide 16

HEURISTICAS DE NIELSEN

https://www.nngroup.com/articles/ten-usability-heuristics/

[Figura: pôster "Nielsen Norman Group — Jakob's Ten Usability Heuristics" (NN/g), em inglês, com as dez heurísticas numeradas, cada uma com uma frase de definição e um exemplo ilustrado por um ícone. Texto legível:]

1. Visibility of System Status: "Designs should keep users informed about what is going on, through appropriate, timely feedback." Exemplo: "Interactive mail maps have to show people where they currently are, to help them understand where to go next."
2. Match between System and the Real World: "The design should speak the users' language. Use words, phrases, and concepts familiar to the user, rather than internal jargon." Exemplo: "Users can quickly understand which stovetop control maps to each heating element."
3. User Control and Freedom: "Users often perform actions by mistake. They need a clearly marked "emergency exit" to leave the unwanted action." Exemplo: "Just like physical spaces, digital spaces need quick "emergency" exits too."
4. Consistency and Standards: "Users should not have to wonder whether different words, situations, or actions mean the same thing. Follow platform conventions." Exemplo: "Check-in counters are usually located at the front of hotels, which meets expectations."
5. Error Prevention: "Good error messages are important, but the best designs carefully prevent problems from occurring in the first place." Exemplo: "Guard rails on curvy mountain roads prevent drivers from falling off cliffs."
6. Recognition Rather Than Recall: "Minimize the user's memory load by making elements, actions, and options visible. Avoid making users remember information." Exemplo: "People are likely to correctly answer "is Lisbon the capital of Portugal?"."
7. Flexibility and Efficiency of Use: "Shortcuts — hidden from novice users — may speed up the interaction for the expert user." Exemplo: "Regular routes are listed on maps, but locals with more knowledge of the area can take shortcuts."
8. Aesthetic and Minimalist Design: "Interfaces should not contain information which is irrelevant. Every extra unit of information in an interface competes with the relevant units of information." Exemplo: "A minimalist three-legged stool is still a place to sit."
9. Recognize, Diagnose, and Recover from Errors: "Error messages should be expressed in plain language (no error codes), precisely indicate the problem, and constructively suggest a solution." Exemplo: "Wrong-way signs on the road remind drivers that they are heading in the wrong direction."
10. Help and Documentation: "It's best if the design doesn't need any additional explanation. However, it may be necessary to provide documentation to help users complete their tasks." Exemplo: "Information kiosks at airports are easily recognizable and solve customers' problems in context and immediately."

[Figura: rodapé do pôster: "NN/g" e "www.nngroup.com/articles/ten-usability-heuristics/"]

## Slide 17

HEURISTICAS DE NIELSEN

As heurísticas de Nielsen são **10 princípios de usabilidade** criados por Jakob Nielsen (em 1994, a partir de um trabalho com Rolf Molich em 1990) para avaliar e melhorar a facilidade de uso de interfaces digitais.

https://www.youtube.com/watch?v=oo1JrQ6jCEM

# Texto Fixo, Vigência Móvel — documento fundador

> Nota de proveniência (externa à formulação): transcrição textual do arquivo “Texto Fixo, Vigência Móvel.docx” disponibilizado no Projeto. A estrutura de títulos, tabela e listas foi convertida para Markdown; esta representação não substitui o artefato binário original, preservado no Projeto ChatGPT. SHA-256 do DOCX de origem: `cb56e7f949dda7ec00a306c992910e632ffe3038bbd7b35954ec4ddc699f45f5`. A transcrição é fonte científica, não ato normativo interno.

## Tese central

Um documento normativo nasce sob um paradoxo estrutural: o texto aprovado tende à fixação, mas a sua vigência, eficácia e legitimidade são atravessadas pelo tempo. Essa tensão não é um defeito marginal de gestão documental ou de redação legislativa; ela é constitutiva da própria natureza do direito, da normalização técnica e da memória institucional.

Quando se diz que há incompatibilidade entre a imutabilidade do conteúdo aprovado e a mutabilidade temporal de seu estado normativo, aponta-se para uma dissociação entre identidade textual (o enunciado cristalizado num ato de aprovação) e condição deôntica/operacional (se ele está vigente, revogado, suspenso, superado por interpretação, em vacatio, em transição ou em conflito com normas posteriores).

## 1. Anatomia do paradoxo: texto fixo versus estado móvel

Para tratar o problema com rigor, convém separar quatro camadas que costumam ser colapsadas na prática cotidiana:

| Camada | Natureza | Relação com o tempo |
|---|---|---|
| Enunciado / Texto aprovado | Grafia, estrutura sintática, ato de promulgação/homologação | Estável (salvo alteração expressa ou errata formal) |
| Estado normativo | Vigência, revogação, suspensão, caducidade, vacatio | Dinâmico, discreto e frequentemente retroativo ou diferido |
| Sentido / Significado | Interpretação dogmática, prática técnica, contexto cultural | Evolutivo e contextual |
| Eficácia / Autoridade | Obediência social, aplicabilidade institucional, coerência sistêmica | Variável, podendo cessar antes da revogação formal |

A incompatibilidade surge sobretudo quando sistemas documentais, repositórios digitais ou culturas burocráticas tratam o arquivo congelado (PDF assinado, edição impressa, versão aprovada) como se fosse um atestado permanente de estado normativo atual.

## 2. Fundamentação teórica e diálogos possíveis

### 2.1. Teoria do Direito e Filosofia da Linguagem

- Norberto Bobbio (Teoria do Ordenamento Jurídico): A norma não existe isolada; ela pertence a um sistema dinâmico no qual critérios cronológicos (lex posterior derogat legi priori), hierárquicos e de especialidade reorganizam continuamente o que vale. O texto pode permanecer legível sem que o ordenamento o reconheça como critério ativo.
- Hans Kelsen (Teoria Pura do Direito): A distinção entre o ato de pôr uma norma e a sua validade temporal — bem como a ideia de que a perda de eficácia duradoura pode afetar a própria existência jurídica do sistema — ajuda a explicar por que a aprovação formal não esgota o destino normativo do enunciado.
- H. L. A. Hart (O Conceito de Direito): A "textura aberta" da linguagem mostra que, mesmo sem mexer em uma vírgula do texto aprovado, o alcance normativo se desloca diante de casos novos.
- Joseph Raz (The Concept of a Legal System): A individuação de normas e a persistência de sistemas jurídicos evidenciam que identidade documental e identidade normativa não são sinônimas.

### 2.2. Hermenêutica e Historicidade

- Hans-Georg Gadamer (Verdade e Método): A compreensão é sempre situada historicamente (wirkungsgeschichtliches Bewusstsein). A "imutabilidade" do texto é em parte ilusória: ler um documento normativo anos depois já é reconfigurar seu horizonte de aplicação.
- Friedrich Müller (Teoria Estruturante do Direito): Separa texto da norma e norma jurídica, tratando o enunciado escrito como dado de entrada e não como o próprio estado normativo acabado.

### 2.3. Diplomática, Arquivística e Ciência da Informação

- Luciana Duranti (Diplomática Contemporânea): Distingue o documento como registro estável de um ato de sua autenticidade e valor probatório ao longo do tempo, exigindo metadados de contexto e custódia para não confundir preservação física com atualidade jurídica.
- Terry Cook e a arquivística pós-custodial: O valor de um documento não reside apenas em sua forma original fixada, mas nas relações mutáveis que ele mantém com funções, sistemas e regimes de governança.
- Suzanne Briet / tradição documental: Um documento normativo só "funciona" como tal dentro de um aparato institucional que atualiza sua referência — sem isso, torna-se relíquia, rascunho histórico ou fonte de erro operacional.

### 2.4. Normalização Técnica e Governança de Sistemas

- Regimes de normas técnicas (como a família ISO/ABNT): A fixação de uma edição atende a reprodutibilidade, auditoria e segurança jurídica em dado momento; a mutabilidade do estado (revisão, cancelamento, emenda, substituição) é gerida por metadados de ciclo de vida, não pela reescrita clandestina do passado.
- Engenharia de requisitos e versionamento: O conflito entre imutabilidade (hashes, assinaturas, append-only logs) e mutabilidade do estado (ponteiros, tabelas de vigência, grafos de revogação) é resolvido separando o objeto imutável da projeção temporal (bitemporalidade em bancos de dados, onde coexistem tempo de transação/registro e tempo válido).

## 3. Consequências práticas da incompatibilidade

1. Risco de anacronismo operacional: Equipes consultam a "versão aprovada" disponível e aplicam regras já revogadas, tacitamente superadas ou condicionadas a anexos posteriores.
2. Apagamento da memória por sobrescrita: Para "resolver" a incompatibilidade, algumas instituições editam o arquivo original no lugar. Isso destrói a rastreabilidade probatória e impede auditorias retroativas (quem decidia o quê, com base em qual texto, naquela data).
3. Falsa equivalência entre autenticidade e vigência: Um documento pode ser autêntico e íntegro (conteúdo idêntico ao aprovado) e, ainda assim, não vigente ou inaplicável.
4. Invisibilidade da revogação tácita e da mutação interpretativa: Mesmo sistemas maduros de consolidação capturam bem a revogação expressa, mas falham frequentemente em registrar antinomias supervenientes, decisões vinculantes ou mudanças de competência.

## 4. Princípios de desenho para conviver com a tensão

Em vez de tentar eliminar a incompatibilidade — o que exigiria ou congelar o mundo ou destruir a memória —, uma teoria madura dos documentos normativos propõe desacoplamento arquitetônico:

- Imutabilidade como garantia de prova, não de atualidade: Preservar o artefato aprovado (com data, autoria e integridade) como marco histórico e jurídico.
- Estado normativo como atributo relacional e temporal: Representar vigência, eficácia e revogação como relações externas ao blob textual (vigência inicial/final, atos modificadores, cadeias de substituição, jurisdição).
- Consolidação como visão, não como negação da origem: Tratar textos consolidados como projeções derivadas e auditáveis, sempre reconciliáveis com os atos originários e modificadores.
- Separação entre revogação e efeito temporal: Modelar exceções como retroatividade, ultratividade, repristinação (quando admitida) e modulação de efeitos, que exigem semântica temporal explícita.

## Síntese

A incompatibilidade enunciada não é um paradoxo lógico insolúvel, mas um requisito de arquitetura normativa: o texto precisa ser imutável para que a responsabilidade e a memória sejam verificáveis; o estado normativo precisa ser mutável para que o sistema continue governando o presente. A qualidade de um ordenamento ou de um sistema documental mede-se pela fidelidade com que ele mantém essa separação — sem falsificar o passado nem paralisar o presente.

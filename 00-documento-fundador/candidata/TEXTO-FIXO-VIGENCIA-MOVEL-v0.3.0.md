# Texto Fixo, Vigência Móvel

## Fundamentos para uma teoria da identidade documental e da temporalidade normativa

**Identificação da redação:** TFVM-FUND — v0.3.0 — 2026-12-25.

**Natureza:** investigação científica; não constitui ato normativo interno. A condição documental e a auditoria são consultáveis no Registro de Estado Científico (REC) da coleção 00-documento-fundador, conforme a TFVM-PGAC. A identificação desta redação não exprime reconhecimento institucional.

**Proveniência:** a ideia de partida foi formulada pelo responsável do Projeto; a elaboração originária e a sugestão da denominação do Projeto vieram do Google Gemini (Auto, conversa de 25/12/2026). A versão 0.2.0 e esta revisão foram produzidas com ChatGPT mediante solicitação humana. [Fonte originária](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/0969cffa55dff1f21223b714dfa99ddae6d2b80d/00-documento-fundador/TEXTO-FIXO-VIGENCIA-MOVEL.md); [redação antecedente 0.2.0](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/3c375b2dda0266a2e13f217d1f93f6240ee6e73e/00-documento-fundador/candidata/TEXTO-FIXO-VIGENCIA-MOVEL-v0.2.0-candidata.md). O REC discrimina prompt, artefatos, hashes, declaração do responsável e constatações da auditoria. Não se atribui geração do texto originário ao usuário nem se presume revisão humana de cada passagem. O PDF privado não integra o acervo público.

## Resumo

Investiga-se a dissociação entre identidade documental e condição normativa como problema de reconstrução temporal e de inferência justificada. A distinção entre disposição e norma, a temporalização de sistemas jurídicos, a gestão multitemporal de textos, a representação de interpretações e a manutenção de justificações possuem antecedentes consolidados. A questão investigável não é sua invenção, mas se mecanismos explícitos de dependência, revisão e delimitação de afirmações normativas melhoram resultados em consultas brasileiras, frente a concorrentes dotados dos mesmos recursos informacionais e sem reduzir divergência a um estado único. Propõem-se convenções conceituais, um modelo bitemporal tipado, um protocolo comparativo e um ensaio funcional limitado sobre revogação parcial da CLT. O teste não estabelece superioridade científica, nem a originalidade da arquitetura.

**Palavras-chave:** identidade documental; vigência; temporalidade normativa; interpretação; justificação; bitemporalidade; proveniência.

## 1. Problema, tese e domínio

### 1.1. Problema

Como preservar a identidade histórica das redações normativas e, ao mesmo tempo, identificar quais disposições possuem determinada condição normativa, quais interpretações são institucionalmente relevantes e quais regras são aplicáveis a uma situação, em diferentes datas e contextos, com evidências auditáveis?

A pergunta nasce do descompasso entre a estabilidade requerida para identificar o que foi emitido, aprovado ou publicado e a possibilidade de mudança da ordem normativa. Não pressupõe que todo documento normativo se origine de um procedimento formal de aprovação, nem que toda norma seja documental: costumes, práticas e precedentes podem ser fontes relevantes e exigir representação distinta.

### 1.2. Premissa, problema explicativo e hipótese

A identidade de uma redação fixada não determina, isoladamente, seu estado normativo, significado ou aplicabilidade. Trata-se de premissa analítica, não de contribuição inédita nem de hipótese empírica suficiente. A tensão entre preservar e atualizar não é contradição lógica: os predicados recaem sobre objetos e relações distintos. A fixidez é requisito de identificação histórica, não impossibilidade material de alteração. A sucessão de redações, erratas e migrações autorizadas não viola a preservação quando os antecedentes são recuperáveis.

O problema explicativo é determinar em que condições uma alteração na base evidencial ou na qualificação de uma fonte exige revisão de conclusões normativas, sem que mude a redação subjacente. O mecanismo investigado é a manutenção explícita de dependências entre afirmações, premissas e qualificações de autoridade, com invalidação seletiva de conclusões dependentes quando uma premissa é retificada. Espera-se que isso evite conservar conclusões obsoletas e, reciprocamente, evite descartar conclusões independentes. Não se supõe que o mecanismo seja novo: há antecedentes em sistemas de manutenção de crenças, lógica jurídica temporal, LegalRuleML, PROV-O e nanopublicações.

**Hipótese de trabalho H:** em tarefas brasileiras de reconstrução intertemporal com retificações de premissas e interpretações concorrentes, um mecanismo de manutenção incremental de dependências justificativas, com reavaliação seletiva, pode reduzir a taxa de respostas juridicamente incorretas ou o custo de atualização, comparado a uma implementação avançada com igual informação que reavalie as conclusões por reconstrução integral. O comparador pode produzir o mesmo resultado: se houver equivalência de exatidão e custo, ou se a manutenção introduzir erros, a hipótese de vantagem será rejeitada no domínio testado. Se a alternativa existente já possuir o mesmo mecanismo, comparar implementações ou reconhecer ausência de diferencial teórico. Não se reivindica originalidade estabelecida nem se promete determinação jurídica automática.

A formulação é deliberadamente condicional: depende de delimitar o regime, a cobertura das fontes, os critérios de erro, a implementação e o protocolo de avaliação. A contribuição pretendida pode ser apenas metodológica e aplicada, não uma teoria jurídica autônoma.

### 1.3. Escopo e limites

O domínio principal são regimes documentados de produção normativa: legislação, regulamentos, instrumentos internos de governança e normas técnicas. Cada regime possui autoridades, fontes, regras de reconhecimento, transição e efeitos próprias. A generalização entre regimes é hipótese a testar, não pressuposto de equivalência. O enfoque inicial brasileiro é ilustrativo e não universal; as fontes legais citadas foram consultadas em 2026-12-25. Esta teoria não resolve por si só controvérsias jurídicas nem institui novas regras de validade.

## 2. Anatomia conceitual: quatro camadas

As quatro camadas originárias são mantidas como eixos analíticos. Não são necessariamente independentes na causalidade nem formam uma taxonomia jurídica exaustiva.

| Camada | Objetos e propriedades | Temporalidade |
|---|---|---|
| I — Enunciado e identidade documental | Ato de produção, redação, componentes, edição, publicação, representação, integridade, autenticidade e proveniência | Fixação de cada redação identificada; novas manifestações e versões preservam vínculos com anteriores |
| II — Estado normativo | Existência ou pertencimento conforme o regime, validade, vigência, suspensão, cessação, competência, alcance e relações modificadoras | Intervalos, eventos e condições; granularidade variável |
| III — Sentido e significado | Norma reconstruída, interpretação, argumentos, contextos, precedentes e autoridade interpretativa | Mudanças de interpretação, pluralidade de leituras e estabilização institucional contingente |
| IV — Eficácia e autoridade | Aptidão para produzir efeitos, efeitos concretos, aplicabilidade a casos, observância, força vinculante e legitimidade | Condições de aplicação, fatos, instituições e destinatários; efeitos podem não coincidir com vigência |

### 2.1. Distinções operacionais

As definições a seguir são convenções analíticas do programa. Autores e ordenamentos podem empregar os mesmos termos com sentidos diferentes; essa diversidade deve ser anotada, não eliminada.

- **Documento:** unidade registrada em suporte e contexto identificáveis. Documento normativo é aquele que veicula, formaliza ou registra conteúdo normativo, segundo o regime pertinente.
- **Enunciado ou disposição:** segmento textual individualizável. Uma norma interpretada pode resultar de várias disposições e uma disposição pode fundamentar mais de uma norma.
- **Norma (convenção escolhida):** conteúdo prescritivo ou constitutivo atribuível a fontes reconhecidas em um regime, reconstruído como proposição normativa identificável antes de sua aplicação a um caso, com condições, âmbito e modalidade. A norma interpretada N é uma hipótese de conteúdo, que pode ser reconhecida, contestada ou excluída; não se confunde com uma decisão individual nem com o enunciado. Essa escolha é próxima da distinção disposição/norma de Crisafulli e permite modelar condições temporais anteriores ao caso, sem adotar como sinônimas concepções positivistas e concretizadoras.
- **Identidade textual:** duas manifestações representam a mesma redação se, após extração fiel e conferência de elementos significativos, conservam a mesma sequência linguística, segmentação normativa, referências, números, pontuação relevante, tabelas, fórmulas e anexos; normalizações de codificação, espaços puramente gráficos e quebras de página só são admitidas quando declaradas e sem alterar significado ou estrutura. Diferença significativa ou dúvida não resolvida impede declarar equivalência. Tradução é expressão distinta. Igualdade textual não implica identidade de ato, autoria ou documento; equivalência binária exige igualdade de bytes verificada por hash e, se necessário, comparação direta.
- **Identidade documental:** conjunto de atributos que singulariza o registro, incluindo contexto e proveniência; não se confunde com o identificador técnico.
- **Integridade e autenticidade:** integridade concerne à completude e ausência de corrupção ou alteração indevida segundo os requisitos de preservação; autenticidade concerne à identidade alegada e à integridade demonstráveis. Não atestam correção material, autoridade normativa atual ou verdade de todas as informações.
- **Validade:** condição de conformidade ou reconhecimento jurídico de uma norma ou ato segundo critérios do regime e a acepção doutrinária explicitada. Não se assume equivalência universal com vigência. Validade controversa não deve ser tratada como inexistência.
- **Vigência (convenção operacional):** pertinência temporal da disposição ou norma ao conjunto de prescrições gerais presentemente introduzidas e não cessadas no ordenamento, segundo as regras de ingresso e cessação do regime. A condição não exige produção de efeitos nem solução de caso concreto. Uma norma publicada em vacatio ainda não integra esse conjunto temporal; a norma cuja eficácia esteja suspensa pode nele permanecer se o ato não suspender sua vigência; a revogada deixa de integrá-lo, sem excluir sua aplicação intertemporal. Em caso de suspensão da própria vigência, registrar o fundamento e alcance. A validade jurídica e a vigência são qualificações separadas; a declaração de invalidade e seus efeitos requerem análise específica.
- **Eficácia:** termo polissêmico. Distinguir aptidão jurídica para efeitos, eficácia social (observância) e produção efetiva de consequências; não reduzir um conceito aos outros.
- **Aplicabilidade:** possibilidade jurídica ou institucional de utilizar determinada norma para resolver uma situação, considerados fatos, âmbito, tempo, regras intertemporais e interpretação. Não é dedutível unicamente da vigência contemporânea à consulta.
- **Autoridade e legitimidade:** autoridade indica competência ou força reconhecida a uma fonte ou decisão; legitimidade diz respeito à justificação dessa autoridade, segundo critérios explicitados. Reconhecimento jurídico não prova legitimidade moral.

### 2.2. Níveis de identificação

Distinguir: família ou obra normativa (identidade persistente); redação ou expressão (versão linguística e estrutural); manifestação (formato, por exemplo XML ou PDF); exemplar ou instância; ato de produção; unidade dispositiva; e norma interpretada. A distinção entre obra, expressão, manifestação e exemplar tem antecedente no FRBR (IFLA, 1998) [12], e aparece em Akoma Ntoso [4]. Não se postula equivalência direta entre obra documental e norma.

Um PDF e sua migração para formato acessível podem representar a mesma redação sem possuir os mesmos bytes; duas leis com texto idêntico podem ter atos de criação diferentes. Assinaturas, anexos, fórmulas, imagens, tabelas e remissões são parte do conteúdo ou contexto relevante conforme o caso. A equivalência entre manifestações exige verificação e documentação das propriedades significativas, não somente comparação de texto extraído.

### 2.3. Relações entre camadas e critérios de identidade

A camada I contém objetos documentais e disposições U. A III contém conteúdos reconstruídos N e interpretações I, não apenas textos. A relação fundamenta(U,N,I) é muitos-para-muitos, qualificada por fontes, intérprete e contexto. A camada II não cria necessariamente N; qualifica alvos U, N ou atos, mediante afirmações sobre validade e vigência. A IV usa esses resultados com fatos e regras intertemporais para qualificar eficácia, autoridade e aplicação. Uma decisão pode retroagir sobre uma qualificação sem modificar U. Não há sequência causal universal. A errata da lei em vigor (LINDB, art. 1º, § 4º) é tratada como lei nova: a relação entre camadas não significa independência causal. Um arquivo DOCX e um Markdown de igual texto podem ter hashes distintos; a equivalência depende de conferência de propriedades significativas, não do hash. A unidade de revogação parcial pode ser um dispositivo e a exclusão de uma interpretação pode atingir N sem alterar U.

## 3. Fundamentação interdisciplinar e estado da questão

### 3.1. Teoria do Direito, linguagem e hermenêutica

Os referenciais clássicos da formulação inicial permanecem como agenda de leitura crítica, não como prova automática da tese. Bobbio oferece um ponto de partida para examinar ordenamento, antinomias e sucessão de normas. Kelsen permite investigar validade, produção normativa e eficácia sem reduzi-las a conceitos idênticos; sua acepção de validade não deve ser transportada mecanicamente para a convenção adotada aqui. Hart permite analisar reconhecimento institucional, regras secundárias e textura aberta; a abertura interpretativa não implica alteração automática de vigência. Raz é pertinente à individuação de normas e continuidade de sistemas. Há divergências substantivas entre essas tradições.

Gadamer permite investigar a historicidade da compreensão sem confundi-la com alteração material do texto. Müller fornece um contraponto à identificação direta entre texto e norma. A análise da linguagem deve incorporar ambiguidades, remissões, exceções, normas de competência e modalidades deônticas. Não se presume que toda norma seja adequadamente representável pela tríade obrigatório/proibido/permitido nem que lógica monotônica resolva conflitos dependentes de exceções e prioridades.

A literatura secundária consultada sobre positivismo e Kelsen [8–9] orienta essas distinções. As obras clássicas indicadas na bibliografia de investigação ainda requerem exame direto das edições e passagens pertinentes, especialmente para afirmações doutrinárias detalhadas.

### 3.1.1. Antecedentes jurídicos e divergências

Crisafulli, em Disposición (y norma), tradução espanhola de 2024 do texto de 1964 [13], especialmente §§ 1, 3 e 5, separa a formulação vinculada ao ato-fonte do conteúdo normativo objetivado no ordenamento. Isso precede diretamente a premissa do Projeto; não se identifica toda norma com disposição escrita. Alchourrón e Bulygin [14] diferenciam o ordenamento mutável dos sistemas sucessivos que o integram e discutem a indeterminação da derrogação de normas derivadas. Logo, a transição pode ter mais de um resultado logicamente compatível; atribuir um estado não é simples captura de fato bruto. A fonte deve distinguir atos, operações inferenciais e interpretações.

Kelsen explica validade mediante autorização normativa; Hart enfatiza regras secundárias e critérios de reconhecimento; Raz investiga individuação e continuidade do sistema; Bobbio analisa a estrutura do ordenamento. Esses programas não são idênticos. A teoria estruturante de Müller problematiza uma norma identificada de forma completa antes da concretização. A convenção adotada aqui é uma norma reconstruível e qualificável antes do caso, sem pretender esgotar a norma de decisão concreta. As obras de Kelsen, Hart, Raz, Bobbio e Müller não foram integralmente cotejadas nesta revisão; a caracterização é orientação de investigação apoiada em fontes secundárias [8–9] e no relatório de auditoria, não demonstração filológica nem citação literal. Suspende-se a atribuição específica de uma tese kelseniana sobre perda de validade da norma individual por desuso até cotejo da edição e passagem. A textura aberta de Hart diz respeito à indeterminação dos termos em casos, não estabelece por si mobilidade temporal. A historicidade gadameriana não modifica materialmente o documento.

### 3.2. Diplomática, Arquivística e Ciência da Informação

A tradição diplomática e o programa InterPARES [6] fornecem critérios para distinguir identidade, integridade e autenticidade de registros. Isso não implica que autenticidade seja propriedade exclusiva do suporte original ou que cópias e migrações não possam ser autênticas. Duranti, Cook e Briet permanecem interlocutores para examinar autenticidade, funções, contextos de produção e estatuto documental. A hipótese de que relações institucionais atualizadas favorecem uso normativo seguro pertence a este Projeto; não é atribuída literalmente a Briet ou Cook.

Preservar requer custódia, controle de alterações, descrição, acesso, verificação de fixidez, migração controlada e capacidade de reprodução, respeitando os requisitos de retenção aplicáveis. Uma cadeia de custódia ou prova de integridade não resolve a condição jurídica de uma disposição.

### 3.3. Normalização e representação computacional

Normas técnicas possuem ciclos de revisão, confirmação, emenda ou retirada, como mostram os procedimentos ISO/IEC [7]. Seu status editorial não é equivalente à obrigatoriedade jurídica: a incidência pode decorrer de contrato, ato regulatório ou incorporação por referência, com alcance definido pelo instrumento competente. Uma edição retirada pelo emissor pode continuar relevante a um contrato que a referencie de modo fixo, conforme o regime aplicável.

A representação de ciclos documentais em Akoma Ntoso [4], a proveniência em PROV-O [5] e os conceitos de tempo válido e de transação na literatura de bancos temporais [10] demonstram que há antecedentes técnicos importantes. Esses instrumentos fornecem estruturas de representação, não uma solução automática para interpretação e autoridade. A contribuição investigável é a integração de identidade, estado, interpretação, aplicação e evidência temporal em um mesmo método, não a invenção isolada dessas distinções ou tecnologias.

### 3.4. Estado da técnica e limites de originalidade

| Antecedente diretamente pertinente | Consequência para o Projeto |
|---|---|
| Grandi, Mandreoli e Tiberio (2005), resumo do artigo e metadados [15] | Quatro dimensões temporais e reconstrução de documentos multiversão já foram propostas e implementadas; bitemporalidade não é diferencial suficiente. |
| Palmirani, Ognibene e Cervone (2012), texto recuperado [16] | Ligações entre texto anotado, regras e ontologias já permitem navegação temporal e explicação; não se reivindica essa integração isolada. |
| Martim (2026, preprint v5), §§ 2–4 [17] | Modelo LRMoo com componentes, versões e eventos reificados; derivação de intervalos e distinção de tempo válido e transação. Constitui concorrente forte para reconstrução textual, não se deve confundir sua demonstração com resolução de toda aplicabilidade. |
| LegalRuleML 1.0 (2021), §§ 2.2, 4.4, 5.5 [18] | Representa regras derrotáveis, interpretações alternativas, autoridade, fontes, jurisdição e dimensões temporais. M2 deve contemplar todos esses elementos. |
| Doyle (1979), resumo [19] | Manutenção das razões de crenças e revisão de dependências são mecanismos conhecidos. |
| Governatori e Rotolo (2010), resumo [20] | Lógica derrotável temporal com duas linhas temporais para ab-rogação e anulação; não basta acrescentar datas a textos. |
| Kuhn et al. (2016), resumo institucional [21] | Publicação e verificação de afirmações com proveniência por nanopublicações; não se reivindica a individualização de afirmações como inédita. |

Consulta exploratória em 25/12/2026: leitura de trechos em HTML, especificação, resumos e metadados; não revisão sistemática nem comparação de implementações. Para obras não lidas integralmente, restringem-se atribuições ao conteúdo disponível. A hipótese da seção 1.2 é adotada após esse confronto preliminar, não como conclusão original comprovada. A distinção entre manutenção incremental e reavaliação integral deve ser testada também contra concorrente que já implemente manutenção de dependências. A ausência de diferencial substantivo é resultado aceitável.

## 4. Dinâmica normativa e regimes temporais

### 4.1. Eventos e relações

Não reduzir o ciclo de vida a uma cadeia linear de versões nem a um único rótulo vigente/revogado. Entre os fenômenos a investigar:

| Fenômeno | Consequência possível (dependente do regime) |
|---|---|
| Aprovação, promulgação e publicação | Marcos distintos de produção, autenticação ou publicidade |
| Vacatio e entrada em vigor | Redação publicada com vigência diferida, inclusive por dispositivo |
| Alteração, emenda, errata e republicação | Nova redação ou correção identificável, com efeitos temporais próprios |
| Revogação total ou parcial | Cessação de vigência do alvo no alcance definido; não apagamento da fonte |
| Revogação tácita e antinomia | Exame de incompatibilidade, disciplina integral, hierarquia, competência, especialidade e regras do regime |
| Suspensão, caducidade, expiração | Interrupção ou cessação conforme fundamento e alcance; não necessariamente revogação |
| Invalidação, não recepção e controle de constitucionalidade | Consequências distintas de revogação; considerar autoridade, dispositivo decisório e efeitos |
| Retroatividade e ultratividade | Deslocamento do alcance temporal dos efeitos ou da aplicação em relação à vigência |
| Repristinação e efeitos restauradores | Eventual restabelecimento segundo fundamento específico, não regra geral |
| Mudança interpretativa e transição | Alteração do entendimento aplicável sem alteração textual ou necessária perda de vigência |

No Direito brasileiro, a LINDB, arts. 1º e 2º [1], oferece exemplos de correção, entrada em vigor, revogação e não restauração automática da lei revogada; arts. 6º, 23 e 24 evidenciam proteção intertemporal e, em situações determinadas, tratamento da mudança de orientação. A Lei nº 9.868/1999, arts. 27 e 28 [3], exemplifica modulação dos efeitos do controle de constitucionalidade e técnicas decisórias que não exigem redução textual. Esses dispositivos não autorizam classificar toda decisão interpretativa como alteração formal de vigência.

### 4.2. Consolidação: duas operações diferentes

A consolidação informativa ou editorial é uma representação derivada, datada e reconciliável com fontes. No EUR-Lex, textos consolidados não possuem efeito jurídico próprio [11]. Contudo, uma consolidação instituída por ato competente pode ser juridicamente constitutiva: a LC nº 95/1998, art. 13, § 1º [2], prevê integração em diploma legal com revogação formal dos diplomas incorporados, preservando a continuidade normativa pretendida. Não confundir esses casos. O novo ato constitutivo também é um artefato histórico preservável, com relações explícitas aos antecedentes.

### 4.3. Dimensões temporais

Para cada evento ou afirmação distinguir, quando pertinentes: data do ato ou decisão; publicação ou comunicação; entrada e cessação de vigência; intervalo de efeitos; tempo dos fatos; tempo do registro; data de conhecimento ou disponibilização de evidência. Uma decisão pode ser registrada tardiamente; o conhecimento institucional não é necessariamente igual ao timestamp de um banco.

O **tempo válido** representa quando a afirmação é considerada verdadeira na realidade modelada; o **tempo de transação** registra quando a afirmação integra o estado de conhecimento do sistema. A bitemporalidade é o núcleo mínimo para reconstituir estados registrados, não substitui as demais datas jurídicas. Intervalos devem indicar granularidade, convenção de limites, calendário, fuso quando relevante, incerteza e distinção entre fim desconhecido e ausência de termo final previsto.

## 5. Esboço de modelo formal (proposta, não axiomatização concluída)

Sejam W uma família documental, V uma redação, M uma manifestação, U uma unidade dispositiva, N uma norma interpretada, J um regime institucional, C um contexto de aplicação e E uma evidência ou evento. Identificadores distintos permitem relações muitos-para-muitos entre V, U e N.

Representar uma afirmação de estado como:

```text
A = (id, alvo, predicado, valor, regime, âmbito,
     intervalo_valido, intervalo_transacao,
     fonte, autoridade, justificativa, qualificacao_epistemica)
```

O alvo pode ser ato, redação, dispositivo ou norma interpretada, conforme o predicado. A qualificação epistêmica distingue registro diretamente documentado, inferência sustentada, controvérsia, informação insuficiente e refutação. Esses qualificadores não são estados jurídicos como revogação.

Definir consulta S(alvo, J, C, t_v, t_r) como o conjunto de afirmações relevantes ao contexto, cujo intervalo válido abrange t_v e cujo intervalo de transação abrange t_r. Não exigir resultado unitário: conflitos e lacunas devem ser representados. Uma função de seleção, se empregada, precisa explicitar regras, autoridade e justificativa; não pode decidir controvérsia exclusivamente pela ordem de registro.

A aplicabilidade App(N, J, C, t_f, t_d, t_r) deve considerar o tempo dos fatos t_f, o da decisão t_d, o conhecimento registrado t_r e o regime intertemporal. Não se infere App apenas de S nem se presume que a não vigência impeça toda aplicação. Nem a mudança de interpretação é necessariamente uma mudança na vigência.

### 5.0. Vocabulário e regras mínimas de anotação

Cada afirmação A conserva identificador, alvo, predicado, valor, regime, âmbito, intervalos, fonte, autoridade, autor da afirmação, registrador, justificativa, qualificação epistêmica e vínculos de dependência. Valor jurídico e qualificação epistêmica são campos distintos. Os predicados abaixo são convenções operacionais; não se presume mapeamento automático de expressões legais.

| Predicado | Domínio | Valores / contradomínio | Restrição |
|---|---|---|---|
| possuiRedacao | W | V | versão inequívoca |
| manifesta | M | V | critério de equivalência declarado |
| veiculaDisposicao | V | U | identificador estrutural persistente |
| fundamentaNorma | U (ou conjunto U) | N, interpretação I | fonte, contexto e autor |
| validade | ato, U ou N | reconhecida, invalidada, controvertida, indeterminada | fundamento e regime; não inferir de vigência |
| vigencia | U ou N | vacatio, vigente, suspensa, cessada, indeterminada | alvo e intervalo; cessação com motivo específico |
| eficaciaJuridica | U ou N | apta, condicionada, suspensa, indeterminada | efeito específico |
| eficaciaSocial | N | medida e população, indeterminada | dados empíricos |
| aplicabilidade | N × C | aplicável, inaplicável, controvertida, indeterminada | fatos, tempo, regra intertemporal |
| revoga / altera / suspende / invalida / restaura | evento competente | ato, U, N | alcance total/parcial, fonte, efeito temporal |
| interpretação | U, N | I | múltiplas leituras, contexto e autoria |
| afirma / autoridadeDe | agente | A ou decisão / competência | não equiparar intérprete e órgão competente |
| fundamentadoPor | A | evidência E ou A | dependência explicitada |
| retifica / substitui | A posterior | A anterior | preservação do intervalo de transação e evidência |
| qualificação | A | documentada, inferida, controvertida, insuficiente, refutada | categoria epistêmica, nunca estado jurídico |

Todo predicado temporal é acompanhado por intervalo válido e de registro, ou marca de desconhecimento/inaplicabilidade. Consulta sem evidência suficiente retorna indeterminação; estados concorrentes retornam o conjunto e suas razões. Retificação não invalida automaticamente toda norma relacionada: a reavaliação alcança afirmações com dependência relevante. A escolha de autoridade não se reduz a preferência pelo registro mais recente. A anotação deve distinguir a vigência do dispositivo e o alcance de uma interpretação (por exemplo, declaração parcial sem redução textual). Testes conceituais: vacatio → vigência não iniciada; suspensão somente de eficácia → vigência pode permanecer; revogação → vigência cessada, sem inferir inaplicabilidade a fatos anteriores. Invalidade de origem e revogação são eventos distintos.

### 5.1. Invariantes de projeto

1. Cada redação fixada conserva identidade histórica; correções ou mudanças autorizadas geram relações com a fonte, não uma substituição silenciosa.
2. Afirmações de estado referem-se a alvos identificados, contextos, tempos e evidências; classificação física ou timestamp isolado não é fundamento suficiente.
3. Uma correção do registro deve preservar a possibilidade de reconstruir o que o sistema registrava anteriormente.
4. Uma projeção consolidada declara data, cobertura, fontes, natureza informativa ou constitutiva e limitações.
5. Incerteza, ausência de fonte e conflito não podem ser convertidos automaticamente em vigência ou revogação.

### 5.2. Exemplo bitemporal hipotético

Uma disposição D foi publicada em 1º de janeiro do ano X e entrou em vigor em 1º de fevereiro. Ato competente publicado em 1º de abril revogou D com efeito a partir de 15 de abril; o repositório registrou a revogação somente em 1º de maio. Uma regra transitória prevê a aplicação de D a fatos ocorridos antes de 15 de abril.

| Consulta | Resultado esperado |
|---|---|
| Estado de D em 20/04, conforme registro de 25/04 | Vigente segundo o registro disponível (desatualizado); não conclusão sobre o estado jurídico real |
| Estado de D em 20/04, conforme registro de 02/05 | Revogada desde 15/04, de acordo com o ato incorporado |
| Decisão em 10/05 sobre fato de 10/04 | D pode ser aplicável por força da transição, apesar de revogada na data da decisão |

Os bytes do documento originário não mudam. O exemplo é demonstrativo da distinção lógica entre consultas, não experimento nem caso jurisprudencial real. Se a revogação fosse controvertida ou o registro não cobrisse o período, a saída deveria indicar indeterminação e fontes concorrentes.

### 5.3. Estudo de caso brasileiro: revogação parcial da CLT

A Lei nº 13.467, de 13/07/2017, publicada no DOU de 14/07/2017, revogou dispositivos individualizados da CLT no art. 5º, I, incluindo art. 384 (alínea i) e art. 58, § 3º (alínea a); o art. 6º estabeleceu vacância de 120 dias [22]. Pela regra de contagem da LC nº 95/1998, art. 8º, § 1º, introduzida pela LC nº 107/2001 [23], a entrada em vigor ocorreu em 11/11/2017. O alvo é cada dispositivo, não a CLT inteira. Para art. 58, caput, a consulta sobre revogação específica pelo art. 5º, I, é negativa; isso não significa redação inalterada ou prova de vigência geral. O estudo não decide litígios trabalhistas nem infere automaticamente aplicabilidade a contratos anteriores. O Tema 23 do TST trata da aplicação imediata da reforma a fatos geradores posteriores em contratos em curso; exige consulta à decisão e seus limites para casos concretos, fora da execução funcional.

Protocolo funcional (expectativas derivadas da fonte, definidas antes de executar): (T1) art. 384 em 10/11/2017, conhecido o ato: ainda não atingido pela revogação; (T2) em 11/11/2017: revogado; (T3) art. 58 §3 em 12/11/2017: revogado; (T4) art. 58 caput: não atingido por essa revogação específica; (T5) consulta histórica com registro simulado anterior à captura do ato: indeterminado por ausência da evidência, não vigência presumida; (T6) consulta após captura com tempo válido retroativo: revogado. (T7) alvo não inventariado: indeterminado. (T8) consulta sobre aplicabilidade: indeterminada sem fatos e regra intertemporal. Datas de transação simuladas não são datas jurídicas reais. O artefato executável e os resultados estão no diretório de evidências da revisão 0.3.0. O ensaio verifica fronteira temporal, granularidade e ausência de informação; não é comparação M2/M3 nem validação externa de todo o modelo.

## 6. Arquitetura documental e governança da informação

Propõe-se separar repositório de artefatos e manifestações preservadas; catálogo de identidades e relações; registro temporal de eventos e afirmações; camada interpretativa e evidencial; mecanismo de projeção e consulta; e governança de autorização, auditoria e revisão. Essas funções podem residir no mesmo sistema, desde que não sejam confundidas.

Campos mínimos: identificador persistente; versão e unidade alvo; emissor e autoridade; jurisdição, âmbito material, pessoal e territorial; tipo de evento; origem e referência recuperável; datas e intervalos relevantes; vínculo com atos anteriores e posteriores; responsável pelo registro; estado da verificação; integridade técnica e histórico de correções. O conjunto é extensível e não constitui esquema de dados final.

Hashes apoiam comparação de bytes, mas não atestam autoria, competência, completude semântica ou vigência. Assinaturas digitais exigem verificação da cadeia de confiança e contexto; não asseguram por si sós autoridade normativa atual. Git é útil para versionamento, mas referências podem ser alteradas e objetos podem deixar de estar disponíveis; commits não são atos de aprovação. Logs de acréscimo, controle de acesso, cópias de preservação, auditoria, migração e políticas de recuperação complementam os mecanismos técnicos. Preservação deve observar restrições legais de acesso, retenção e proteção de dados.

A consolidação informativa deve ser reproduzível em relação à versão das fontes e do algoritmo, com rastreio de cada alteração, inclusive conflitos não resolvidos. Referências a outras normas podem ser estáticas ou dinâmicas conforme seu instrumento de incorporação; a atualização editorial de uma referência não deve substituir decisão jurídica.

### 6.1. Inteligência artificial

IA pode auxiliar extração de eventos, classificação, detecção de divergências, pesquisa, alinhamento de dispositivos e geração de hipóteses de antinomias. Sua saída não é fonte primária de vigência. Respostas devem informar regime, data de referência, fontes, cobertura, distinção entre texto e inferência e incertezas. Casos de impacto relevante, revogação tácita e interpretação controversa exigem revisão qualificada. Avaliar erros de omissão, atribuição, temporalidade e citações, não apenas fluência.

## 7. Riscos, hipóteses e programa de validação

Os riscos da formulação originária são preservados e ampliados: anacronismo operacional; apagamento por sobrescrita; confusão entre autenticidade e vigência; invisibilidade de mudanças tácitas e interpretativas; falsa atualidade de projeções desatualizadas; falsa certeza derivada de lacunas; confusão entre status editorial e força vinculante; e perda de granularidade por dispositivo. Sua frequência e gravidade em ambientes reais não estão demonstradas neste documento.

### 7.1. Proposições e hipótese investigável

P1 (premissa lógica): identidade da redação não implica invariância das demais camadas. P2 (proposição arquitetônica): a representação deve distinguir objetos, âmbito, regime e temporalidade quando esses atributos alterarem respostas. Ambas são critérios de desenho, não descobertas inéditas. H, na seção 1.2, propõe benefício mensurável de reavaliação seletiva perante o concorrente avançado; a redução de erros ou de custo é contingente, sujeita a teste. Uma implementação com dependências incompletas pode propagar informação obsoleta; a reconstrução integral pode ser mais robusta. Se ambas produzem as mesmas respostas com os mesmos recursos e a manutenção incremental não apresenta benefício de custo, não se sustenta a vantagem proposta.

### 7.2. Método, protocolo e condições de refutação

Comparadores: M0, arquivo estático, apenas diagnóstico; M1, versões lineares com atos modificadores e datas; M2, arquitetura avançada com componentes, eventos, temporalidade válida e de registro, interpretações múltiplas, autoridade, jurisdição, proveniência, fontes e justificações acessíveis, com reconstrução integral e possibilidade de consulta das versões anteriores; M3, mesma base e recursos de M2, acrescidos de implementação de dependências explícitas e reavaliação seletiva. Incluir um M2+ com mecanismo de manutenção de justificações já disponível, se pertinente; não limitar artificialmente a melhor solução existente. Comparação principal M2/M2+ versus M3; ablação do mecanismo, sem privar o concorrente de dados. A capacidade de armazenar uma estrutura específica não é desfecho de superioridade.

Unidade de análise: resposta a consulta previamente fixada sobre alvo, regime, tempo dos fatos, tempo da decisão e conhecimento disponível. Corpus brasileiro estratificado por revogação parcial, errata, vacatio, invalidação/modulação, divergência interpretativa, atualização tardia e controle sem alteração. Dois avaliadores qualificados independentes anotam resposta, fonte, escopo e incerteza; discrepâncias são adjudicadas por terceiro ou mantidas como conjunto admissível. Não usar a implementação avaliada para definir o gabarito. Mesmos dados, orçamento de consulta, ambiente, regras e acesso a especialistas nos modelos.

Desfecho primário: proporção de respostas incorretas em consultas pareadas, incluindo erro de vigência, de alcance, de aplicação ou de certeza indevida. Abstenção é correta quando evidência insuficiente/controvérsia não resolvível; caso contrário, é erro ou omissão separadamente reportada. Desfechos secundários: qualidade da fundamentação na saída, tempo e recursos de atualização, custo de manutenção, completude e concordância. O teste não pontua estruturas internas exclusivas. Intervalos de confiança pareados e análise por estrato; dependência de consultas da mesma família requer agrupamento. Antes de comparar, realizar piloto separado (não integrante da avaliação) para estimar frequência de pares discordantes e variabilidade de custo, definir margem de relevância prática com especialistas e dimensionar amostra para poder de 80%, nível bilateral 5%, com correção por agrupamento. Não se fixa arbitrariamente 20%: a margem e o tamanho finais dependem do piloto e devem ser registrados antes da avaliação. Hipótese de ganho não corroborada se o intervalo compatível com a diferença não excluir ausência de benefício relevante ou se a exatidão piorar além da margem de não inferioridade definida previamente; resultados inconclusivos não equivalem a prova de equivalência. Se M2+ igualar M3 em exatidão e custo, retirar reivindicação diferencial. Não houve piloto comparativo, amostragem ou avaliação independente nesta revisão.

O ensaio funcional da seção 5.3 tem protocolo determinístico e amostra de oito verificações, sem inferência estatística. São necessárias novas contraprovas sobre errata de lei em vigor, modulação, interpretação conforme e suspensão de eficácia. O exemplo hipotético bitemporal anterior permanece para explicar o conceito. Não confundir verificação de código com correção jurídica universal.

### 7.3. Limites e questões abertas

O modelo não elimina indeterminação semântica, divergências doutrinárias, conflitos de jurisdição, ausência documental ou limites de acesso. O registro pode reproduzir informação errada com perfeita integridade. Não há garantia de completude em um ordenamento aberto; nenhuma consulta deve apresentar ausência de evidência como prova conclusiva de inexistência.

Investigar critérios de individuação de normas, equivalência entre redações e manifestações, tratamento de normas dinâmicas ou não escritas, extensão para contextos contratuais e transnacionais, coexistência de interpretações, semântica de exceções e prioridades, custos de preservação e validação. A originalidade da integração precisa ser confrontada com literatura sobre informática jurídica temporal, gestão de versões e preservação digital. Não se reivindica prioridade científica nem implementação validada.

## 8. Síntese e princípio orientador

O texto fixado é testemunho de uma redação histórica; a vigência e os demais atributos normativos dependem de relações e eventos reconhecidos em determinados contextos. Preservar a fonte e reconstruir o estado são tarefas complementares, mas diferentes. A mutabilidade do Direito não exige adulteração retrospectiva do documento, assim como sua preservação não obriga a aplicar indistintamente regras passadas.

**Preservar a identidade documental do passado, representar a mobilidade normativa do presente e possibilitar a reconstrução fundamentada de ambos em diferentes temporalidades.**

## 9. Referências e nível de conferência

Referências eletrônicas consultadas em 25 dez. 2026, nesta revisão ou na elaboração da redação antecedente 0.2.0. A consulta foi seletiva; nem todas as referências anteriores foram novamente examinadas. A análise não é revisão sistemática ou auditoria integral de vigência. Onde só houve acesso a resumo, metadados ou trecho, essa limitação é expressa.

1. BRASIL. Decreto-Lei nº 4.657, de 4 de setembro de 1942. Lei de Introdução às Normas do Direito Brasileiro. Arts. 1º, 2º, 6º, 23 e 24. [Texto compilado oficial](https://www.planalto.gov.br/ccivil_03/decreto-lei/del4657compilado.htm).
2. BRASIL. Lei Complementar nº 95, de 26 de fevereiro de 1998. Especialmente arts. 13 e 14. [Texto compilado oficial](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp95compilado.htm).
3. BRASIL. Lei nº 9.868, de 10 de novembro de 1999. Arts. 27 e 28. [Texto oficial](https://www.planalto.gov.br/ccivil_03/leis/l9868.htm).
4. OASIS. Akoma Ntoso Version 1.0. Part 1: XML Vocabulary. OASIS Standard, 2018. [Especificação](https://docs.oasis-open.org/legaldocml/akn-core/v1.0/os/part1-vocabulary/akn-core-v1.0-os-part1-vocabulary.html).
5. W3C. PROV-O: The PROV Ontology. W3C Recommendation, 30 abr. 2013. [Especificação](https://www.w3.org/TR/prov-o/).
6. INTERPARES 2 PROJECT. Glossary. Atualizado em 1 abr. 2025, segundo a folha inicial da edição consultada. [Glossário](https://www.interpares.org/display_file/ip2_glossary.pdf). Consulta à representação textual disponível; inspeção visual da página solicitada indisponível.
7. ISO/IEC. Directives, Part 1: Procedures for the technical work. 21. ed., 2026 (V01/2026). [Versão disponibilizada pelo emissor](https://www.iso.org/sites/directives/current/consolidated/). Complementarmente: [ISO House Style](https://www.iso.org/ISO-house-style.html). Sem auditoria de edições ABNT específicas.
8. GREEN, Leslie; ADAMS, Thomas. Legal Positivism. Stanford Encyclopedia of Philosophy, revisão substantiva de 10 out. 2025. [Verbete](https://plato.stanford.edu/entries/legal-positivism/). Fonte secundária.
9. MARMOR, Andrei. The Pure Theory of Law. Stanford Encyclopedia of Philosophy, revisão substantiva de 13 mar. 2026. [Verbete](https://plato.stanford.edu/entries/lawphil-theory/). Fonte secundária.
10. JENSEN, Christian S.; DYRESON, Curtis E. (ed.) et al. The Consensus Glossary of Temporal Database Concepts — February 1998 Version. In: ETZION, O.; JAJODIA, S.; SRIPADA, S. (ed.). Temporal Databases: Research and Practice. LNCS 1399, Springer, 1998, p. 367–405. [Texto](https://www2.cs.arizona.edu/~rts/pubs/LNCS1399.pdf).
11. UNIÃO EUROPEIA. EUR-Lex. [Consolidated texts](https://eur-lex.europa.eu/collection/eu-law/consleg.html?locale=en).

12. IFLA Study Group on the Functional Requirements for Bibliographic Records. Functional Requirements for Bibliographic Records: Final Report. München: K. G. Saur, 1998. [Catálogo](https://www.loc.gov/item/2001433363/); [edição](https://doi.org/10.1515/9783110962451). Metadados.
13. CRISAFULLI, Vezio. Disposición (y norma). Tradução espanhola, ReDCE, n. 42, 2024 (original de 1964), especialmente §§ 1, 3, 5. [Texto](https://www.ugr.es/~redce/REDCE42/articulos/07_Crisafulli.htm).
14. ALCHOURRÓN, Carlos E.; BULYGIN, Eugenio. Sobre el concepto de orden jurídico. Crítica, v. 8, n. 23, p. 3–23, 1976. [DOI](https://doi.org/10.22201/iifs.18704905e.1976.186). Resumo e trechos recuperados.
15. GRANDI, Fabio; MANDREOLI, Federica; TIBERIO, Paolo. Temporal modelling and management of normative documents in XML format. Data & Knowledge Engineering, v. 54, n. 3, p. 327–354, 2005. [Resumo](https://www.sciencedirect.com/science/article/abs/pii/S0169023X04002150).
16. PALMIRANI, Monica; OGNIBENE, Tommaso; CERVONE, Luca. Legal Rules, Text and Ontologies Over Time. CEUR Workshop Proceedings, v. 874, 2012. [Texto](https://ceur-ws.org/Vol-874/paper7.pdf). Trecho recuperado, não leitura integral.
17. MARTIM, Hudson de. Modeling the Diachronic Evolution of Legal Norms: An LRMoo-Based, Component-Level, Event-Centric Approach to Legal Knowledge Graphs. arXiv:2506.07853v5, 5 jun. 2026. [Preprint, §§ 2–4](https://arxiv.org/html/2506.07853v5).
18. OASIS. LegalRuleML Core Specification Version 1.0. OASIS Standard, 30 ago. 2021. [Especificação](https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/legalruleml-core-spec-v1.0.html), §§ 2.2, 4.4, 5.5.
19. DOYLE, Jon. A truth maintenance system. Artificial Intelligence, 1979. [DOI e resumo](https://doi.org/10.1016/0004-3702(79)90008-0).
20. GOVERNATORI, Guido; ROTOLO, Antonino. Changing legal systems: legal abrogations and annulments in Defeasible Logic. Logic Journal of the IGPL, v. 18, n. 1, p. 157–194, 2010 (publicado online em 24 dez. 2009). [DOI e resumo](https://doi.org/10.1093/jigpal/jzp075).
21. KUHN, Tobias et al. Decentralized provenance-aware publishing with nanopublications. PeerJ Computer Science, v. 2, e78, 2016. [DOI](https://doi.org/10.7717/peerj-cs.78); [resumo institucional](https://research.vu.nl/en/publications/decentralized-provenance-aware-publishing-with-nanopublications/).
22. BRASIL. Lei nº 13.467, de 13 de julho de 2017, arts. 5º e 6º. [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13467.htm); [publicação no DOU de 14/07/2017, Câmara](https://www2.camara.leg.br/legin/fed/lei/2017/lei-13467-13-julho-2017-785204-norma-pl.html).
23. BRASIL. Lei Complementar nº 107, de 26 de abril de 2001, art. 1º (alteração da LC 95, art. 8º, § 1º). [Planalto](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp107.htm).

### Bibliografia de investigação a conferir em fontes primárias

Mantêm-se os seguintes autores e obras ou linhas de pesquisa da formulação inicial, sem alegar exame direto de edições específicas nesta revisão: Norberto Bobbio, Teoria do ordenamento jurídico; Hans Kelsen, Teoria pura do direito; H. L. A. Hart, O conceito de direito; Joseph Raz, The Concept of a Legal System; Hans-Georg Gadamer, Verdade e método; Friedrich Müller, teoria estruturante do Direito; Luciana Duranti, Diplomática contemporânea e preservação de documentos digitais; Terry Cook, teoria e história arquivísticas; Suzanne Briet, Qu'est-ce que la documentation?. A investigação subsequente deverá verificar edições, passagens, traduções e divergências.

## Apêndice — Relação com a revisão antecedente

O histórico das correções, a matriz dos achados e as evidências do ensaio funcional constam dos documentos auxiliares da revisão 0.3.0 e do REC. A condição documental desta redação é externa. A aprovação de uma política de governança não constitui reconhecimento desta formulação científica.

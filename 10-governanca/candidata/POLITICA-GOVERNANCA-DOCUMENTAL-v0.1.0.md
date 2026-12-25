# Política de governança documental do Projeto

## 1. Objeto e alcance

Organizar a produção e a preservação dos documentos do Projeto Texto Fixo, Vigência Móvel, aplicando a distinção entre identidade textual e condição normativa à própria governança. Esta política é proposta para aprovação do responsável; o depósito em GitHub não constitui sua entrada em vigor.

São normativos internos os documentos que estabelecem comandos, competências, procedimentos ou critérios obrigatórios de atuação do Projeto. Fontes científicas, hipóteses, estudos, bibliografia e protótipos não se tornam normas por terem sido publicados ou considerados canônicos como referências.

## 2. Autoridade e precedência

A aprovação, alteração, suspensão e cessação de vigência das normas internas competem ao responsável do Projeto, respeitadas as regras superiores da plataforma. A IA pode propor textos, avaliar impactos, organizar registros e executar operações expressamente autorizadas; não pode presumir aprovação nem declarar vigência por iniciativa própria.

As instruções aprovadas regem a atuação da IA no âmbito das regras superiores. Uma política ou procedimento posterior não modifica tacitamente a missão nem prevalece contra as instruções sem revisão expressa destas.

## 3. Arquitetura física

Cada coleção de documentos normativos contém exatamente as subpastas de classificação primária:

- `candidata/`: propostas e versões em revisão, sem vigência por essa condição.
- `vigente/`: textos aprovados que integram a projeção normativa atual.
- `histórico/`: versões substituídas, revogadas, encerradas ou propostas retiradas, com classificação explicitada no registro.

O repositório não deve receber coleções temáticas sem necessidade documental demonstrada. Como o Git não versiona diretórios vazios, admite-se marcador técnico vazio exclusivamente para manter as subpastas obrigatórias, removível quando o diretório contiver documento real.

A classificação física é projeção do estado registrado; não substitui o ato competente. Um documento aprovado com eficácia diferida, suspenso ou sob regime de transição requer indicação explícita da condição no registro, sem ser aplicado como vigente quando não o for.

## 4. Identificação e preservação

Atribuir identificador persistente a cada família normativa; cada redação recebe versão inequívoca. O identificador, versão, caminho, hash/blob Git e referência de proveniência são registrados externamente. A aprovação fixa a redação identificada; não se altera o texto aprovado para acrescentar metadados de estado, corrigir erro ou sinalizar revogação. Uma errata ou revisão é registrada como ato ou versão distinta, com vínculo ao artefato de origem.

A transferência de um arquivo entre subpastas conserva seus bytes. O histórico Git, referências a commits e hashes sustentam rastreabilidade, mas não substituem a decisão de aprovação nem provam, isoladamente, autenticidade jurídica.

## 5. Registro de estado e temporalidade

Manter registro cronológico de eventos normativos, distinguindo a data de ocorrência/efeito (tempo válido) da data de registro (tempo de transação). Registrar, conforme aplicável: identificador e versão, estado anterior e posterior, decisão/autoridade, data de aprovação, início e fim de vigência, condições ou âmbito de aplicação, motivo, vínculo à versão antecedente e sucessora, caminho e identificador do conteúdo. Datas desconhecidas são declaradas desconhecidas, nunca inferidas de timestamps de commits.

Registrar correções como novos eventos vinculados ao evento anterior. Não apagar retroativamente eventos registrados. Se a decisão produzir efeitos retroativos, diferidos, suspensivos ou ultrativos, distinguir explicitamente data da decisão, intervalo de vigência e intervalo de efeitos. A consulta deve poder responder tanto o estado aplicável em determinada data quanto o estado conhecido pelo Projeto em determinada data de registro.

## 6. Fluxo documental

1. Elaborar e identificar a proposta em candidata, registrando problema, justificativa e versão.
2. Revisar escopo, compatibilidade, coerência temporal, referências e impactos.
3. Obter aprovação expressa da redação identificada e determinar sua condição temporal. Sem aprovação, a proposta permanece candidata.
4. Registrar a decisão e, quando aplicável, projetar o texto em vigente; arquivar a versão substituída em histórico sem alterar o conteúdo. Fazer as alterações correlatas do registro e dos índices no mesmo commit sempre que possível.
5. Para nova revisão, criar versão distinta em candidata; conservar a anterior enquanto vigente.
6. Em suspensão, revogação, rejeição ou retirada, registrar o evento e atualizar a projeção física sem apagar o passado.

## 7. Controle de qualidade, publicidade e reconciliação

Antes de publicar, verificar autorização, destino exclusivo, integridade do conteúdo, consistência entre estado e caminho, ausência de documentos conflitantes sem tratamento, links, referências e exposição de dados. Não reescrever o histórico da branch principal nem usar force push para encobrir alterações. Em divergência entre localização e decisão registrada, sinalizar a inconsistência, suspender aplicação automática do texto duvidoso e promover correção autorizada.

O registro de estado não é licença para inventar fatos. A publicação no repositório público não autoriza divulgação de informações confidenciais. Manter o README como índice e o CHANGELOG como registro de evolução do acervo; nenhum deles substitui o registro de decisões normativas.

## 8. Revisão da própria política

Esta política somente adquire vigência com aprovação expressa. Sua revisão seguirá os mecanismos de fixação textual e mudança externa de estado aqui propostos, quando adotados.

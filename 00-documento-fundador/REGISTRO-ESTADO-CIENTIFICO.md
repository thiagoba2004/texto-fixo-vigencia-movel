# Registro de Estado Científico — REC

Fundamento: TFVM-PGAC 0.1.0, arts. 7 a 14 e 18, aprovada no evento E-0008 do [registro normativo](../10-governanca/REGISTRO-ESTADO-NORMATIVO.md). Fonte de eventos: este registro em Markdown; projeção é derivada. Intervalos [início, fim) quando determináveis; datas na granularidade de dia America/Bahia, horas desconhecidas. A ordem explícita é evidencial, não inferida do número. Registro técnico aferível pelo commit; não se confunde com data de decisão. Fim não conhecido não significa vigência perpétua. N/A = inaplicável; ND = desconhecido. Lançamentos são retrospectivos quando indicados. A ausência de referência atual não significa rejeição da fonte.

## Eventos

### C-0001
- grupo_transicao_id: N/A; familia_id: TFVM-FUND; versao: origem (sem versão numérica atribuída à fonte); tipo_evento: identificação inicial de fonte; escopo: formulação fundadora.
- estado_anterior: ND; estado_resultante: fonte-originária (proveniência, não reconhecimento); condição de auditoria: parecer emitido, pendências registradas (AUD-001 a 021).
- decisão: identificação documental retrospectiva; autoridade: responsável pela constituição do acervo; motivo: preservação da fonte; evidência_id: EV-FUND-01; evidencia_ref: [transcrição fixada](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/0969cffa55dff1f21223b714dfa99ddae6d2b80d/00-documento-fundador/TEXTO-FIXO-VIGENCIA-MOVEL.md); qualificacao: documento Git e relato de auditoria; data_decisao: ND para reconhecimento (não ocorreu).
- tempo_valido_inicio: 25/12/2026, data conhecida de constituição documental; tempo_valido_fim: N/A (proveniência); tempo_registro: 25/12/2026, inserção retrospectiva na implementação; granularidade: dia; fuso: America/Bahia; ordem_intradiaria: anterior ao depósito 0.2.0.
- antecedente: DOCX originário; sucessora: N/A para proveniência; retifica_evento: N/A; caminho: `TEXTO-FIXO-VIGENCIA-MOVEL.md`; commit_ref: 0969cffa55dff1f21223b714dfa99ddae6d2b80d; blob_git: 17a65c06d9ede38857688ffc06bfd48d33137108; sha256: 86881082b0c52b9cce086b84e3bd8c75a2194d6a077f10ef91391fe3309f478e; formato: Markdown; tamanho: 8113 bytes (API); registrador: ChatGPT; observacoes: sem reconhecimento retroativo; DOCX não publicado.

### C-0002
- grupo_transicao_id: N/A; familia_id: TFVM-FUND; versao: 0.2.0; tipo_evento: elaboração e depósito; escopo: revisão da formulação fundadora.
- estado_anterior: não depositada; estado_resultante: candidata; condição de auditoria: parecer emitido com pendências, não aprovada (relatórios 1 e 2).
- decisão: autorização de elaboração e depósito, não reconhecimento; autoridade: responsável do Projeto; motivo: aperfeiçoar a formulação; evidencia_id: EV-FUND-02; evidencia_ref: [commit do depósito](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/commit/3c375b2dda0266a2e13f217d1f93f6240ee6e73e); qualificacao: depósito verificável e manifestação registrada no Projeto; data_decisao: 25/12/2026, hora ND.
- tempo_valido_inicio: depósito em 25/12/2026; tempo_valido_fim: aberto até depósito da 0.3.0, conforme decisão posterior; tempo_registro: 25/12/2026, retrospectivo; granularidade: dia; fuso: America/Bahia; ordem_intradiaria: depois de C-0001, antes de C-0003.
- antecedente: fonte originária; sucessora: 0.3.0 ainda não depositada; retifica_evento: N/A; caminho: `candidata/TEXTO-FIXO-VIGENCIA-MOVEL-v0.2.0-candidata.md`; commit_ref: 3c375b2dda0266a2e13f217d1f93f6240ee6e73e; blob_git: c919e6126814992cc0f00768af3129734c3a204b; sha256: 5b05103877d79528d00c15214d666b0e2b191d3567392f0b27f73c0594bc7924 (relatório nº 2); formato: Markdown; tamanho: 33976 bytes (API); registrador: ChatGPT; observacoes: texto fixado contém marca histórica de candidata; preservar.

### C-0003
- grupo_transicao_id: N/A (decisão condicional, não transição realizada); familia_id: TFVM-FUND; versao: 0.2.0 e futura 0.3.0; tipo_evento: decisão de revisão da classificação condicionada a depósito; escopo: família fundadora.
- estado_anterior: 0.2.0 candidata; estado_resultante: 0.2.0 candidata até depósito; 0.3.0 ainda não depositada; condição de auditoria: 0.2.0 com parecer e pendências; 0.3.0 não examinada.
- decisão: “Quando a v0.3.0 for depositada, a v0.2.0 passa a histórica.” Autorização da revisão e depósito, sem reconhecimento; autoridade: responsável; motivo: sucessão de candidatas; evidencia_id: EV-PGAC-01; evidencia_ref: [registro normativo](../10-governanca/REGISTRO-ESTADO-NORMATIVO.md) (evento E-0008); qualificacao: extrato declaratório, conversa privada; data_decisao: 25/12/2026, hora ND.
- tempo_valido_inicio: condição futura ainda não satisfeita; tempo_valido_fim: N/A; tempo_registro: 25/12/2026; granularidade: dia; fuso: America/Bahia; ordem_intradiaria: após C-0002, antes de depósito 0.3.0.
- antecedente: C-0002; sucessora: lançamento da transição quando realizada; retifica_evento: N/A; caminho/commit_ref/blob_git/sha256: N/A (decisão sobre futuro depósito); registrador: ChatGPT; observacoes: não confundir autorização com depósito nem com reconhecimento.

### C-0004
- grupo_transicao_id: TC-0001; familia_id: TFVM-FUND; versao: 0.2.0; tipo_evento: substituição de candidata e classificação histórica; escopo: revisão fundadora.
- estado_anterior: candidata; estado_resultante: histórica (sucedida sem reconhecimento); condição de auditoria: parecer emitido com pendências.
- decisão: executar C-0003 com o depósito de 0.3.0; autoridade: responsável do Projeto; motivo: sucessão de candidatas, não revogação nem rejeição científica definitiva; evidencia_id: EV-PGAC-01; evidencia_ref: [decisão registrada](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/73ca062b7389fda5f5746cc83f5cc05f36ad2d9a/10-governanca/REGISTRO-ESTADO-NORMATIVO.md); qualificacao: extrato declaratório e depósito verificável; data_decisao: 25/12/2026, hora ND.
- tempo_valido_inicio: no depósito de 0.3.0, 25/12/2026; tempo_valido_fim: aberto, sem evento de reversão; tempo_registro: 25/12/2026; granularidade: dia; fuso: America/Bahia; ordem_intradiaria: mesma fronteira de C-0005, após C-0003.
- antecedente: C-0002 e C-0003; sucessora: C-0005; retifica_evento: N/A; caminho: `histórico/TEXTO-FIXO-VIGENCIA-MOVEL-v0.2.0-candidata.md`; commit_ref: 3c375b2dda0266a2e13f217d1f93f6240ee6e73e (depósito original); blob_git: c919e6126814992cc0f00768af3129734c3a204b; sha256: 5b05103877d79528d00c15214d666b0e2b191d3567392f0b27f73c0594bc7924; formato: Markdown; tamanho: 33976 bytes; registrador: ChatGPT; observacoes: transferência sem alteração do nome ou bytes, estado no texto é vestígio histórico.

### C-0005
- grupo_transicao_id: TC-0001; familia_id: TFVM-FUND; versao: 0.3.0; tipo_evento: elaboração e depósito; escopo: revisão fundadora.
- estado_anterior: não depositada; estado_resultante: candidata; condição de auditoria: não examinada pela auditoria independente; autoavaliação e pendências na matriz.
- decisão: autorização expressa de elaboração e depósito sem consultas intermediárias; autoridade: responsável do Projeto; motivo: tratamento dos relatórios 1 e 2 e desenvolvimento científico; evidencia_id: EV-PGAC-01 e EV-FUND-03; evidencia_ref: [decisão registrada](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/73ca062b7389fda5f5746cc83f5cc05f36ad2d9a/10-governanca/REGISTRO-ESTADO-NORMATIVO.md); qualificacao: extrato declaratório e artefato verificável por blob; data_decisao: 25/12/2026, hora ND.
- tempo_valido_inicio: depósito 25/12/2026; tempo_valido_fim: aberto sem termo de cessação conhecido; tempo_registro: 25/12/2026; granularidade: dia; fuso: America/Bahia; ordem_intradiaria: simultaneidade lógica com C-0004, depois da implementação da política.
- antecedente: C-0002; sucessora: N/A; retifica_evento: N/A; caminho: `candidata/TEXTO-FIXO-VIGENCIA-MOVEL-v0.3.0.md`; commit_ref: a complementar após depósito; blob_git: 9d9bbccdaebe7e40dc6dbe071a1f871b6dd48560; sha256: 64ce265135d32dcd7312bb0bc17a0ffd8e5d4aee78695893744477daec2343cc; formato: Markdown; tamanho: 49646 bytes; registrador: ChatGPT; observacoes: produção em IA ChatGPT, revisão da 0.2.0, pesquisa exploratória, ensaio funcional 8/8; [matriz e evidências](evidências/v0.3.0/NOTA-REVISAO.md); não reconhecida como referência atual.

## Proveniência controlada

- Ideia de partida declarada pelo responsável; resposta originária gerada por Google Gemini, modalidade Auto, em 25/12/2026 (conversa criada às 11h40, publicação às 17h12, impressão às 17h24, conforme evidência privada). Prompt: “Elabore um estudo teórico sobre os documentos normativos, incluindo a fundamentação em autores e escritos, a partir do pensamento abaixo: A incompatibilidade entre a imutabilidade do conteúdo aprovado e a mutabilidade temporal de seu estado normativo.” Primeiro trecho visível no PDF; segundo declarado pelo responsável. A auditoria nº 1 relata que a denominação do Projeto foi sugerida pelo Gemini e que não encontrou alterações de palavras entre a primeira resposta e o DOCX. Não é verificação independente integral desta execução.
- PDF privado `Paradoxo Normativo Temporal.pdf`: SHA-256 `eb80c46d24b464374271d3927cb2f5b4810fc9be6fcd564e147e740eb05de333`; não publicado. DOCX originário: SHA-256 `cb56e7f949dda7ec00a306c992910e632ffe3038bbd7b35954ec4ddc699f45f5`, confirmado pela auditoria; custódia no Projeto, não recuperado nesta execução. Transcrição: SHA-256 `86881082b0c52b9cce086b84e3bd8c75a2194d6a077f10ef91391fe3309f478e`.
- Revisão 0.2.0 elaborada por ChatGPT, a pedido do responsável, a partir da transcrição; revisão crítica por Auditoria Claude. Não se presume leitura integral de obras nem reconhecimento científico.


## Projeção corrente

- Fonte originária: preservada no caminho estável.
- Candidata: 0.3.0, auditoria independente pendente.
- Referência atual: nenhuma redação expressamente reconhecida.
- Histórica: 0.2.0, sucedida sem reconhecimento, com parecer emitido e pendências. C-0004 e C-0005 constituem transição única TC-0001.

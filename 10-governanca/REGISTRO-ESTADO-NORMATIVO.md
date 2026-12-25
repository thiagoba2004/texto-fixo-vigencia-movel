# Registro de estado normativo

Registro documental externo aos textos. O registro abaixo preserva os eventos das decisões efetivamente disponíveis; as datas estão na granularidade de dia (America/Bahia). Não se presume que a configuração nativa do ChatGPT tenha sido alterada. SHA de blob identifica conteúdo Git, não aprovação.

## Eventos iniciais — 2026-12-25

| Evento | Identidade / versão | Decisão ou ocorrência | Tempo válido | Tempo de registro | Estado resultante | Referência |
|---|---|---|---|---|---|---|
| E-0001 | TFVM-INS / 1.0.0 | Aprovação expressa do responsável: “Aprovo.”, em resposta às instruções apresentadas como v1.0.0 | 2026-12-25; sem termo final conhecido; horário exato não registrado | 2026-12-25 | Aprovada e vigente no âmbito da governança do Projeto, respeitadas regras superiores e limites técnicos | [Texto aprovado](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/5c86a248d51a7e52c0b8681f88396f1a2d039c02/10-governanca/vigente/INSTRUCOES.md); blob `7c16c4062f62819e1ec4c3acb46f10dfe63647f7` |
| E-0002 | TFVM-GOV / 0.1.0 | Elaboração e depósito de proposta de política de governança, em atendimento à organização solicitada | Não iniciado | 2026-12-25 | Candidata, sem vigência | [Proposta](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/5c86a248d51a7e52c0b8681f88396f1a2d039c02/10-governanca/candidata/POLITICA-GOVERNANCA-DOCUMENTAL-v0.1.0.md) |
| E-0003 | TFVM-INS / 1.1.0-candidata | Redação condensada proposta após constatação de que a redação aprovada excede o limite de 8.000 caracteres | Não iniciado | 2026-12-25 | Candidata, sem vigência; não substitui E-0001 | [Proposta](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/5c86a248d51a7e52c0b8681f88396f1a2d039c02/10-governanca/candidata/INSTRUCOES-v1.1.0-candidata.md); blob `6e4ecdc1aece51a24771f096baf056a53cc424e6` |

## Eventos de aprovação e sucessão — 2026-12-25

A resposta expressa “Aprovo.” do responsável à seção de documentos pendentes de deliberação abrange as duas propostas ali identificadas. Sem indicação de diferimento, registra-se a vigência a partir dessa decisão e a substituição da versão anterior das instruções. A granularidade é de dia; a ordem intradiária é dada pelos eventos, sem atribuição de horário não documentado.

| Evento | Identidade / versão | Decisão ou ocorrência | Tempo válido | Tempo de registro | Estado resultante | Referência |
|---|---|---|---|---|---|---|
| E-0004 | TFVM-INS / 1.0.0 | Cessação por substituição pela v1.1.0 aprovada; sucedido por E-0005 | 2026-12-25, no ato de aprovação da sucessora | 2026-12-25 | Histórica, sem vigência atual | [Versão preservada](histórico/INSTRUCOES-v1.0.0.md); blob `7c16c4062f62819e1ec4c3acb46f10dfe63647f7` |
| E-0005 | TFVM-INS / 1.1.0 | Aprovação expressa “Aprovo.” da redação identificada em E-0003; substitui E-0001 | 2026-12-25, a partir da decisão, sem termo final conhecido | 2026-12-25 | Aprovada e vigente | [Texto aprovado](vigente/INSTRUCOES.md); blob `6e4ecdc1aece51a24771f096baf056a53cc424e6` |
| E-0006 | TFVM-GOV / 0.1.0 | Aprovação expressa “Aprovo.” da redação identificada em E-0002 | 2026-12-25, a partir da decisão, sem termo final conhecido | 2026-12-25 | Aprovada e vigente | [Texto aprovado](vigente/POLITICA-GOVERNANCA-DOCUMENTAL-v0.1.0.md); blob `34415ae0280be0cb19488df32aa5fc547e545e02` |

## Eventos complementares — 2026-12-25

Lançamentos retrospectivos e contemporâneos: a data de registro é 2026-12-25 (America/Bahia); hora da decisão não disponível no contexto, e a ordem comprovada é depósito → aprovação → implementação. A hora técnica do commit não é hora da decisão. Os eventos originais E-0001 a E-0006 permanecem intactos.

| Evento | Identidade / versão | Estado anterior → resultante | Autoridade / ocorrência / motivo | Tempo válido e registro | Evidência permanente |
|---|---|---|---|---|---|
| E-0007 | TFVM-PGAC / 0.1.0 | Não depositada → candidata, sem vigência | Elaboração por ChatGPT (IA), autorizada pelo responsável; depósito para auditoria | Depósito em 25/12/2026, antes de E-0008; registro retrospectivo 25/12/2026 | [Redação depositada](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/cb2d2c1b1b82bedeea31ff4a13e1a563a3b5f33f/10-governanca/candidata/TFVM-PGAC-v0.1.0.md); blob `4018ff2390a5e02f6bb5ec88bd238f4c38497702`; SHA-256 `63c4f92fd344ba04cc8d1840ad4819777fbf6a252fb4abab5579825b45dd38f5`; [nota técnica](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/cb2d2c1b1b82bedeea31ff4a13e1a563a3b5f33f/10-governanca/candidata/TFVM-PGAC-v0.1.0-nota-tecnica.md) |
| E-0008 | TFVM-PGAC / 0.1.0 | Candidata → aprovada e vigente | Responsável do Projeto: aprovação expressa da redação identificada por SHA-256, com autorização de implementação; sem diferimento declarado | A partir da manifestação de 25/12/2026, posterior a E-0007, fim não previsto; registro 25/12/2026 | EV-PGAC-01 abaixo; mesmo blob e SHA-256 de E-0007 |
| E-0009 | TFVM-PGAC / 0.1.0 | Vigente → vigente, com riscos aceitos | Responsável aceita AUD-027 e AUD-029 para tratamento na próxima versão; não é encerramento técnico | Mesma manifestação de E-0008; registro 25/12/2026 | EV-PGAC-01; relatório nº 3 integral não acessível nesta execução, conteúdo dos achados não presumido |
| E-0010 | TFVM-PGAC / 0.1.0 | Vigente → vigente | Implementação autorizada: promoção sem mudança de bytes, instituição do REC, migração física, índices; nenhuma alteração de segurança | Depois de E-0008, 25/12/2026; registro 25/12/2026 | Blob de E-0007; referência permanente ao depósito de origem; commit de implementação será complementado se necessário |

### EV-PGAC-01 — evidência declaratória de decisão

Extrato da manifestação do responsável recebida nesta conversa do Projeto em 25/12/2026: “Aprovo a TFVM-PGAC v0.1.0 (SHA-256 63c4f92fd344ba04cc8d1840ad4819777fbf6a252fb4abab5579825b45dd38f5) e autorizo sua implementação no GitHub, incluindo registros, pastas, README e CHANGELOG.” Complemento: “Assumo como risco aceito os AUD-027 e AUD-029, a tratar na próxima versão da política.” Fonte privada: conversa do Projeto; extrato registrado por ChatGPT; não é assinatura digital nem exportação autenticada da conversa. A deliberação também determina campo de auditoria no REC, historicização da v0.2.0 quando a v0.3.0 for depositada e autorização de elaboração e depósito da v0.3.0 sem consulta intermediária. Não reconhece a v0.3.0 como referência científica atual.

## Complementação E-0011 — 2026-12-25

Evento de complementação de E-0010: referência permanente ao [commit de implementação](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/commit/73ca062b7389fda5f5746cc83f5cc05f36ad2d9a) e à [política no caminho vigente](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/73ca062b7389fda5f5746cc83f5cc05f36ad2d9a/10-governanca/vigente/TFVM-PGAC-v0.1.0.md). Autoridade: execução autorizada pelo responsável; registrador: ChatGPT; estado anterior e resultante: vigente; motivo: obter identificador do depósito após execução; tempo válido: implementação em 25/12/2026, posterior à aprovação; tempo de registro: 25/12/2026; sem inferir hora de decisão. Blob preservado, SHA-256 recalculado e conferido: `63c4f92fd344ba04cc8d1840ad4819777fbf6a252fb4abab5579825b45dd38f5`.

## Projeção atual

- **Vigentes:** TFVM-INS 1.1.0, TFVM-GOV 0.1.0 e TFVM-PGAC 0.1.0 ([redação fixada](https://github.com/thiagoba2004/texto-fixo-vigencia-movel/blob/cb2d2c1b1b82bedeea31ff4a13e1a563a3b5f33f/10-governanca/candidata/TFVM-PGAC-v0.1.0.md), blob de E-0007; caminho atual `vigente/TFVM-PGAC-v0.1.0.md`).
- **Candidatas normativas:** nenhuma nesta operação.
- **Histórico:** TFVM-INS 1.0.0.
- **Acervo científico:** consultar [REC](../00-documento-fundador/REGISTRO-ESTADO-CIENTIFICO.md). Não é registro de vigência normativa.
- **Riscos aceitos:** AUD-027 e AUD-029, sem declaração de resolução; revisão futura da política.
- Os demais achados não são encerrados por este ato. A aprovação no Projeto não equivale à alteração das configurações nativas.


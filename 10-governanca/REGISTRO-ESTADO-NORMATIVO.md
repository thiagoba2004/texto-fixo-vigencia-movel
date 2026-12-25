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

## Projeção atual

- **Vigentes:** TFVM-INS 1.1.0 (7.953 caracteres) e TFVM-GOV 0.1.0. Seus conteúdos são os mesmos das candidatas aprovadas, identificados pelos mesmos blobs Git. A designação 1.1.0-candidata passa a 1.1.0 no registro, sem edição textual.
- **Candidatas:** nenhuma. A subpasta é mantida por marcador técnico vazio.
- **Histórico:** TFVM-INS 1.0.0 (11.041 caracteres), substituída e preservada integralmente.
- **Fonte científica:** a transcrição do documento fundador não é norma interna.

As referências anteriores à condição de proposta no texto da política permanecem como parte do artefato fixado; a aprovação E-0006 satisfaz a condição de vigência nele prevista. A localização e o registro não modificam os bytes dos textos normativos. A aprovação no Projeto e a publicação no GitHub não equivalem à configuração nativa do ChatGPT.

As decisões futuras serão registradas como novos eventos, preservando os anteriores para reconstrução temporal.

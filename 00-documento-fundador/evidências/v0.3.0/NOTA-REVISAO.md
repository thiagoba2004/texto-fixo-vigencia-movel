# Evidência de revisão TFVM-FUND 0.3.0

Data: 2026-12-25. Produção: ChatGPT por autorização do responsável. Artefato auxiliar não normativo. O relatório nº 3 não foi disponibilizado integralmente; a decisão de aceitação de risco é registrada no registro normativo, sem presumir conteúdo dos AUD-027 e 029. Os relatórios nº 1 e 2 foram utilizados para a matriz abaixo; esta é autoavaliação, não encerramento pela auditoria.

## Ensaio funcional

Fonte e protocolo: seção 5.3 da redação. Código [ensaio-clt.js](ensaio-clt.js) executado em JavaScript com o conjunto de oito expectativas explícitas antes da avaliação. Resultado: 8/8. Datas de transação simuladas; consulta limitada à revogação específica. Não executados M2/M3, piloto, anotação independente ou comparação estatística. Não há evidência de superioridade.

| Teste | Esperado | Obtido | Resultado |
|---|---|---|---|
| T1 | nao_atingido_ate_data | nao_atingido_ate_data | passou |
| T2 | revogado | revogado | passou |
| T3 | revogado | revogado | passou |
| T4 | nao_atingido_pelo_ato | nao_atingido_pelo_ato | passou |
| T5 | indeterminado | indeterminado | passou |
| T6 | revogado | revogado | passou |
| T7 | indeterminado | indeterminado | passou |
| T8 | indeterminado | indeterminado | passou |

## Matriz de tratamento e controle de regressão

| Achado | Evidência / tratamento | Autoavaliação (não encerramento) |
|---|---|---|
| AUD-001 | §§2.1, 5.0: validade, vigência, eficácia e aplicação distintas | Correção anterior preservada; aprofundada |
| AUD-002 | §§2.3, 5.0, 5.3: alvo individualizado, disposição e norma | Preservada; ensaio parcial |
| AUD-003 | §9: referências ampliadas; obras clássicas sem cotejo integral | Parcial; faltam edições/passagens primárias |
| AUD-004 | §§3.1.1, 3.4: antecedentes jurídicos e técnicos | Parcial; revisão exploratória, originalidade não demonstrada |
| AUD-005 | REC: hash, custódia e limite de acesso ao DOCX | Parcial; não publicado nem recuperado |
| AUD-006 | §1.2: premissa, tensão e ausência de contradição | Correção preservada |
| AUD-007 | §§2, 2.3, 5.0: relações entre camadas | Correção preservada |
| AUD-008 | §§4, 5.0: autoridade, intérprete, evidência e divergência | Correção preservada; caso tácito ainda não testado |
| AUD-009 | §§2.1, 2.2, 2.3: equivalência, errata, manifestações | Critério explícito; validação de equivalência pendente |
| AUD-010 | §§1.3, 7: jurisdição, escopo, sem frequências inventadas | Correção preservada |
| AUD-011 | §§2.1, 3.1.1: concepção operacional e divergências | Parcial; cotejo integral pendente |
| AUD-012 | §3: atribuições qualificadas; sem pretender leitura integral | Correção preservada; conferência direta pendente |
| AUD-013 | E-0008 com extrato específico; antigos E-0001, E-0005 e E-0006 sem prova direta recuperável | Parcial, sem fabricar evidência |
| AUD-014 | REC: ordem explícita, transição única; eventos normativos antigos não reconstituídos integralmente | Parcial |
| AUD-015 | REC e referências imutáveis; lançamentos novos; antigas linhas preservadas | Parcial; links antigos aguardam complemento |
| AUD-016 | REC com esquema mínimo; registro normativo anterior ainda sem esquema completo | Parcial |
| AUD-017 | §5.0 e ensaio executável, oito verificações | Parcial; protótipo restrito, não motor completo |
| AUD-018 | Diagnóstico prévio, sem mudanças autorizadas de proteção/assinatura/cópia | Aberto |
| AUD-019 | PGAC com remissão neutra; TFVM-GOV e INS vigentes preservadas | Parcial; revisão normativa própria necessária |
| AUD-020 | Diagnóstico de e-mail e licença; sem alteração de configuração/licença | Aberto |
| AUD-021 | REC e preâmbulo: Gemini, prompt, hashes, origem ChatGPT | Tratamento documental realizado, sujeito à auditoria |
| AUD-022 | Identificador neutro, sem estado transitório no corpo; REC externo | Tratamento textual realizado |
| AUD-023 | §§1.2, 3.4, 7.2: mecanismo, M2/M2+, métricas comuns, condições de refutação | Parcial; literatura e avaliação comparativa não concluídas |
| AUD-024 | §§2, 5.0, 5.3 e ensaio CLT | Tratamento conceitual e funcional parcial |
| AUD-025 | TFVM-PGAC vigente, REC, referência-atual, índices, migração | Implementação documental realizada, sujeita à auditoria |
| AUD-026 | §9: ISO, FRBR, SEP e referências novas; níveis de conferência | Parcial; revisão bibliográfica completa pendente |
| AUD-027 | Decisão de risco aceito, E-0009 | Aceito, não resolvido; relatório nº 3 ausente |
| AUD-028 | E-0007/0008, projeção normativa e índices; relato de auditoria incompleto | Tratamento conforme manifestação disponível; verificar relatório |
| AUD-029 | Decisão de risco aceito, E-0009 | Aceito, não resolvido; relatório nº 3 ausente |
| AUD-030 | Registro de origem IA, README/CHANGELOG e política | Tratamento conforme manifestação disponível; verificar relatório |

## Limites

Os resultados não provam correção integral, originalidade científica, eficácia comparativa ou encerramento dos achados. A revisão bibliográfica foi seletiva, com acesso desigual às fontes. O código não implementa uma ontologia completa, nem resolve validade, autoridade, eficácia ou aplicabilidade controvertidas. O protocolo comparativo exige piloto separado, anotação independente e limiares justificados. A avaliação administrativa não altera permissões, assinatura, licença nem história Git. Nenhuma revisão científica foi reconhecida pelo responsável.

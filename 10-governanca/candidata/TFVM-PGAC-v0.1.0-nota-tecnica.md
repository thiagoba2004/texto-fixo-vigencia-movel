# Nota técnica de submissão à auditoria — TFVM-PGAC 0.1.0

Data de elaboração: 25/12/2026. Natureza: documento auxiliar de revisão, sem comando normativo. A autorização do responsável abrange a elaboração da política e propostas de implementação; sua aprovação e a implementação física constituem deliberações posteriores. Não houve publicação no GitHub nesta etapa.

## 1. Base documental e decisão de desenho

- Instruções oficiais TFVM-INS 1.1.0, seções 1, 3 a 7, e política TFVM-GOV 0.1.0, seções 1, 2, 4, 5 e 7, consultadas no repositório oficial no commit `3c375b2dda0266a2e13f217d1f93f6240ee6e73e` (a identidade dos respectivos blobs continua `6e4ecdc1aece51a24771f096baf056a53cc424e6` e `34415ae0280be0cb19488df32aa5fc547e545e02`).
- Relatório de auditoria nº 1, SHA-256 `9964ceef2a2cdfc778fc292549228740d3ee1c0c1b878ef45d48ae38fed502c9`; relatório nº 2 atualizado às 18h28, SHA-256 `8fcad2e85932e3bd788ef70a8007da9d1f7e55f261e386cae082e0c03f9c3fc2` (arquivos recebidos, hashes conferidos).
- Manifestação expressa de autorização dos três grupos, nesta conversa. Não equivale à aprovação desta redação.

A opção por instrumento autônomo evita alterar a política normativa vigente e define uma base específica para o REC. O documento normativo proposto pertence à coleção de governança, não à coleção científica. O corpo não se autodenomina candidato nem pressupõe vigência; a condição atual é registrada nesta nota externa. A própria política contém remissão neutra ao registro normativo e identificação estável.

## 2. Proposta de implementação física (não executada)

1. Após auditoria, identificar a redação exata da política e colher decisão expressa de aprovação e autorização de implementação. Registrar a evidência da decisão e seu efeito temporal no Registro de Estado Normativo por novo lançamento; não reescrever E-0001 a E-0006. Se houver alteração textual, gerar outra versão antes de aprovar.
2. Depositar a política aprovada em `10-governanca/vigente/TFVM-PGAC-v0.1.0.md`, ou depositar versão ainda não aprovada em `10-governanca/candidata/` somente se houver autorização de depósito nessa condição. A versão aprovada deverá ter os mesmos bytes da redação deliberada. Acrescentar referências permanentes e identificadores em complementação pós-commit quando necessário.
3. Criar `00-documento-fundador/REGISTRO-ESTADO-CIENTIFICO.md`, com esquema explícito, eventos iniciais retrospectivos, tempo de registro efetivo e qualificações de evidência. Não inventar hora de elaboração ou reconhecimento. A fonte originária e o depósito de v0.2.0 são ocorrências distintas; nenhuma recebe novo reconhecimento pela migração.
4. Manter `00-documento-fundador/TEXTO-FIXO-VIGENCIA-MOVEL.md` intacto no caminho original. Manter `00-documento-fundador/candidata/TEXTO-FIXO-VIGENCIA-MOVEL-v0.2.0-candidata.md` intacto como candidata ainda não aprovada. Não alterar o texto anterior para retirar o estado gravado em seu corpo.
5. Substituir a pasta científica `vigência/` por `referência-atual/`, preservando a nota antiga mediante referência permanente ao commit `3c375b2...`, e, se necessário para facilitar navegação, manter apontador claramente histórico no caminho anterior. Conservar `histórico/`. Nenhuma versão científica será promovida por essa operação. O nome `vigente/` de `10-governanca` permanece.
6. Atualizar README geral com links à fonte, à candidata existente, ao REC, à política e à coleção. Atualizar CHANGELOG com eventos datados do depósito de v0.2.0 (lançamento retrospectivo identificado), aprovação da política e implementação. Não alterar a descrição de eventos históricos já registrada.
7. Verificar antes e depois a integridade dos blobs originais, o conjunto de alterações, os links e o estado externo. Registrar referências que só existam após o commit em evento complementar. Somente após concluir a governança, efetuar eventual depósito da v0.3.0 científica, condicionada aos demais requisitos de revisão.

## 3. Critérios de auditoria da política

| Achado | Dispositivo ou controle | Evidência esperada após implementação |
|---|---|---|
| AUD-013 | Arts. 10 e 16: decisão, autoridade, evidência e hash | Vínculo a evidência específica por decisão, inclusive indicação explícita de lacuna |
| AUD-014 | Arts. 10 e 11: granularidade, precedência comprovada, transição atômica | Consulta intradiária sem ordem artificial nem hora inventada |
| AUD-015 | Arts. 10, 12 e 14: referências fixas e correções por novos eventos | Recuperação do estado anterior e dos artefatos referidos |
| AUD-016 | Art. 10: esquema mínimo explícito | Campos obrigatórios preenchidos ou qualificados |
| AUD-019 | Identificador, remissão inicial, arts. 5 e 20 | Texto da política não se declara candidata ou proposta; estado permanece externo |
| AUD-021 | Art. 6 | Proveniência humana/IA e evidências discriminadas |
| AUD-022 | Art. 5 | Ausência de metadados transitórios no texto a reconhecer |
| AUD-025 | Arts. 9, 13, 14 e 18 | REC amparado por ato interno, classificação distinta e índices atualizados |

As correspondências são controles propostos; não encerram achados. A política não corrige por si só os eventos normativos antigos nem os problemas científicos. O diagnóstico de segurança não autoriza alteração de configurações.

## 4. Diagnóstico em somente leitura

Consulta ao GitHub no momento desta execução, branch `main`, commit `3c375b2dda0266a2e13f217d1f93f6240ee6e73e`. A API retornou repositório público, licença nula, branch desprotegida, lista vazia de rulesets e quatro commits sem assinatura verificada, com motivo `unsigned`. Os quatro commits têm e-mail de autor que não utiliza o endereço `users.noreply.github.com`; os endereços não são reproduzidos. A árvore atual não contém o DOCX fundador.

| Achado | Constatação | Recomendação / limite de competência |
|---|---|---|
| AUD-005 | Não há DOCX na árvore atual; o relatório nº 1 informa hash confirmado. O original binário não está entre os arquivos montados nesta execução. | Recuperar e conferir a cópia exata; informar custódia e acesso. Não publicar sem decisão e exame de dados/direitos. |
| AUD-013 | E-0001, E-0005 e E-0006 remetem a textos e narram aprovações, sem apontar evidência da manifestação decisória. | Identificar evidência por evento; usar extrato mínimo autorizado e hash quando disponível. Não inferir que a aprovação não ocorreu; não fabricar evidência. |
| AUD-014 | E-0004 precede numericamente E-0005, mas o registro atribui a cessação ao ato de aprovação sucessora. Os eventos estão na granularidade de dia. | Propor lançamento complementar que vincule uma transição atômica, sem inventar horário; consulta por dia com estados possíveis quando a precedência for indeterminada. |
| AUD-015 | Comparação do registro em `5c86a248...` e no HEAD confirma mudança dos links de E-0001 a E-0003 na linha original e links relativos em E-0004 a E-0006. | Preservar versões históricas e acrescentar evento de retificação/complementação com links imutáveis. |
| AUD-016 | Tabela não dispõe de colunas próprias para estado anterior, autoridade e motivo; E-0002 sem blob na linha original. | Propor esquema estruturado compatível e complementações. Blob da política confirmado em E-0006 e no HEAD; qualquer equivalência com E-0002 deve ser conferida na referência antiga. |
| AUD-018 | `protected: false`, rulesets vazios; quatro commits `unsigned`. | Avaliar proteção contra exclusão/force push, requisitos de revisão, viabilidade de assinatura e cópia independente; não habilitar nada sem autorização específica. |
| AUD-019 | Política TFVM-GOV 0.1.0 conserva frase de proposta; instruções 1.1.0 não contêm identificação de versão no corpo, conforme relatório nº 1. | Propor revisões separadas com identificador e remissão neutra, preservando bytes de ambas. Não alterar instrumentos vigentes nesta autorização. |
| AUD-020 | Ausência de licença identificada; e-mails de autoria expostos. | Propor uso de endereço privado para futuros commits e opções de licença após análise de direitos. Não reescrever histórico nem mudar configuração sem autorização. |
| AUD-025 | README e CHANGELOG não mencionam a revisão candidata nem as novas pastas; existe nomenclatura `vigência/` na coleção científica. | Executar proposta da seção 2 somente após deliberação específica. |

Nenhuma das recomendações administrativas foi executada no repositório. O diagnóstico não testou configurações privadas da conta, custódias externas, possibilidade de assinatura ou elegibilidade de recursos conforme plano GitHub.

## 5. Proveniência da formulação fundadora — informação para registro futuro

Documento privado de evidência: `Paradoxo Normativo Temporal.pdf`, 4.428.807 bytes, SHA-256 `eb80c46d24b464374271d3927cb2f5b4810fc9be6fcd564e147e740eb05de333` (conferido nos arquivos recebidos). A impressão indica Google Gemini, modalidade Auto, criação da conversa em 25/12/2026 às 11h40, publicação às 17h12 e impressão às 17h24. As páginas 1–4 apresentam a formulação originária e a página 10 inclui o nome sugerido para o Projeto. O relatório nº 1 declara não ter encontrado alteração de palavras entre a primeira resposta e o DOCX. Essa comparação é atribuída à auditoria, não reproduzida independentemente nesta execução.

Prompt informado pelo responsável, com primeiro parágrafo visível no PDF e segundo parágrafo declarado posteriormente:

> Elabore um estudo teórico sobre os documentos normativos, incluindo a fundamentação em autores e escritos, a partir do pensamento abaixo:
>
> A incompatibilidade entre a imutabilidade do conteúdo aprovado e a mutabilidade temporal de seu estado normativo.

O DOCX originário tem SHA-256 declarado `cb56e7f949dda7ec00a306c992910e632ffe3038bbd7b35954ec4ddc699f45f5`, confirmado pela auditoria. A transcrição Markdown recebida tem SHA-256 `86881082b0c52b9cce086b84e3bd8c75a2194d6a077f10ef91391fe3309f478e` (conferido). O PDF integral, o link de compartilhamento e informações alheias ao Projeto não serão publicados.

## 6. Limites e próximo marco

A redação da política foi elaborada como artefato local para auditoria. Não há implementação do REC, correção dos registros, publicação de evidências ou execução de testes científicos nesta etapa. Os 26 achados permanecem abertos. A tese científica definitiva permanece suspensa até o exame da literatura. O próximo marco é a auditoria desta redação exata e a decisão específica do responsável sobre a política e sua implementação.

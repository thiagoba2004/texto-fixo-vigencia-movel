# Política de Governança do Acervo Científico

**Identificador:** TFVM-PGAC · **Redação:** 0.1.0 · **Data de elaboração:** 2026-12-25.

A condição normativa desta redação, as decisões que a afetam e as respectivas datas são consultáveis no Registro de Estado Normativo da coleção `10-governanca` do repositório oficial. A identificação acima não expressa aprovação, vigência ou classificação documental. As referências à arquitetura neste texto designam funções e procedimentos, não certificam sua implementação.

## 1. Objeto, âmbito e fundamento

Art. 1º Esta política disciplina a identificação, a produção, a revisão, a auditoria, o reconhecimento, a consulta e a preservação do acervo científico do Projeto Texto Fixo, Vigência Móvel, no âmbito da sua missão exclusiva.

§ 1º O acervo compreende fontes fundadoras, redações científicas, estudos, hipóteses, evidências, bibliografia, modelos, protocolos, dados de pesquisa, protótipos, resultados e relatórios pertinentes. Somente serão constituídas coleções quando houver necessidade documental demonstrada.

§ 2º A política especializa, para o acervo científico, as Instruções Oficiais do Projeto (TFVM-INS, redação 1.1.0, especialmente seções 1, 3 a 7) e a Política de Governança Documental (TFVM-GOV, redação 0.1.0, especialmente seções 1, 2, 4, 5 e 7). Essas referências identificam os antecedentes de elaboração, não congelam sua vigência nem afastam versões sucessoras regularmente adotadas. A interpretação deve respeitar as regras superiores da plataforma e os atos internos aplicáveis.

§ 3º A presente política é norma interna de governança; os documentos científicos por ela disciplinados não adquirem natureza normativa pelo reconhecimento institucional, pela publicação ou pela denominação canônica. A aprovação de uma redação científica não estabelece sua verdade nem impede refutação ou revisão.

## 2. Autoridade e responsabilidades

Art. 2º Compete exclusivamente ao responsável pelo Projeto autorizar operações externas, aprovar normas internas, reconhecer ou substituir referências científicas e deliberar sobre rejeição, retirada, riscos aceitos e exceções documentadas, dentro dos limites aplicáveis.

§ 1º Compete à IA especializada elaborar, investigar, analisar, propor, testar, registrar e executar operações dentro da autorização recebida. Não lhe compete presumir aprovação, atribuir autoridade inexistente, encerrar unilateralmente achados de auditoria ou certificar resultados sem evidência.

§ 2º A auditoria exerce avaliação crítica, preferencialmente independente da produção, e pode indicar impedimentos, recomendações ou pendências. Sua manifestação não constitui ato de aprovação nem certificação profissional. O responsável decide sobre os riscos residuais expressamente, sem transformar aceitação de risco em comprovação de correção.

§ 3º A aprovação desta política e a autorização para sua implementação física, migração de acervo ou alteração de outros instrumentos constituem decisões identificáveis. Uma mesma manifestação pode abranger mais de uma decisão se discriminar expressamente seu objeto e alcance.

## 3. Distinções e princípios

Art. 3º A governança científica observará as seguintes distinções:

I — família documental: identidade persistente de uma obra ou linha de elaboração;

II — redação: conteúdo textual e estrutural individualizado por versão inequívoca;

III — manifestação: representação material ou digital de uma redação, com características e requisitos de equivalência declarados;

IV — exemplar: instância de uma manifestação, identificável por atributos de custódia e integridade;

V — condição documental científica: classificação institucional de uma redação quanto a sua elaboração, exame, reconhecimento, sucessão ou retirada;

VI — condição epistemológica: qualificação de proposições, evidências e resultados, distinta da condição documental e da vigência normativa;

VII — referência científica atual: redação expressamente reconhecida para orientar uma família de investigação, sem presunção de verdade, consenso, exclusividade teórica ou obrigatoriedade jurídica;

VIII — fonte originária: artefato de partida preservado por sua função de testemunho histórico, independentemente de reconhecimento ou substituição de referência científica atual.

Art. 4º São princípios de governança: fixidez histórica de cada redação depositada; proveniência verificável; externalização das classificações transitórias; distinção entre decisão e registro; preservação de divergências; revisão criticável; integridade; proporcionalidade dos controles; publicidade seletiva e proteção de dados; e não atribuição de estados por mera ausência de informação.

## 4. Identificação e proveniência

Art. 5º Cada família sujeita a controle de versões receberá identificador persistente; cada redação terá versão distinta, data de elaboração quando conhecida e vínculo com sua antecedente. Uma versão nunca será reutilizada para conteúdo diferente.

§ 1º O texto conterá identificação estável e remissão neutra ao registro aplicável. Expressões que atribuam à própria redação um estado transitório, como candidata, vigente ou substituída, não integrarão seu corpo como metadados de classificação. Isso não impede a exposição de hipóteses provisórias, limitações científicas e fatos históricos datados.

§ 2º Cada manifestação preservada receberá registro de formato, tamanho, identificador ou caminho, hash SHA-256 dos bytes e, quando depositada em Git, identificador do blob e referência permanente ao commit. Se algum dado ainda não estiver disponível, registrar a ausência e complementá-lo mediante novo evento, sem fabricar referências.

§ 3º Hashes de manifestações diferentes não demonstram identidade semântica. A equivalência entre formatos dependerá de critérios explícitos e de conferência das propriedades significativas, incluindo estrutura, redação, tabelas, imagens, anexos e referências, quando pertinentes. Converter formato não autoriza substituir a fonte originária.

Art. 6º A proveniência discriminará, conforme aplicável, a contribuição humana, a ferramenta de IA e sua identificação disponível, a data, o prompt, os documentos de entrada, a geração, a edição, as verificações realizadas e seus limites. Não se atribuirá autoria humana ou leitura de obras a conteúdo gerado por IA sem evidência.

§ 1º Informação observada diretamente, declaração do responsável, conclusão de auditoria, inferência e dado desconhecido serão registrados separadamente. Uma declaração posterior não será apresentada como trecho diretamente visível em fonte anterior.

§ 2º A fonte originária e as evidências privadas poderão permanecer em custódia restrita, com identificadores, hashes, condições de acesso e limitações de verificação registrados externamente. Não se divulgarão arquivos integrais, links de acesso, dados pessoais ou matérias alheias à missão apenas para demonstrar proveniência.

## 5. Classificação científica e eventos de transição

Art. 7º Nas famílias científicas sujeitas a reconhecimento formal de versões, a condição documental será representada pelas seguintes categorias:

I — `candidata`: redação depositada para exame e eventual reconhecimento;

II — `referência-atual`: redação expressamente reconhecida pelo responsável para a família e o escopo definidos;

III — `histórica`: redação sucedida, retirada, rejeitada ou encerrada, com motivo e subtipo registrados;

IV — `fonte-originária`: classificação de proveniência independente das categorias anteriores, que permanece mesmo se a fonte também tiver outra função documental.

§ 1º A condição de auditoria será atributo separado: não examinada, em exame, com parecer emitido, ou com pendências registradas, conforme a evidência. Não se confunde com reconhecimento, nem um parecer favorável produz automaticamente a transição.

§ 2º A condição de uma redação que não possa ser determinada a partir das evidências disponíveis será explicitada como indeterminada; não será convertida automaticamente em candidata, referência atual ou histórica.

§ 3º Poderão coexistir referências em escopos distintos expressamente delimitados. Para a mesma família e o mesmo escopo, a sucessão de uma referência atual por outra deverá ser registrada como transição única, sem sobreposição ou lacuna artificial. A coexistência deliberada de perspectivas deverá ser justificada, não inferida por conflito de registros.

Art. 8º São eventos controlados: identificação inicial de fonte, elaboração e depósito de redação, submissão a exame, recepção de auditoria, reconhecimento, substituição, retirada, rejeição, correção de registro, complementação de evidência, alteração de localização e revisão da classificação.

Parágrafo único. Revisões textuais ou correções de uma redação já depositada produzirão nova versão; a versão anterior permanecerá recuperável. A decisão de não reconhecer uma candidata não autoriza apagar seus bytes ou os registros de sua avaliação.

## 6. Registro de Estado Científico

Art. 9º Fica instituído o Registro de Estado Científico (REC) como instrumento externo de identificação, evidência, histórico e reconstrução das condições documentais das famílias científicas controladas. Sua localização será indicada no índice oficial do acervo, inicialmente na coleção `00-documento-fundador`, com o nome `REGISTRO-ESTADO-CIENTIFICO.md`.

§ 1º O REC não substitui o Registro de Estado Normativo, que continua a identificar os atos internos, inclusive esta política. A eventual implementação computacional poderá empregar dados estruturados como fonte canônica de eventos e gerar uma projeção legível em Markdown, mediante definição e autorização explícitas da fonte de verdade.

§ 2º A obrigação de registrar não implica que todos os estudos, referências bibliográficas ou materiais de trabalho precisem ser formalmente reconhecidos como referência atual. O inventário bibliográfico, os catálogos de evidências e os registros de pesquisa poderão permanecer distintos e relacionados ao REC.

Art. 10. Cada evento registrado conterá, no mínimo, os campos do esquema abaixo. Campos inaplicáveis serão explicitamente identificados; campos desconhecidos não serão completados por presunção.

| Campo | Conteúdo e restrição |
|---|---|
| `evento_id` | Identificador único, persistente e não reutilizável. |
| `grupo_transicao_id` | Identifica eventos atomicamente relacionados; inaplicável quando isolados. |
| `familia_id`, `versao` | Identidade da redação atingida. |
| `tipo_evento` | Uma das categorias do art. 8º, ou extensão documentada. |
| `escopo` | Família, matéria, função e demais limites do reconhecimento. |
| `estado_anterior`, `estado_resultante` | Categorias do art. 7º; desconhecido ou inaplicável quando justificado. |
| `decisao`, `autoridade`, `motivo` | Conteúdo da decisão ou ocorrência, agente competente e justificativa; distinguir autor da afirmação e agente registrador. |
| `evidencia_id`, `evidencia_ref`, `qualificacao` | Referência estável, custódia, hash quando houver artefato, natureza e limites da evidência. |
| `data_decisao` | Instante da decisão, com precisão efetivamente conhecida. |
| `tempo_valido_inicio`, `tempo_valido_fim` | Início e fim de efeito da condição registrada, ou indicação de desconhecimento/inaplicabilidade. |
| `tempo_registro` | Instante efetivo da inserção do evento no registro. |
| `granularidade`, `fuso`, `ordem_intradiaria` | Precisão e precedência sustentadas pelas evidências, sem inventar horas. |
| `antecedente`, `sucessora`, `retifica_evento` | Relações entre versões e eventos; não sobrescrever os registros antecedentes. |
| `caminho`, `commit_ref`, `blob_git`, `sha256` | Identificação e recuperação da manifestação; complementação posterior quando necessário. |
| `registrador` | Agente responsável pelo lançamento. |
| `observacoes` | Incertezas, condições, conflitos, restrições de acesso ou justificativas adicionais. |

§ 1º O registro declarará sua convenção de intervalos: início inclusivo e fim exclusivo quando os limites puderem ser determinados nessa granularidade. Intervalo aberto por ausência de evento de cessação conhecido, fim expressamente indeterminado e ausência de informação sobre o fim não são equivalentes. As projeções deverão indicar a distinção.

§ 2º Quando a decisão tiver efeito diferido ou retrospectivo, registrar separadamente sua ocorrência, seu efeito e seu lançamento. O timestamp de um commit poderá comprovar o momento técnico de depósito ou registro, mas não será utilizado para presumir a hora da decisão institucional.

§ 3º Referências a artefatos e evidências versionadas serão fixadas por commit, identificador de conteúdo ou mecanismo equivalente, não apenas por caminho móvel. Quando o identificador do commit de depósito só puder ser obtido após o próprio commit, será acrescentado em lançamento posterior; é vedada a dependência de uma autorreferência criptográfica impossível. Um identificador de blob não substitui a evidência da decisão.

## 7. Semântica temporal e retificação

Art. 11. A reconstrução deverá distinguir o estado científico atribuído a uma data de efeito do estado conhecido no registro em uma data de consulta histórica. A identificação de uma data sem hora não autoriza atribuir a decisão ao início ou ao fim desse dia.

§ 1º Havendo eventos no mesmo dia sem hora conhecida, registrar relações de precedência comprovadas ou grupos de simultaneidade lógica. O número de um evento não constitui por si só ordem cronológica. Quando a ordem necessária não puder ser estabelecida, a consulta deverá retornar os estados compatíveis e a incerteza, ou solicitar granularidade contextual adicional.

§ 2º Na substituição de uma referência, o término do reconhecimento anterior e o início do novo reconhecimento terão a mesma fronteira de efeito, salvo decisão expressa em contrário. Os lançamentos pertencentes à mesma transição serão projetados conjuntamente; não serão interpretados como estados intermediários por ordem de linhas.

Art. 12. Os eventos já registrados serão preservados. Erros, complementações e divergências receberão novos eventos, com vínculo ao antecedente, motivo, autor e tempo de registro. A reconstrução histórica deverá conservar o conteúdo conhecido antes da retificação.

§ 1º O REC e suas projeções não podem transformar lacunas ou controvérsias em certezas. O estado anterior ao primeiro registro pode ser desconhecido, mesmo quando a data de elaboração seja conhecida.

§ 2º Evidências conflitantes deverão permanecer identificáveis, com avaliação da autoridade e da suficiência de cada uma. Em divergência entre classificação física e registro, preservar os artefatos, sinalizar a inconsistência e não inferir reconhecimento pelo caminho.

## 8. Organização física, índices e preservação

Art. 13. A coleção de redações científicas sujeitas a reconhecimento formal utilizará as subpastas `candidata/`, `referência-atual/` e `histórico/`. Essa classificação não substitui a classificação normativa `candidata/`, `vigente/` e `histórico/` aplicável às coleções de atos internos.

§ 1º A fonte fundadora originária poderá permanecer em seu caminho estável, com classificação de proveniência externa e referência permanente. Sua permanência não significa reconhecimento automático de uma redação atual.

§ 2º Arquivos de versões serão transferidos, quando autorizados, sem alteração de bytes. Se a mudança exigir revisão textual, criar nova versão e preservar a anterior. Caminhos antigos poderão ser mantidos como apontadores informativos, desde que não induzam à duplicidade de estado ou sejam confundidos com a fonte fixada.

§ 3º A migração da pasta científica `vigência/` para `referência-atual/` dependerá de autorização de implementação. Registros históricos e referências permanentes à localização anterior serão conservados. O Git não versiona diretórios vazios; admite-se marcador técnico ou nota explicativa sem atribuição de estado a uma redação inexistente.

Art. 14. O README oficial deverá indexar a fonte originária, as referências atuais efetivamente reconhecidas, as candidatas, o REC e os instrumentos de governança. O CHANGELOG registrará cronologicamente mudanças do acervo, sem substituir os atos de decisão ou os eventos do REC.

Parágrafo único. A atualização de projeções, índices e eventos correlatos ocorrerá de modo coordenado, no mesmo commit quando tecnicamente possível. Verificações posteriores e referências que só se tornem conhecidas após o commit serão registradas mediante complementação rastreável. A atualização do índice não altera o texto de fontes ou decisões.

## 9. Revisão científica, auditoria e reconhecimento

Art. 15. Para cada revisão destinada a reconhecimento, serão identificados problema, versão de partida, fontes, método, limitações, questões em aberto, resultados efetivamente obtidos e alterações relevantes. A fundamentação distinguirá fontes primárias, fontes secundárias, interpretação, inferência, hipótese e evidência de teste.

§ 1º A revisão deve confrontar antecedentes pertinentes e não reivindicar originalidade ou validação sem suporte. Quando houver avaliação empírica, os comparadores, desfechos, critérios de erro, amostra e limiares serão definidos antes da avaliação; alterações ao protocolo serão documentadas.

§ 2º Os achados de auditoria receberão identificação, versão examinada, tratamento proposto, evidência de execução, verificação de regressão, pendências e resultado da avaliação. A cobertura do planejamento não equivale à resolução. O encerramento por verificação, a rejeição fundamentada de um achado e a aceitação de risco serão situações distintas.

Art. 16. Antes do reconhecimento de uma nova versão fundadora, a redação exata será disponibilizada à auditoria e submetida ao responsável com seus identificadores e evidências. As recomendações e pendências serão apresentadas sem omissão.

§ 1º O ato de reconhecimento identificará expressamente família, versão, conteúdo verificável, escopo, autoridade, efeito temporal e eventuais condições. Uma manifestação genérica desacompanhada de contexto identificável não será utilizada para inferir aprovação de outros documentos.

§ 2º Não se presumirá reconhecimento a partir de autorização de pesquisa, de elaboração, de depósito, de auditoria ou de aprovação de política de governança. Uma alteração de conteúdo posterior à auditoria deverá ser identificada e, conforme seu impacto, reapresentada para exame.

## 10. Custódia, segurança e publicidade

Art. 17. A preservação compreenderá controle de integridade, cópias independentes conforme autorização, verificação periódica de recuperabilidade, controle de acesso, gestão de formatos e referências persistentes. O versionamento Git auxilia esses controles, mas não assegura sozinho autenticidade, autoridade, permanência do acesso ou impossibilidade de alteração do histórico.

§ 1º O diagnóstico de proteção de branch, assinatura de commits, licenciamento, dados pessoais e mecanismos de cópia não autoriza mudança de configurações. Alterações de permissões, proteção, identidade de commit, licença, publicação de evidências privadas e reescrita de histórico exigem decisão específica, observadas as normas aplicáveis. Não se utilizará reescrita de histórico como correção ordinária.

§ 2º A publicidade do repositório não implica autorização de divulgação integral das fontes recebidas nem concessão automática de licença de reutilização. Antes da divulgação, avaliar direitos, pertinência, confidencialidade e minimização de dados. Quando a evidência não puder ser pública, indicar a modalidade de custódia e a limitação de verificação por terceiros.

## 11. Aplicação inicial e revisão da política

Art. 18. A implementação inicial observará inventário das versões existentes, preservação dos artefatos, proposta de migração física, registro de ocorrências comprovadas e reconciliação dos índices. Ocorrências anteriores serão identificadas como registros retrospectivos, distinguindo a data do fato da data efetiva de lançamento.

§ 1º Não se atribuirá retroativamente reconhecimento científico à formulação fundadora ou às suas revisões na ausência de decisão que o sustente. O depósito de uma candidata anterior será registrado como tal, sem modificar seus bytes para adequação retroativa a esta política.

§ 2º Inconsistências das normas internas anteriores e de seus registros serão tratadas por procedimentos próprios, preservando os atos e lançamentos históricos. A presente política não substitui nem modifica silenciosamente a Política de Governança Documental.

Art. 19. Esta política terá condição normativa determinada por ato expresso do responsável e pelo respectivo registro externo. A implementação dependerá das autorizações pertinentes, sem presunção de alteração de configurações nativas do ChatGPT ou do GitHub.

Art. 20. A revisão desta política produzirá redação distinta e seguirá as regras de aprovação, sucessão e preservação aplicáveis aos documentos normativos internos. As condições de sua vigência serão consultadas no Registro de Estado Normativo, e não inferidas da localização ou da data de elaboração do arquivo.

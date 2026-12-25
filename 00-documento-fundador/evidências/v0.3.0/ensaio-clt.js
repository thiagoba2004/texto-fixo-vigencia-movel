// TFVM-FUND 0.3.0 — ensaio funcional restrito; executar: node ensaio-clt.js
// Dados de transação são simulados. Não determina aplicabilidade jurídica.
const dados = {
  "regime": "Brasil",
  "fonte": "Lei 13.467/2017, arts. 5º I a/i e 6º; LC 95/1998 art. 8º §1º",
  "publicacao": "2017-07-14",
  "efeito": "2017-11-11",
  "registroSimulado": "2017-11-15",
  "alvos": [
    "CLT:384",
    "CLT:58:par3"
  ],
  "controle": [
    "CLT:58:caput"
  ]
};
const testes = [
  [
    "T1",
    "CLT:384",
    "2017-11-10",
    "2017-11-16",
    "revogacao_especifica",
    "nao_atingido_ate_data"
  ],
  [
    "T2",
    "CLT:384",
    "2017-11-11",
    "2017-11-16",
    "revogacao_especifica",
    "revogado"
  ],
  [
    "T3",
    "CLT:58:par3",
    "2017-11-12",
    "2017-11-16",
    "revogacao_especifica",
    "revogado"
  ],
  [
    "T4",
    "CLT:58:caput",
    "2017-11-12",
    "2017-11-16",
    "revogacao_especifica",
    "nao_atingido_pelo_ato"
  ],
  [
    "T5",
    "CLT:384",
    "2017-11-12",
    "2017-11-14",
    "revogacao_especifica",
    "indeterminado"
  ],
  [
    "T6",
    "CLT:384",
    "2017-11-12",
    "2017-11-15",
    "revogacao_especifica",
    "revogado"
  ],
  [
    "T7",
    "CLT:999",
    "2017-11-12",
    "2017-11-16",
    "revogacao_especifica",
    "indeterminado"
  ],
  [
    "T8",
    "CLT:384",
    "2017-11-12",
    "2017-11-16",
    "aplicabilidade",
    "indeterminado"
  ]
];
function consulta(d,alvo,tv,tr,predicado){if(predicado!=="revogacao_especifica"||tr<d.registroSimulado)return "indeterminado";if(d.alvos.includes(alvo))return tv<d.efeito?"nao_atingido_ate_data":"revogado";if(d.controle.includes(alvo))return "nao_atingido_pelo_ato";return "indeterminado";}
const resultados=testes.map(([id,a,v,r,p,expected])=>{const actual=consulta(dados,a,v,r,p);return {id,expected,actual,pass:actual===expected}});
console.log(JSON.stringify(resultados,null,2));
if(resultados.some(x=>!x.pass))process.exitCode=1;

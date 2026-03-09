import { useState, useMemo } from "react";

const C = {
  navy:"#1B3A5C",teal:"#1A6B6B",steel:"#2E75B6",red:"#C0392B",
  orange:"#D35400",green:"#1E8449",white:"#FFFFFF",lightBg:"#EAF2FB",
  tealBg:"#E6F4F4",grayBg:"#F5F5F5",warnBg:"#FDF2E9",redBg:"#FDEDEC",
  greenBg:"#EAFAF1",dark:"#1A1A1A",mid:"#555",light:"#999",border:"#DDD",
  inducao:"#154360",washout:"#117A65",purple:"#6C3483",brown:"#7D6608",
};

const stub = (o) => ({
  visao:[],topico:null,fases:[],indicacoes:[],monit:[],alertas:[],
  evidLabel:"EM ELABORAÇÃO",segLabel:"—",regLabel:"PESQUISA",
  evidencia:"⬜",seguranca:"⬜",regulatorio:"⬜",_empty:true,...o
});

// ─────────────────────────────────────────────────────────────
// DADOS CLÍNICOS
// ─────────────────────────────────────────────────────────────
const PEPTIDES = [

  // ══ GLP-1 / METABÓLICO ══
  {
    id:"retatrutide", name:"Retatrutide", cas:"2381612-47-9",
    alt:"LY3437943", classe:"Tri-agonista GLP-1/GIP/Glucagon",
    sub:"Tri-agonista GLP-1/GIP/GCG · Perda de peso superior a duplo-agonistas",
    categoria:"GLP-1 / Metabólico",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"FASE III (TRIUMPH-4)",segLabel:"MODERADO",regLabel:"PESQUISA — sem aprovação",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Tri-agonismo GLP-1/GIP/GCG · ↑ insulina glicose-dep. · ↓ apetite · ↑ gasto energético via GCG · lipólise hepática · ↓ esvaziamento gástrico"},
      {icon:"💉",label:"Indicações",desc:"Obesidade (IMC ≥30 ou ≥27 + comorbidade) · DM tipo 2 · Osteoartrite com excesso de peso · NASH (investigacional)"},
      {icon:"📊",label:"Eficácia",desc:"Perda de peso média -28,7% em 68 semanas (12 mg) · Redução HbA1c -2,02% · Alívio dor OA joelho -75,8% (TRIUMPH-4 2025)"},
      {icon:"⚡",label:"Diferencial",desc:"Superioridade em perda de peso vs. tirzepatida/semaglutida · Meia-vida ~6 dias (injeção semanal) · Aprovação esperada pós-2026"},
    ],
    topico:null,
    fases:[
      {tag:"TITULAÇÃO",cor:C.inducao,dose:"1–2 mg/sem",freq:"1×/semana SC",dur:"Sem 1–4",obs:"Período de tolerância GI — dose inicial para minimizar náusea/vômito"},
      {tag:"ESCALONAMENTO",cor:C.steel,dose:"4–8 mg/sem",freq:"1×/semana SC",dur:"Sem 5–16",obs:"Escalonar: 1→2→4→8 mg a cada 4 semanas conforme tolerância"},
      {tag:"DOSE PLENA",cor:C.teal,dose:"8–12 mg/sem",freq:"1×/semana SC",dur:"Sem 17+",obs:"Dose máxima dos trials (12 mg/sem) · Avaliar resposta e tolerabilidade"},
      {tag:"WASHOUT",cor:C.washout,dose:"—",freq:"Suspensão",dur:"~6 semanas",obs:"Meia-vida ~6 dias · Washout necessário pré-procedimento ou troca de classe"},
    ],
    indicacoes:[
      {nome:"Obesidade / perda de peso (IMC ≥30)",dose:"Início 1 mg → 12 mg/sem",freq:"1×/sem SC",dur:"48–68 semanas",evid:"🟡"},
      {nome:"Controle glicêmico DM tipo 2",dose:"4–12 mg/sem (escalonado)",freq:"1×/sem SC",dur:"Contínuo",evid:"🟡"},
      {nome:"Alívio dor osteoartrite joelho",dose:"8–12 mg/sem (associado perda de peso)",freq:"1×/sem SC",dur:"68 semanas",evid:"🟡"},
      {nome:"NASH / Esteatohepatite (investigacional)",dose:"12 mg/sem",freq:"1×/sem SC",dur:"Em estudo",evid:"🔴"},
    ],
    monit:[
      {nome:"Peso / IMC / CC",quando:"Mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"HbA1c + glicemia",quando:"Baseline · 3 meses · semestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Frequência cardíaca",quando:"Baseline · mensal (GCG ↑ FC +9 bpm)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Lipase / Amilase",quando:"Se dor abdominal (pancreatite)",prior:"obrig",priorLabel:"⛔ Se sintomas"},
      {nome:"Perfil lipídico / TGO/TGP",quando:"Baseline · 3 meses",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"TSH + calcitonina",quando:"Baseline · anual",prior:"obrig",priorLabel:"⛔ Obrigatório"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Histórico pessoal/familiar de NEM-2 · Carcinoma medular de tireoide · Pancreatite crônica ativa · Gastroparesia grave · IR grave"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Insulina/sulfonilureias: risco hipoglicemia → reduzir dose · Medicamentos orais: ↓ absorção por retardo gástrico"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Gestação: contraindicado · Pediátrico: sem dados · DM tipo 1: off-label"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Náusea (60–80%) · Vômito · Diarreia · ↑ FC (+9 bpm) · Descontinuação 15–25% em doses altas · Pancreatite (raro) · Colelitíase"},
    ],
  },

  {
    id:"tirzepatida", name:"Tirzepatida", cas:"2023788-19-2",
    alt:"Mounjaro, Zepbound", classe:"GLP-1 / GIP agonista dual",
    sub:"Agonista duplo GIP e GLP-1 · DM2 e obesidade · Aprovado FDA/ANVISA",
    categoria:"GLP-1 / Metabólico",
    evidencia:"🟢",seguranca:"🟡",regulatorio:"🟢",
    evidLabel:"ALTA",segLabel:"MODERADO",regLabel:"APROVADO FDA/ANVISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Agonista duplo GIP (alta afinidade nativa) + GLP-1R · ↑ insulina glicose-dep. · ↓ glucagon · ↓ esvaziamento gástrico · Modulação GIP → ↑ adiponectina · ↓ lipotoxicidade"},
      {icon:"💉",label:"Indicações",desc:"DM tipo 2 · Obesidade (IMC ≥30 ou ≥27 + comorbidade) · Redução risco CV (SURPASS-CVOT em curso)"},
      {icon:"📊",label:"Eficácia",desc:"SURMOUNT-1: -22,5% peso em 72 semanas (15 mg) · SURPASS-2 vs. semaglutida: ΔHbA1c -2,37% vs -1,86% · Aprovado FDA maio/2022 (DM2) e nov/2023 (obesidade)"},
      {icon:"⚡",label:"Diferencial",desc:"Primeiro agonista dual GIP+GLP-1 aprovado · Perda de peso superior à semaglutida · Meia-vida ~5 dias · Injeção semanal SC · Zepbound (obesidade) = Mounjaro (DM2)"},
    ],
    topico:null,
    fases:[
      {tag:"INDUÇÃO",cor:C.inducao,dose:"2,5 mg/sem",freq:"1×/semana SC",dur:"Sem 1–4",obs:"Dose de tolerância GI — não terapêutica · Minimizar náusea/vômito"},
      {tag:"TITULAÇÃO",cor:C.steel,dose:"5 mg/sem",freq:"1×/semana SC",dur:"Sem 5–8",obs:"Primeira dose terapêutica · Avaliar tolerância GI antes de escalonar"},
      {tag:"DOSE PLENA",cor:C.teal,dose:"10–15 mg/sem",freq:"1×/semana SC",dur:"Sem 9+",obs:"Escalonar +2,5 mg a cada 4 semanas · Dose máxima 15 mg/sem"},
      {tag:"WASHOUT",cor:C.washout,dose:"—",freq:"Suspensão",dur:"~5 semanas",obs:"Meia-vida ~5 dias · Washout pré-cirurgia ou troca de classe"},
    ],
    indicacoes:[
      {nome:"DM tipo 2 — controle glicêmico",dose:"5–15 mg/sem (escalonado)",freq:"1×/sem SC",dur:"Contínuo",evid:"🟢"},
      {nome:"Obesidade / perda de peso (IMC ≥30)",dose:"2,5 → 15 mg/sem",freq:"1×/sem SC",dur:"72 semanas+",evid:"🟢"},
      {nome:"Redução de risco cardiovascular",dose:"5–15 mg/sem",freq:"1×/sem SC",dur:"Contínuo",evid:"🟢"},
      {nome:"NASH / Esteatohepatite (investigacional)",dose:"10–15 mg/sem",freq:"1×/sem SC",dur:"Em estudo",evid:"🟡"},
    ],
    monit:[
      {nome:"HbA1c",quando:"Baseline · 3 · 6 meses · semestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Peso / IMC / CC",quando:"Mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia jejum",quando:"Baseline · mensal 1º trimestre",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Lipase / amilase",quando:"Se dor abdominal",prior:"obrig",priorLabel:"⛔ Se sintomas"},
      {nome:"Função renal (eGFR)",quando:"Baseline · anual",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"TSH + calcitonina",quando:"Baseline · anual",prior:"obrig",priorLabel:"⛔ Obrigatório"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"NEM tipo 2 · Carcinoma medular de tireoide · Pancreatite crônica ativa"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Insulina/sulfonilureias: risco hipoglicemia → reduzir dose · Medicamentos orais: ↓ absorção por retardo gástrico"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Varfarina: monitorar INR · Contraceptivos orais: ↓ absorção 1ºs meses"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Gestação: contraindicado · Pediátrico <12a: sem dados · DM tipo 1: off-label"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Náusea (17–44%) · Diarreia · Vômito · Constipação · Pancreatite (raro) · Colelitíase · Sarcopenia potencial"},
    ],
  },

  {
    id:"semaglutida",name:"Semaglutida",cas:"910463-68-2",
    alt:"Ozempic, Wegovy, Rybelsus",classe:"GLP-1 agonista (ação prolongada)",
    sub:"Agonista GLP-1R semanal · Aprovado DM2 e obesidade",
    categoria:"GLP-1 / Metabólico",
    evidencia:"🟢",seguranca:"🟡",regulatorio:"🟢",
    evidLabel:"ALTA",segLabel:"MODERADO",regLabel:"APROVADO FDA/ANVISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Agonista GLP-1R · ↑ insulina glicose-dependente · ↓ glucagon · ↓ esvaziamento gástrico · ↓ apetite central · Meia-vida ~7 dias"},
      {icon:"💉",label:"Indicações SC",desc:"DM tipo 2 · Obesidade (IMC ≥30 ou ≥27 + comorbidade) · Redução de risco cardiovascular (SUSTAIN-6)"},
      {icon:"💊",label:"Via Oral",desc:"Rybelsus 7–14 mg/dia · Absorção exige jejum rigoroso 30 min · Biodisponibilidade ~1%"},
      {icon:"⚡",label:"Diferencial",desc:"Única molécula aprovada SC e oral · Redução média ~15% do peso em 68 semanas (Wegovy 2,4 mg)"},
    ],
    topico:null,
    fases:[
      {tag:"INDUÇÃO",cor:C.inducao,dose:"0,25 mg/sem",freq:"1×/semana SC",dur:"Sem 1–4",obs:"Período de tolerância GI — dose NÃO terapêutica"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"0,5–1,0 mg/sem",freq:"1×/semana SC",dur:"Sem 5–12",obs:"Titular conforme tolerância e resposta glicêmica/peso"},
      {tag:"DOSE PLENA",cor:C.teal,dose:"1,7–2,4 mg/sem",freq:"1×/semana SC",dur:"Sem 13+",obs:"Dose máxima obesidade (Wegovy 2,4 mg/sem)"},
      {tag:"WASHOUT",cor:C.washout,dose:"—",freq:"Suspensão",dur:"5 semanas",obs:"Meia-vida ~7 dias · Washout obrigatório pré-cirurgia"},
    ],
    indicacoes:[
      {nome:"DM tipo 2 — controle glicêmico",dose:"0,5–1,0 mg/sem",freq:"1×/sem SC",dur:"Contínuo",evid:"🟢"},
      {nome:"Obesidade (IMC ≥30)",dose:"2,4 mg/sem",freq:"1×/sem SC",dur:"Contínuo",evid:"🟢"},
      {nome:"Redução de risco cardiovascular",dose:"1,0 mg/sem",freq:"1×/sem SC",dur:"Contínuo",evid:"🟢"},
      {nome:"NASH / Esteatohepatite",dose:"2,4 mg/sem",freq:"1×/sem SC",dur:"72 semanas",evid:"🟡"},
    ],
    monit:[
      {nome:"HbA1c",quando:"Baseline · 3 · 6 meses · semestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia jejum",quando:"Baseline · mensal 1º trimestre",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Peso / IMC",quando:"Mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Lipase / amilase",quando:"Se dor abdominal",prior:"obrig",priorLabel:"⛔ Se sintomas"},
      {nome:"Função renal (eGFR)",quando:"Baseline · anual ou desidratação",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"TSH + calcitonina",quando:"Baseline · anual (NEM-2/MTC)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"NEM tipo 2 · Carcinoma medular de tireoide · Pancreatite crônica ativa"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Insulina/sulfonilureias: risco hipoglicemia → reduzir dose · Medicamentos orais: ↓ absorção por retardo gástrico"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Varfarina: monitorar INR · Contraceptivos orais: ↓ absorção primeiros meses"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Gestação: contraindicado · Pediátrico <12a · DM tipo 1: off-label"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Náusea (44%) · Vômito · Diarreia · Constipação · Pancreatite (raro) · Colelitíase · Perda de massa muscular"},
    ],
  },

  {
    id:"cagrilintida", name:"Cagrilintida", cas:"2381295-44-3",
    alt:"AM833", classe:"Análogo de amilina longa ação",
    sub:"Análogo de amilina de ação prolongada · Combinado com semaglutida (CagriSema)",
    categoria:"GLP-1 / Metabólico",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"FASE III (REDEFINE)",segLabel:"MODERADO",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Análogo de amilina (hormônio co-secretado com insulina) · Liga-se a receptores amilina (CTR+RAMP) hipotalâmicos · ↓ apetite e esvaziamento gástrico · ↑ saciedade pós-prandial · Sem ação GLP-1R direta"},
      {icon:"💉",label:"Indicações",desc:"Obesidade (combinado com semaglutida = CagriSema) · DM tipo 2 · Síndrome metabólica · Complemento a agonistas GLP-1 por mecanismo independente"},
      {icon:"📊",label:"Eficácia",desc:"REDEFINE-1: CagriSema 2,4/2,4 mg → -22,7% peso em 68 semanas · Monoterapia cagrilintida: -15,6% em 26 semanas (dose 4,5 mg/sem)"},
      {icon:"⚡",label:"Diferencial",desc:"Mecanismo complementar ao GLP-1R (amilina independente) · Meia-vida ~7–8 dias · Injeção semanal · Sinergia com semaglutida sem duplicidade de receptor"},
    ],
    topico:null,
    fases:[
      {tag:"TITULAÇÃO",cor:C.inducao,dose:"0,3 mg/sem",freq:"1×/semana SC",dur:"Sem 1–4",obs:"Início gradual para minimizar GI · Dose inicial de tolerância"},
      {tag:"ESCALONAMENTO",cor:C.steel,dose:"0,6–1,2 mg/sem",freq:"1×/semana SC",dur:"Sem 5–12",obs:"Escalonar a cada 4 semanas: 0,3→0,6→1,2→2,4→4,5 mg conforme tolerância"},
      {tag:"DOSE PLENA",cor:C.teal,dose:"2,4–4,5 mg/sem",freq:"1×/semana SC",dur:"Sem 13+",obs:"Dose máxima trials CagriSema: 2,4 mg · Monoterapia até 4,5 mg/sem"},
      {tag:"WASHOUT",cor:C.washout,dose:"—",freq:"Suspensão",dur:"~6 semanas",obs:"Meia-vida ~7–8 dias · Washout antes de troca ou procedimento"},
    ],
    indicacoes:[
      {nome:"Obesidade — CagriSema (+ sema 2,4 mg)",dose:"2,4 mg/sem cagrilintida",freq:"1×/sem SC",dur:"68 semanas",evid:"🟡"},
      {nome:"Obesidade — monoterapia",dose:"0,3–4,5 mg/sem",freq:"1×/sem SC",dur:"26–52 semanas",evid:"🟡"},
      {nome:"DM tipo 2 (adjuvante)",dose:"1,2–2,4 mg/sem",freq:"1×/sem SC",dur:"Contínuo",evid:"🟡"},
    ],
    monit:[
      {nome:"Peso / IMC",quando:"Mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia / HbA1c",quando:"Baseline · 3 meses",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Lipase / amilase",quando:"Se dor abdominal",prior:"obrig",priorLabel:"⛔ Se sintomas"},
      {nome:"Cálcio sérico",quando:"Baseline (receptor CTR também em osso/rim)",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Pancreatite ativa · Gestação · Lactação · Pediátrico: sem dados"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Insulina: monitorar glicemia rigorosamente em DM2 · Semaglutida: dose individualizada em CagriSema"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Náusea (46%) · Vômito · Diarreia · Reações no local de injeção · Hipoglicemia em DM2 (associada insulina)"},
    ],
  },

  {
    id:"orforglipron", name:"Orforglipron", cas:"2381294-75-3",
    alt:"LY3502970", classe:"GLP-1 agonista oral (não peptídico)",
    sub:"Agonista GLP-1R oral de pequena molécula · Sem restrição alimentar",
    categoria:"GLP-1 / Metabólico",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"FASE III (ACHIEVE, ATTAIN)",segLabel:"MODERADO",regLabel:"PESQUISA — pré-aprovação",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Molécula orgânica pequena (não peptídica) · Agonista GLP-1R allostérico · Mesma via de sinalização que semaglutida/liraglutida · Biodisponibilidade oral sem restrição de jejum"},
      {icon:"💉",label:"Indicações",desc:"Obesidade · DM tipo 2 · Alternativa oral sem insulina para populações que recusam injeções"},
      {icon:"📊",label:"Eficácia",desc:"ATTAIN-1 (DM2): -1,3% HbA1c em 26 semanas · ACHIEVE-1 (obesidade): -14,7% peso em 36 semanas (36 mg/dia) · Sem restrição alimentar diferencia de semaglutida oral"},
      {icon:"⚡",label:"Diferencial",desc:"Única pequena molécula GLP-1R em fase III avançada · Comprimido diário sem necessidade de jejum (vs. Rybelsus) · Estrutura não peptídica = estável ao calor/digestão"},
    ],
    topico:null,
    fases:[
      {tag:"TITULAÇÃO",cor:C.inducao,dose:"3 mg/dia",freq:"1×/dia oral",dur:"Sem 1–4",obs:"Dose de tolerância GI · Tomar com ou sem alimentos"},
      {tag:"ESCALONAMENTO",cor:C.steel,dose:"12–24 mg/dia",freq:"1×/dia oral",dur:"Sem 5–16",obs:"Escalonar a cada 4 semanas: 3→6→12→24→36 mg conforme tolerância"},
      {tag:"DOSE PLENA",cor:C.teal,dose:"36 mg/dia",freq:"1×/dia oral",dur:"Sem 17+",obs:"Dose máxima estudada · Verificar resposta e tolerabilidade a cada consulta"},
    ],
    indicacoes:[
      {nome:"Obesidade / perda de peso",dose:"3–36 mg/dia (escalonado)",freq:"1×/dia oral",dur:"36+ semanas",evid:"🟡"},
      {nome:"DM tipo 2 — controle glicêmico",dose:"3–24 mg/dia",freq:"1×/dia oral",dur:"Contínuo",evid:"🟡"},
    ],
    monit:[
      {nome:"HbA1c / Glicemia",quando:"Baseline · 3 meses",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Peso / IMC",quando:"Mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Função hepática",quando:"Baseline · 3 meses",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Lipase",quando:"Se dor abdominal",prior:"obrig",priorLabel:"⛔ Se sintomas"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"NEM tipo 2 · Carcinoma medular de tireoide · Pancreatite ativa · Gestação"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Sulfonilureias/insulina: risco hipoglicemia → reduzir dose · Inibidores CYP: monitorar exposição"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Náusea (38%) · Vômito · Diarreia · Constipação · Descontinuação GI (~8–12%) · Pancreatite (raro)"},
    ],
  },

  // ══ SECRETAGOGOS GH ══
  {
    id:"cjc1295-dac",name:"CJC-1295 c/ DAC",cas:"863288-34-0",
    alt:"DAC:GRF",classe:"GHRH análogo + DAC (ação prolongada)",
    sub:"Análogo GHRH · Drug Affinity Complex · Meia-vida ~6–8 dias",
    categoria:"Secretagogo GH",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"ESTUDOS CLÍNICOS 2006",segLabel:"MODERADO",regLabel:"PESQUISA / OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Análogo GHRH 29aa · DAC → liga-se à albumina sérica → meia-vida ~6–8 dias · Liberação sustentada GH (↑ 2–10× por 6+ dias) e IGF-1 (↑ 1,5–3× por 9–28 dias)"},
      {icon:"💉",label:"Indicações",desc:"Anti-envelhecimento · Regeneração tecidual · Perda de gordura · Recuperação muscular · Densidade óssea"},
      {icon:"📊",label:"Eficácia",desc:"Teichman 2006: Dose única ↑ GH 2–10× por 6+ dias · IGF-1 elevado até 28 dias com doses múltiplas · Pulsatilidade preservada"},
      {icon:"⚡",label:"Diferencial",desc:"Conveniente (1–2×/semana) · Liberação sustentada vs. pulsos fisiológicos sem DAC · Risco maior de dessensibilização que sem DAC"},
    ],
    topico:null,
    fases:[
      {tag:"INDUÇÃO",cor:C.inducao,dose:"1 mg/semana",freq:"1×/semana SC",dur:"Sem 1–4",obs:"Dose inicial · Monitorar IGF-1 ao fim do 1º mês"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"1–2 mg/semana",freq:"1–2×/sem SC",dur:"Sem 5–12",obs:"Ajustar por IGF-1 (meta: limite superior faixa etária normal)"},
      {tag:"PAUSA",cor:C.washout,dose:"—",freq:"Suspensão",dur:"2–4 semanas",obs:"Pausas obrigatórias para evitar downregulation hipofisário"},
    ],
    indicacoes:[
      {nome:"Estimulação GH / anti-envelhecimento",dose:"1–2 mg/sem",freq:"1×/sem SC",dur:"8–12 sem (ciclos)",evid:"🟡"},
      {nome:"Recuperação muscular / composição corporal",dose:"1 mg/sem",freq:"1×/sem SC",dur:"8–12 semanas",evid:"🔴"},
      {nome:"Densidade óssea / regeneração",dose:"1–2 mg/sem",freq:"1×/sem SC",dur:"12–24 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"IGF-1",quando:"Baseline · 4 semanas · cada 8 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia em jejum",quando:"Baseline · mensal (GH → RI)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Prolactina / Cortisol",quando:"Baseline · se sintomas (com DAC > risco)",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"TSH / T4 livre",quando:"Baseline · semestral (GH pode mascarar hipotireoidismo)",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa (risco mitogênico via IGF-1) · Gestação · Lactação"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Corticosteroides: antagonizam efeito GH · Insulina: risco hipoglicemia em combinação"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Hormônios tireoidianos: GH pode mascarar hipotireoidismo latente"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Pediátrico: evitar (eixo GH sensível) · Idosos: iniciar com dose mínima · DM: monitorar glicemia rigorosamente"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Retenção hídrica · Flushing · Fadiga · ↑ prolactina/cortisol (mais com DAC) · Dor no local · Dessensibilização hipofisária"},
    ],
  },

  {
    id:"cjc1295-nodac",name:"CJC-1295 s/ DAC",cas:"863288-34-0",
    alt:"Mod GRF(1-29)",classe:"GHRH análogo ação curta (pulsátil)",
    sub:"Análogo GHRH sem DAC · Meia-vida ~30 min · Pulsos fisiológicos de GH",
    categoria:"Secretagogo GH",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"PROTOCOLOS DE PESQUISA",segLabel:"MODERADO",regLabel:"PESQUISA / OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Análogo GHRH 29aa sem DAC · Meia-vida ~30 min · Promove pulsos GH mais fisiológicos · Mimetiza liberação natural pulsátil"},
      {icon:"💉",label:"Indicações",desc:"Anti-envelhecimento · Recuperação muscular · Sono · Composição corporal · Frequentemente combinado com Ipamorelin"},
      {icon:"📊",label:"Sinergia",desc:"Sem DAC + Ipamorelin = stack clássico: GHRH amplifica resposta hipofisária + GHRP induz liberação sem ↑ prolactina/cortisol"},
      {icon:"⚡",label:"Diferencial",desc:"Pulsos mais fisiológicos que com DAC · Menor risco dessensibilização · Requer injeções mais frequentes (1–3×/dia)"},
    ],
    topico:null,
    fases:[
      {tag:"INDUÇÃO",cor:C.inducao,dose:"100 mcg/inj.",freq:"1×/dia SC (noturno)",dur:"Sem 1–4",obs:"Início noturno para mimetizar pico GH fisiológico · Em jejum"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"100–300 mcg/inj.",freq:"1–3×/dia SC",dur:"Sem 5–12",obs:"Protocolo 5 dias on / 2 off para evitar dessensibilização"},
      {tag:"PAUSA",cor:C.washout,dose:"—",freq:"Suspensão",dur:"2–4 semanas",obs:"Pausas regulares entre ciclos de 8–12 semanas"},
    ],
    indicacoes:[
      {nome:"Estimulação GH pulsátil / anti-envelhecimento",dose:"100–300 mcg/inj.",freq:"1–3×/dia SC",dur:"8–12 sem",evid:"🟡"},
      {nome:"Stack com Ipamorelin (sinergia)",dose:"100–200 mcg cada",freq:"1–2×/dia SC",dur:"8–12 semanas",evid:"🟡"},
      {nome:"Melhora do sono / recuperação noturna",dose:"200 mcg (noturno)",freq:"1×/dia SC",dur:"4–12 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"IGF-1",quando:"Baseline · 4 semanas · cada 8 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia em jejum",quando:"Baseline · mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Prolactina / Cortisol",quando:"Baseline · se sintomas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"TSH",quando:"Baseline · semestral",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Gestação · Lactação"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Corticosteroides: antagonizam efeito GH · Insulina: monitorar glicemia"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Pediátrico: evitar · DM: monitorar glicemia rigorosamente"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Dor no local · Flushing transitório · Retenção hídrica leve · Dessensibilização com uso prolongado sem pausa"},
    ],
  },

  {
    id:"ipamorelin",name:"Ipamorelin",cas:"170851-70-4",
    alt:"Aib-His-D-2-Nal-D-Phe-Lys-NH₂",classe:"GHRP 3ª geração (seletivo)",
    sub:"Pentapeptídeo secretagogo GH · Seletivo · Mínimo efeito prolactina/cortisol",
    categoria:"Secretagogo GH",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"ESTUDOS FASE I-II",segLabel:"FAVORÁVEL",regLabel:"PESQUISA / OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Liga-se ao GHS-R1a (receptor grelina) na hipófise · ↑ AMPc → liberação de GH dose-dependente · Seletividade: sem ↑ significativo de prolactina, cortisol, ACTH ou glicose"},
      {icon:"💉",label:"Indicações",desc:"Recuperação muscular e tendínea · Melhora do sono · Anti-envelhecimento · Composição corporal · Lipólise moderada"},
      {icon:"📊",label:"Eficácia",desc:"Fase I-II: Pico GH 10–15× basal · ↑ IGF-1 · Sem elevação de prolactina/cortisol em doses até 100 mcg/kg (Raun 1998)"},
      {icon:"⚡",label:"Diferencial",desc:"GHRP mais seletivo da classe · Vantagem vs. GHRP-6 (↑ apetite) e GHRP-2 (↑ prolactina) · Ideal para protocolos longos"},
    ],
    topico:null,
    fases:[
      {tag:"INDUÇÃO",cor:C.inducao,dose:"100 mcg/inj.",freq:"1×/dia SC (noturno)",dur:"Sem 1–4",obs:"Início conservador · Monitorar tolerância e IGF-1"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"200–300 mcg/inj.",freq:"1–3×/dia SC",dur:"Sem 5–12",obs:"Protocolo 5 on/2 off · Pós-treino e/ou noturno"},
      {tag:"PAUSA",cor:C.washout,dose:"—",freq:"Suspensão",dur:"2–4 semanas",obs:"Entre ciclos para evitar dessensibilização hipofisária"},
    ],
    indicacoes:[
      {nome:"Estimulação GH / recuperação muscular",dose:"100–300 mcg/inj.",freq:"1–3×/dia SC",dur:"8–12 sem",evid:"🟡"},
      {nome:"Stack com CJC-1295 sem DAC",dose:"100–200 mcg Ipam + 100–200 mcg CJC",freq:"1–2×/dia SC",dur:"8–12 semanas",evid:"🟡"},
      {nome:"Melhora do sono (ondas lentas)",dose:"200–300 mcg (noturno)",freq:"1×/dia SC",dur:"4–12 semanas",evid:"🔴"},
      {nome:"Anti-envelhecimento / eficiência celular",dose:"200 mcg",freq:"1–2×/dia SC",dur:"Ciclos supervisionados",evid:"🔴"},
    ],
    monit:[
      {nome:"IGF-1",quando:"Baseline · 4 semanas · cada 8 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Prolactina",quando:"Baseline · 4 semanas (confirmar seletividade)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia em jejum",quando:"Baseline · mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Cortisol matinal",quando:"Baseline · se sintomas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa hipotálamo-hipofisária · Gestação · Lactação"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Combinação com DAC CJC: risco de dessensibilização mais rápida · Corticosteroides: antagonismo"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Pediátrico: evitar · DM: monitorar glicemia · Idosos: iniciar com 100 mcg"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Flushing · Dor no local de injeção · Fome moderada (< GHRP-6) · Dessensibilização hipofisária em uso prolongado sem pausa"},
    ],
  },

  {
    id:"hexarelina", name:"Hexarelina", cas:"140703-51-1",
    alt:"Examorelin", classe:"GHRP hexapeptídeo / Cardioprotetor",
    sub:"Secretagogo GH potente · Ação cardiotrópica adicional via CD36",
    categoria:"Secretagogo GH",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"FASE I-II (cardioprotecção)",segLabel:"MODERADO",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Hexapeptídeo sintético (His-D-2-MeTrp-Ala-Trp-D-Phe-Lys-NH₂) · Liga-se a GHS-R1a → ↑ pulso GH · Ação adicional: ativa receptor CD36 cardíaco → cardioproteção independente de GH · Agonismo mais potente que GHRP-6"},
      {icon:"💉",label:"Indicações",desc:"Estimulação GH / IGF-1 · Cardioproteção (insuficiência cardíaca, proteção isquêmica) · Recuperação muscular · Anti-envelhecimento"},
      {icon:"📊",label:"Eficácia",desc:"Pico GH superior a GHRP-6 e ipamorelin em doses equivalentes · Estudo Ghigo 1994: ↑ GH e IGF-1 significativo · Efeito cardioprotetor confirmado em modelos animais e pequenos estudos humanos"},
      {icon:"⚡",label:"Diferencial",desc:"Cardioproteção independente de GH via CD36 · Mais potente que GHRP-6 e ipamorelin · Maior risco de taquifilaxia · ↑ prolactina e cortisol (> ipamorelin)"},
    ],
    topico:null,
    fases:[
      {tag:"INDUÇÃO",cor:C.inducao,dose:"100 mcg/inj.",freq:"1×/dia SC (noturno)",dur:"Sem 1–4",obs:"Início conservador · Maior potência exige cautela na titulação vs. ipamorelin"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"100–200 mcg/inj.",freq:"2–3×/dia SC",dur:"Sem 5–12",obs:"Protocolo 5 on/2 off · Monitorar prolactina e cortisol por ser menos seletivo"},
      {tag:"PAUSA",cor:C.washout,dose:"—",freq:"Suspensão",dur:"2–4 semanas",obs:"Pausas obrigatórias entre ciclos — maior risco de dessensibilização que ipamorelin"},
    ],
    indicacoes:[
      {nome:"Estimulação GH / anti-envelhecimento",dose:"100–200 mcg/inj.",freq:"2–3×/dia SC",dur:"8–12 semanas",evid:"🟡"},
      {nome:"Cardioproteção / insuficiência cardíaca",dose:"100 mcg",freq:"2×/dia SC",dur:"4–12 semanas",evid:"🟡"},
      {nome:"Recuperação muscular",dose:"100–200 mcg",freq:"1–2×/dia SC",dur:"8–12 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"IGF-1",quando:"Baseline · 4 semanas · cada 8 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Prolactina / Cortisol",quando:"Baseline · 4 semanas (menos seletivo que ipamorelin)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia em jejum",quando:"Baseline · mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"ECG / Função cardíaca",quando:"Baseline se uso cardioprotecção",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Gestação · Lactação · Arritmia grave não controlada"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Corticosteroides: antagonizam GH · Insulina: monitorar glicemia rigorosamente"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"↑ Prolactina → cautela em prolactinoma ou uso de antipsicóticos"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"DM: monitoramento rigoroso · Idosos cardiopatas: iniciar 50 mcg com ECG basal"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"↑ Prolactina e cortisol (> ipamorelin) · Fome · Flushing · Retenção hídrica · Dessensibilização hipofisária · Dor no local"},
    ],
  },
  {
    id:"ghrp6", name:"GHRP-6", cas:"87616-84-0",
    alt:"His-DTrp-Ala-Trp-DPhe-Lys-NH₂", classe:"GHRP / Secretagogo GH",
    sub:"Hexapeptídeo secretagogo GH · Estimula apetite via grelina",
    categoria:"Secretagogo GH",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"FASE I-II",segLabel:"MODERADO",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Hexapeptídeo sintético · Liga-se a GHS-R1a (receptor grelina) na hipófise e hipotálamo · ↑ pulso GH dose-dependente · Estimula apetite centralmente · ↑ motilidade gástrica via receptor grelina GI"},
      {icon:"💉",label:"Indicações",desc:"Estimulação GH / anti-envelhecimento · Recuperação muscular · Déficit GH em adultos · Estimulação de apetite em caquexia · Frequentemente combinado com CJC-1295"},
      {icon:"📊",label:"Eficácia",desc:"Dose-resposta documentada: 1–2 μg/kg SC eleva GH significativamente · ↑ IGF-1 com uso repetido · Efeito orexigênico marcado (maior que ipamorelin) · Pulsatilidade preservada com ciclos"},
      {icon:"⚡",label:"Diferencial",desc:"Mais barato e amplamente estudado que ipamorelin · Desvantagem: ↑ apetite pronunciado e ↑ cortisol/prolactina · Adequado para recuperação de peso/massa magra"},
    ],
    topico:null,
    fases:[
      {tag:"INDUÇÃO",cor:C.inducao,dose:"100 mcg/inj.",freq:"1×/dia SC (noturno)",dur:"Sem 1–4",obs:"Início noturno · Em jejum · Antecipar aumento de fome pós-injeção"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"100–300 mcg/inj.",freq:"1–3×/dia SC",dur:"Sem 5–12",obs:"5 on/2 off · Pós-treino e noturno · Maior fome pode ser vantagem em atletas"},
      {tag:"PAUSA",cor:C.washout,dose:"—",freq:"Suspensão",dur:"2–4 semanas",obs:"Entre ciclos de 8–12 semanas"},
    ],
    indicacoes:[
      {nome:"Estimulação GH / anti-envelhecimento",dose:"100–300 mcg/inj.",freq:"2–3×/dia SC",dur:"8–12 semanas",evid:"🟡"},
      {nome:"Estimulação de apetite / caquexia",dose:"100–200 mcg",freq:"3×/dia SC",dur:"4–12 semanas",evid:"🟡"},
      {nome:"Stack com CJC-1295 sem DAC",dose:"100–300 mcg GHRP-6 + 100–200 mcg CJC",freq:"1–3×/dia SC",dur:"8–12 semanas",evid:"🟡"},
    ],
    monit:[
      {nome:"IGF-1",quando:"Baseline · 4 semanas · cada 8 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Prolactina / Cortisol",quando:"Baseline · 4 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia em jejum",quando:"Baseline · mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Peso / Composição corporal",quando:"Mensal",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Gestação · Lactação"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Corticosteroides: antagonismo GH · Insulina: risco hipoglicemia"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"↑ Cortisol pode interferir com terapia anti-inflamatória · ↑ Prolactina: cautela em hiperprolactinemia"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Obesidade ativa: uso cauteloso (↑ apetite) · DM: monitoramento rigoroso · Pediátrico: contraindicado"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Aumento de fome (marcado) · ↑ Prolactina e cortisol · Flushing · Retenção hídrica · Dor no local · Dessensibilização com uso prolongado"},
    ],
  },

  {
    id:"mk677",name:"MK-677 / Ibutamoren",cas:"159634-47-6",
    alt:"Ibutamoren Mesilato, Nutrobal",classe:"Secretagogo GH oral (não peptídico)",
    sub:"Mimético da grelina oral · Estimula pulsos GH e ↑ IGF-1",
    categoria:"Secretagogo GH",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"MODERADA (pequenos estudos)",segLabel:"MODERADO",regLabel:"PESQUISA / OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Mimético não peptídico da grelina · Liga-se ao GHS-R1a · ↑ GH endógeno e IGF-1 · Via oral com alta biodisponibilidade"},
      {icon:"💊",label:"Via Oral",desc:"Comprimido/cápsula diário · Não requer injeção · Biodisponibilidade oral elevada · Meia-vida ~24h"},
      {icon:"📊",label:"Eficácia",desc:"Estudos clínicos: ↑ IGF-1 · Melhora composição corporal · Preservação de massa magra em dieta hipocalórica"},
      {icon:"⚡",label:"Diferencial",desc:"Única via oral entre secretagogos GH · Conveniente para uso prolongado · Estimula apetite (considerar na escolha)"},
    ],
    topico:null,
    fases:[
      {tag:"INDUÇÃO",cor:C.inducao,dose:"12,5 mg/dia",freq:"1×/dia oral",dur:"Sem 1–2",obs:"Iniciar com dose baixa para adaptar ao ↑ apetite e retenção hídrica"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"25 mg/dia",freq:"1×/dia oral",dur:"Sem 3–24",obs:"Dose mais estudada · Tomar à noite (pico GH noturno)"},
      {tag:"PAUSA",cor:C.washout,dose:"—",freq:"Suspensão",dur:"4–8 semanas",obs:"Avaliar IGF-1 após 3 meses de uso para ajuste de ciclo"},
    ],
    indicacoes:[
      {nome:"Estimulação GH oral / composição corporal",dose:"25 mg/dia",freq:"1×/dia oral",dur:"3–6 meses (ciclos)",evid:"🟡"},
      {nome:"Preservação massa magra em déficit calórico",dose:"25 mg/dia",freq:"1×/dia oral",dur:"12–24 semanas",evid:"🟡"},
      {nome:"Anti-envelhecimento / IGF-1 longevidade",dose:"12,5–25 mg/dia",freq:"1×/dia oral",dur:"Ciclos supervisionados",evid:"🔴"},
    ],
    monit:[
      {nome:"IGF-1",quando:"Baseline · 4 semanas · cada 3 meses",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia / HbA1c",quando:"Baseline · a cada 3 meses (GH → resistência insulínica)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Prolactina",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Peso / composição corporal",quando:"Mensal",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Gestação · DM tipo 2 não controlado · Edema grave"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Insulina/hipoglicemiantes: GH antagoniza → monitorar · Corticosteroides: efeito aditivo retenção hídrica"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Idosos: iniciar 12,5 mg (↑ sensibilidade) · Obesos: cautela — já tem resistência insulínica basal"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"↑ Apetite (common) · Retenção hídrica · Letargia inicial · Adormecimento de extremidades · ↑ resistência à insulina em uso prolongado"},
    ],
  },

  // ══ HGH / ANÁLOGOS ══
  {
    id:"somatropina",name:"Somatropina (HGH)",cas:"12629-01-5",
    alt:"Genotropin, Norditropin, Humatrope",classe:"Hormônio crescimento recombinante",
    sub:"rhGH 191aa · Reposição em deficiência comprovada · Off-label: antienvelhecimento",
    categoria:"HGH / Análogos",
    evidencia:"🟢",seguranca:"🟡",regulatorio:"🟢",
    evidLabel:"ALTA (deficiência GH)",segLabel:"MODERADO",regLabel:"APROVADO FDA/ANVISA (indicações específicas)",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Peptídeo 191aa · Liga-se GHR → JAK2/STAT5 · Efeitos diretos: lipólise, síntese proteica · Efeitos via IGF-1: crescimento ósseo/muscular, anabolismo"},
      {icon:"💉",label:"Indicações Aprovadas",desc:"Deficiência GH adulta comprovada · HIV/caquexia · Síndrome intestino curto · Turner/Prader-Willi (pediátrico)"},
      {icon:"📊",label:"Eficácia (Deficiência GH)",desc:"RCTs: ↑ massa magra 2–5 kg · ↓ gordura 4–6 kg · ↑ densidade óssea · ↑ qualidade de vida (Endocrine Society guidelines)"},
      {icon:"⚡",label:"Diferencial",desc:"Off-label antienvelhecimento DESACONSELHADO por Endocrine Society · Preferir estimuladores endógenos (GHRH/GHRP) · Riscos oncológicos/metabólicos"},
    ],
    topico:null,
    fases:[
      {tag:"INÍCIO",cor:C.inducao,dose:"0,1–0,3 mg/dia",freq:"Diário SC (noturno)",dur:"4–8 semanas",obs:"Titular por IGF-1 · Meta: limite superior faixa etária normal"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"Titular por IGF-1",freq:"Diário SC",dur:"Contínuo (deficiência)",obs:"Ajuste semestral · Dose mínima eficaz sempre preferida"},
      {tag:"OFF-LABEL",cor:C.brown,dose:"1–4 UI/dia",freq:"Diário SC",dur:"3–6 meses",obs:"NÃO RECOMENDADO em adultos saudáveis · Risco > benefício"},
    ],
    indicacoes:[
      {nome:"Deficiência GH adulta comprovada",dose:"0,1–0,3 mg/dia (titular por IGF-1)",freq:"Diário SC",dur:"Contínuo",evid:"🟢"},
      {nome:"Caquexia / HIV / intestino curto",dose:"0,1–0,4 mg/dia",freq:"Diário SC",dur:"Conforme resposta",evid:"🟢"},
      {nome:"Recuperação muscular / regeneração",dose:"1–2 UI/dia",freq:"Diário SC",dur:"3–12 meses",evid:"🟡"},
      {nome:"Off-label antienvelhecimento",dose:"1–4 UI/dia",freq:"Diário SC",dur:"Ciclos curtos",evid:"🔴"},
    ],
    monit:[
      {nome:"IGF-1",quando:"Baseline · 4–6 semanas · semestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia / HbA1c",quando:"Baseline · 3 meses · semestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Hemograma completo",quando:"Baseline · anual",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"TSH / T4 livre",quando:"Baseline · semestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"PSA (homens >40a)",quando:"Baseline · anual",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Densitometria óssea",quando:"Baseline · anual (deficiência)",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Retinopatia diabética proliferativa · Hipertensão intracraniana · Síndrome Prader-Willi com obesidade grave"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Insulina/hipoglicemiantes: GH antagoniza → ajustar doses · Corticosteroides: antagonismo do efeito GH"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Varfarina: GH pode ↑ metabolismo → monitorar INR · Hormônios sexuais: interação metabólica"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Adultos saudáveis: DESACONSELHADO (Endocrine Society) · DM: monitoramento rigoroso · Idosos: doses menores"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Edema periférico · Artralgia · Síndrome do túnel do carpo · Hiperglicemia · Hipertensão intracraniana (raro) · Risco câncer colorretal/prostático (uso prolongado)"},
    ],
  },

  {
    id:"hgh176191",name:"HGH Frag 176-191",cas:"221231-10-3",
    alt:"AOD9604 (relacionado)",classe:"Fragmento C-terminal GH (lipolítico)",
    sub:"Fragmento lipolítico 16aa · Sem efeito IGF-1 · Lipólise seletiva",
    categoria:"HGH / Análogos",
    evidencia:"🔴",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"BAIXA (rejeitado FDA 2007)",segLabel:"FAVORÁVEL",regLabel:"PESQUISA / OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Fragmento Tyr176–Phe191 do hGH · Estimula lipase sensível a hormônios nos adipócitos · Inibe lipogênese · Sem ↑ IGF-1, glicose ou crescimento ósseo"},
      {icon:"💉",label:"Indicações",desc:"Redução de gordura corporal/visceral · Síndrome metabólica · Regeneração de cartilagem (AOD/HA) · Composição corporal"},
      {icon:"📊",label:"Eficácia",desc:"Ensaios Fase II/III (2000s): Redução modesta 1–2 kg em 12 semanas · Inconsistente · Rejeitado FDA 2007 · AOD/HA: dados positivos em cartilagem"},
      {icon:"⚡",label:"Diferencial",desc:"Sem hiperglicemia/mitogênese do hGH completo · Status GRAS em alimentos · Perfil de segurança favorável · Eficácia limitada isolado"},
    ],
    topico:null,
    fases:[
      {tag:"PROTOCOLO",cor:C.steel,dose:"250–500 mcg/dia",freq:"1×/dia SC (manhã)",dur:"12–24 semanas",obs:"Em jejum · Associar a dieta e exercício para potencializar efeito lipolítico"},
      {tag:"AOD/HA",cor:C.teal,dose:"300–500 mcg/dia + HA",freq:"Diário SC",dur:"Até melhora",obs:"Combinação com ácido hialurônico para regeneração de cartilagem articular"},
    ],
    indicacoes:[
      {nome:"Perda de gordura / aceleração metabólica",dose:"250–500 mcg/dia",freq:"1×/dia SC",dur:"12–24 semanas",evid:"🔴"},
      {nome:"Redução de gordura visceral",dose:"300 mcg/dia",freq:"Diário SC",dur:"12 semanas",evid:"🔴"},
      {nome:"Regeneração de cartilagem (AOD/HA)",dose:"300–500 mcg/dia + ácido hialurônico",freq:"Diário SC",dur:"Até melhora",evid:"🔴"},
    ],
    monit:[
      {nome:"Glicemia / IGF-1",quando:"Baseline · mensal (confirmar ausência de ↑ IGF-1)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Composição corporal",quando:"Baseline · 8 semanas · 12 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Perfil lipídico",quando:"Baseline · 12 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Câncer ativo (origem no hGH) · Gestação · Lactação"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Diabéticos: monitorar glicemia apesar de menor risco · Crianças: contraindicado"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Reações locais (dor no local) · Eficácia modesta e inconsistente · Sem efeitos hiperglicêmicos/mitogênicos do hGH completo"},
    ],
  },

  {
    id:"tesamorelin",name:"Tesamorelin",cas:"218949-48-5",
    alt:"Egrifta",classe:"GHRH análogo 44aa (aprovado)",
    sub:"Análogo GHRH · Aprovado para lipodistrofia em HIV (FDA)",
    categoria:"HGH / Análogos",
    evidencia:"🟢",seguranca:"🟡",regulatorio:"🟢",
    evidLabel:"ALTA (lipodistrofia HIV)",segLabel:"MODERADO",regLabel:"APROVADO FDA (Egrifta)",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Análogo do GHRH humano (44aa) · Estimula hipófise → ↑ GH endógeno → ↑ IGF-1 · Efeito específico em gordura visceral/troncular"},
      {icon:"💉",label:"Indicações Aprovadas",desc:"Lipodistrofia em HIV (gordura visceral/troncular excessiva) · Off-label: obesidade abdominal, composição corporal, síndrome metabólica"},
      {icon:"📊",label:"Eficácia",desc:"Ensaios Fase III: ↓ gordura visceral ~20% em 26 semanas · ↑ IGF-1 · Sem impacto adverso em controle glicêmico em HIV"},
      {icon:"⚡",label:"Diferencial",desc:"Único GHRH análogo aprovado · Ação mais fisiológica que rhGH · Preferir off-label sobre rhGH direto para lipólise visceral"},
    ],
    topico:null,
    fases:[
      {tag:"PADRÃO",cor:C.steel,dose:"1–2 mg/dia",freq:"1×/dia SC",dur:"26–52 semanas",obs:"Injeção abdominal noturna · Monitorar IGF-1 e glicemia"},
    ],
    indicacoes:[
      {nome:"Lipodistrofia HIV (aprovado)",dose:"2 mg/dia",freq:"1×/dia SC",dur:"Contínuo",evid:"🟢"},
      {nome:"Gordura visceral / composição corporal",dose:"1–2 mg/dia",freq:"1×/dia SC",dur:"26–52 semanas",evid:"🟡"},
      {nome:"Stack com AOD9604 (lipolítico)",dose:"1 mg Tesa + 300 mcg AOD",freq:"1×/dia SC",dur:"12–24 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"IGF-1",quando:"Baseline · 8 semanas · semestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia / HbA1c",quando:"Baseline · 3 meses",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Composição corporal (DXA/TC)",quando:"Baseline · 26 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Gestação · Hipersensibilidade ao GHRH"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Reações no local de injeção · Artralgia · Edema periférico · ↑ glicemia (monitorar DM)"},
    ],
  },

  {
    id:"aod9604",name:"AOD9604",cas:"221231-10-3",
    alt:"HGH Frag 176-191 modificado",classe:"Fragmento GH / Antiobesidade",
    sub:"Análogo fragmento lipolítico GH · Perda gordura sem efeitos anabólicos",
    categoria:"HGH / Análogos",
    evidencia:"🔴",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"BAIXA (rejeitado FDA 2007)",segLabel:"FAVORÁVEL",regLabel:"PESQUISA / OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Fragmento 176–191 do hGH modificado · Regula metabolismo lipídico: ↑ lipólise + ↓ lipogênese · Sem ↑ IGF-1, crescimento ósseo ou hiperglicemia"},
      {icon:"💉",label:"Indicações",desc:"Perda de gordura corporal/visceral · Composição corporal · AOD/HA: regeneração de cartilagem (osteoartrite)"},
      {icon:"📊",label:"Eficácia",desc:"Fase II/III: Redução modesta 1–2 kg em 12 semanas · Inconsistente · Rejeitado FDA 2007 · Propriedades regenerativas do hGH preservadas"},
      {icon:"⚡",label:"Diferencial",desc:"Status GRAS em alimentos · Sem colaterais do hGH completo · Combinação AOD/HA para cartilagem articular"},
    ],
    topico:null,
    fases:[
      {tag:"METABÓLICO",cor:C.steel,dose:"300–500 mcg/dia",freq:"1×/dia SC (manhã)",dur:"12–24 semanas",obs:"Em jejum · Combinar com dieta e exercício"},
      {tag:"AOD/HA",cor:C.teal,dose:"300–500 mcg/dia + HA intra-articular",freq:"Diário SC",dur:"Até melhora",obs:"Para regeneração cartilaginosa em OA"},
    ],
    indicacoes:[
      {nome:"Perda de gordura / metabolismo",dose:"300–500 mcg/dia",freq:"1×/dia SC",dur:"12–24 semanas",evid:"🔴"},
      {nome:"Gordura visceral",dose:"300 mcg/dia",freq:"Diário SC",dur:"12 semanas",evid:"🔴"},
      {nome:"Regeneração cartilagem (AOD/HA)",dose:"300–500 mcg + HA",freq:"Diário SC",dur:"Semanas–meses",evid:"🔴"},
    ],
    monit:[
      {nome:"Glicemia + IGF-1",quando:"Baseline · mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Composição corporal",quando:"Baseline · 12 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Câncer ativo · Gestação · Lactação"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Reações locais · Eficácia modesta isolado · Sem hiperglicemia/mitogênese do hGH completo"},
    ],
  },

  // ══ REGENERAÇÃO / REPARO ══
  {
    id:"bpc157",name:"BPC-157",cas:"137525-51-0",
    alt:"Body Protection Compound-157",classe:"Pentadecapeptídeo citoprotector",
    sub:"Pentadecapeptídeo gástrico · Reparo tecidual multifuncional · Proteção GI",
    categoria:"Regeneração / Reparo",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"PRÉ-CLÍNICO + RELATOS",segLabel:"FAVORÁVEL",regLabel:"PESQUISA / OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Pentadecapeptídeo (GEPPPGKPADDAGLV) estável no suco gástrico · Modula fatores de crescimento · ↑ VEGF, NO · ↓ TNF-α, IL-6 · Protege endotélio"},
      {icon:"💉",label:"Indicações",desc:"Reparo muscular/tendíneo/ligamentar · Proteção e cura gástrica (úlceras, colite) · Recuperação pós-cirúrgica · Redução de dor"},
      {icon:"📊",label:"Eficácia (Pré-clínico)",desc:"Cura fístulas colovesicais · Trata colite/isquemia em ratos · Reparo de tendões/ossos acelerado · Cura de lesões medulares (anedótico)"},
      {icon:"⚡",label:"Diferencial",desc:"Neutraliza efeitos adversos de corticosteroides em músculo · Estável oralmente · Eixo cérebro-intestino · Sinergia TB-500"},
    ],
    topico:null,
    fases:[
      {tag:"AGUDO",cor:C.red,dose:"250 mcg 2×/dia",freq:"2×/dia SC perto da lesão",dur:"4–6 semanas",obs:"Injeção ao redor do local da lesão · Resultados frequentemente espontâneos"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"250 mcg/dia",freq:"1×/dia SC",dur:"4–8 semanas",obs:"Reduzir após fase aguda · Pode usar via oral para proteção GI"},
      {tag:"ORAL (GI)",cor:C.teal,dose:"200–500 mcg/dia",freq:"1–2×/dia oral",dur:"Até melhora",obs:"Via oral para proteção gástrica/colite · Biodisponibilidade GI excelente"},
    ],
    indicacoes:[
      {nome:"Reparo muscular/tendíneo (SC perto lesão)",dose:"250 mcg",freq:"2×/dia SC",dur:"4–8 semanas",evid:"🟡"},
      {nome:"Proteção gástrica / úlceras",dose:"200–500 mcg/dia",freq:"1–2×/dia oral",dur:"Até melhora",evid:"🟡"},
      {nome:"Redução dor / inflamação",dose:"250 mcg",freq:"2×/dia SC",dur:"Curto prazo",evid:"🔴"},
      {nome:"Stack com TB-500 (sinergia)",dose:"250 mcg BPC + 2,5–5 mg TB-500",freq:"BPC 2×/dia · TB-500 2×/sem",dur:"4–8 semanas",evid:"🟡"},
    ],
    monit:[
      {nome:"Função hepática/renal",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Marcadores inflamatórios (PCR, IL-6)",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Avaliação clínica da lesão",quando:"Semanal (escores de dor/função)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Gestação · Lactação · Cautela em condições GI graves não avaliadas"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Corticosteroides: BPC-157 antagoniza efeitos adversos musculares → usar com cautela nas doses · AINEs: potencial interação inflamatória"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Pediátrico: sem dados · Idosos: cautela em dose inicial"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Dor no local de injeção (leve) · Sem reações alérgicas relatadas · Ausência de dados de longo prazo em humanos"},
    ],
  },

  {
    id:"tb500",name:"TB-500",cas:"885340-08-9",
    alt:"Thymosin Beta-4 fragmento 17-23",classe:"Peptídeo tímico regenerativo",
    sub:"Fragmento sintético TB4 · Regulação actina · Anti-fibrótico · Angiogênese",
    categoria:"Regeneração / Reparo",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"PRÉ-CLÍNICO + RELATOS",segLabel:"FAVORÁVEL",regLabel:"PESQUISA / OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Fragmento Ac-LKKTETQ da Timosina Beta-4 · Regula actina G/F → migração celular · ↑ VEGF → angiogênese · Anti-fibrótico potente · Remodelamento citoesquelético"},
      {icon:"💉",label:"Indicações",desc:"Reparo muscular/tendíneo/ligamentar · Anti-fibrótico em cicatrizes · Recuperação pós-cirúrgica · Sinergia com BPC-157"},
      {icon:"📊",label:"Eficácia",desc:"Estudos Sikiric e outros: Sinergia com BPC-157 em modelos de lesão muscular, tendínea e nervosa · Recuperação acelerada vs. cada peptídeo isolado"},
      {icon:"⚡",label:"Diferencial",desc:"Ação sistêmica (vs. BPC-157 local) · Foco em remodelação estrutural e vascularização · Complementar ao BPC-157 na regeneração"},
    ],
    topico:null,
    fases:[
      {tag:"CARGA",cor:C.inducao,dose:"5–10 mg/semana",freq:"2×/semana SC",dur:"Sem 1–6",obs:"Dividir em 2 injeções semanais · Associar BPC-157 250 mcg/dia na fase aguda"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"2–5 mg/semana",freq:"2×/semana SC",dur:"Sem 7–12",obs:"Reduzir após fase de carga · Monitorar marcadores inflamatórios"},
      {tag:"PAUSA",cor:C.washout,dose:"—",freq:"Suspensão",dur:"4 semanas",obs:"Pausa obrigatória entre ciclos"},
    ],
    indicacoes:[
      {nome:"Reparo muscular/tendíneo",dose:"5–10 mg/sem (carga)",freq:"2×/sem SC",dur:"4–8 semanas",evid:"🟡"},
      {nome:"Cicatrização feridas / anti-fibrótico",dose:"2–5 mg/sem",freq:"2×/sem SC",dur:"Até resolução",evid:"🟡"},
      {nome:"Recuperação pós-cirúrgica",dose:"5 mg/sem (carga)",freq:"2×/sem SC",dur:"4–6 semanas",evid:"🔴"},
      {nome:"Stack TB-500 + BPC-157",dose:"5 mg/sem TB + 250 mcg/dia BPC",freq:"TB 2×/sem · BPC 2×/dia",dur:"4–8 semanas",evid:"🟡"},
    ],
    monit:[
      {nome:"Função hepática/renal",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Marcadores inflamatórios",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Avaliação clínica da lesão",quando:"Semanal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Gestação · Lactação"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Imunomoduladores: possível interação (TB-500 tem ação imunomoduladora)"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Pediátrico: sem dados · Condições autoimunes: cautela"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Dor no local · Efeitos imunomoduladores desconhecidos a longo prazo · Ausência de dados de segurança em humanos"},
    ],
  },

  {
    id:"ghk-cu",name:"GHK-Cu",cas:"49557-75-7",
    alt:"Copper Tripeptide-1",classe:"Cupropeptídeo biomimético",
    sub:"Cupropeptídeo biomimético endógeno · Modulador de reparação tecidual",
    categoria:"Regeneração / Reparo",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"MODERADA",segLabel:"FAVORÁVEL",regLabel:"OFF-LABEL / COSMÉTICO",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Modula >4.000 genes · ↑ Colágeno I/III, elastina, VEGF · ↓ IL-6, TNF-α, MMP-1 · Ativa SOD1 via Cu²⁺"},
      {icon:"💉",label:"Indicações SC",desc:"Regeneração sistêmica · Anti-inflamatório · Alopecia difusa · Proteção oxidativa"},
      {icon:"🧴",label:"Tópico",desc:"Remodelamento dérmico · Cicatrização pós-procedimento · Alopecia capilar · Dermatite atópica leve"},
      {icon:"⚡",label:"Diferencial",desc:"Peptídeo endógeno · Concentração plasmática declina com a idade (200→80 ng/mL dos 20→60 anos)"},
    ],
    topico:"0,1–2% · 1–2×/dia · pH 4,5–5,5 · FPS obrigatório · Microagulhamento 0,5–1,5 mm 1×/semana",
    fases:[
      {tag:"INDUÇÃO",cor:C.inducao,dose:"1,0 mg/inj.",freq:"5×/sem SC",dur:"Sem 1–4",obs:"Titulação inicial · Monitorar tolerância e cupremia ao fim"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"1,5–2,0 mg/inj.",freq:"5×/sem SC",dur:"Sem 5–12",obs:"Ajustar por resposta clínica · Dose máx. 2 mg/injeção"},
      {tag:"FINAL",cor:C.teal,dose:"1,0 mg/inj.",freq:"3×/sem SC",dur:"Sem 13–14",obs:"Redução gradual de frequência — não suspender abruptamente"},
      {tag:"WASHOUT",cor:C.washout,dose:"—",freq:"Suspensão",dur:"2–4 sem",obs:"Repetir cupremia · Intervalo mínimo antes de novo ciclo"},
    ],
    indicacoes:[
      {nome:"Regeneração sistêmica / anti-aging",dose:"1,5–2,0 mg",freq:"5×/sem SC",dur:"8–12 sem",evid:"🟡"},
      {nome:"Anti-inflamatório sistêmico",dose:"1,0–2,0 mg",freq:"3×/sem SC",dur:"4–8 sem",evid:"🔴"},
      {nome:"Alopecia difusa (SC)",dose:"1,0–1,5 mg",freq:"5×/sem SC",dur:"12–24 sem",evid:"🟡"},
      {nome:"Proteção oxidativa / longevidade",dose:"1,0 mg",freq:"3×/sem SC",dur:"4–6 sem",evid:"🔴"},
    ],
    monit:[
      {nome:"Cupremia",quando:"Baseline · pré-ciclo · fim indução · pós-washout",prior:"obrig",priorLabel:"⛔ Obrigatório SC"},
      {nome:"Ceruloplasmina",quando:"Baseline e se cupremia alterada",prior:"recom",priorLabel:"⚠️ Recomendado SC"},
      {nome:"Renal (eGFR)",quando:"Baseline · a cada 8 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório SC"},
      {nome:"Fotodoc. padroniz.",quando:"Antes · 4 · 8 · 12 semanas",prior:"obrig",priorLabel:"⛔ Obrig. tópico"},
      {nome:"GAIS / Elasticidade",quando:"Baseline · 8 · 16 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Doença de Wilson · Hemocromatose · Hipersensibilidade a cobre"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Vitamina C: reduz Cu²⁺ → separar 4h · Zinco oral: compete com cobre → monitorar Cu/Zn"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Retinol/Tretinoin: evitar aplicação simultânea · AINEs: reduzem efeito anti-inflamatório"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Gestação/Lactação: evitar SC · Pediátrico <18a: evitar sistêmico"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Eritema leve tópico (transitório) · Acúmulo Cu²⁺ SC sem monitorização · Náusea se injeção rápida"},
    ],
  },

  {
    id:"frag1723",name:"Frag 17-23 (LKKTETQ)",cas:"—",
    alt:"TB4 fragmento actina-binding",classe:"Fragmento TB4 ação anti-fibrótica",
    sub:"Heptapeptídeo núcleo actina-binding da TB4 · Anti-fibrótico ~10× mais potente",
    categoria:"Regeneração / Reparo",
    evidencia:"🔴",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"PRÉ-CLÍNICO",segLabel:"FAVORÁVEL",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Heptapeptídeo LKKTETQ · Domínio mínimo ligação à actina G da TB4 · Polimerização controlada actina F · Migração celular · Angiogênese · ~10× mais potente que TB4 completa por peso em anti-fibrose"},
      {icon:"💉",label:"Indicações",desc:"Cicatrização pós-cirúrgica · Cicatrizes hipertróficas/queloides · Lesões musculares/tendíneas · Redução de fibrose · Sinergia com BPC-157, GHK-Cu"},
      {icon:"📊",label:"Eficácia",desc:"Pré-clínico: Potência anti-fibrótica superior à TB4 completa · Aceleração migração celular em fibroblastos/queratinócitos · Sem ativação de mastócitos"},
      {icon:"⚡",label:"Diferencial",desc:"Elimina domínios colaterais da TB4 (ativação mastócitos, crescimento capilar) · Alta estabilidade · PM ~818 Da · Fragmento mínimo funcional"},
    ],
    topico:null,
    fases:[
      {tag:"AGUDO",cor:C.red,dose:"5–10 mg/dia",freq:"Diário SC",dur:"4–6 semanas",obs:"Subcutânea próxima ao sítio de lesão · Fase aguda de reparo"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"2–5 mg",freq:"2–3×/semana SC",dur:"2–4 semanas",obs:"Reduzir após fase aguda · Avaliar resposta clínica"},
    ],
    indicacoes:[
      {nome:"Cicatrização feridas / reparo tecidual",dose:"5–10 mg/dia",freq:"Diário SC",dur:"4–6 semanas",evid:"🔴"},
      {nome:"Anti-fibrótico / cicatrizes hipertróficas",dose:"2–5 mg",freq:"2–3×/sem SC",dur:"Até melhora",evid:"🔴"},
      {nome:"Recuperação muscular / pós-trauma",dose:"5 mg/dia",freq:"Diário SC",dur:"4–8 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"Avaliação clínica da lesão",quando:"Semanal (escores clínicos)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Fotodocumentação",quando:"Baseline · 2 · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Gestação · Lactação"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Modulação imunológica tecidual — cautela em autoimunes"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Dor local leve · Ausência de dados de longo prazo em humanos · Perfil pré-clínico favorável"},
    ],
  },

  {
    id:"kpv", name:"KPV", cas:"13267-21-5",
    alt:"Lys-Pro-Val", classe:"Tripeptídeo anti-inflamatório",
    sub:"Fragmento C-terminal α-MSH · Anti-inflamatório e imunomodulador",
    categoria:"Regeneração / Reparo",
    evidencia:"🔴",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"PRÉ-CLÍNICO + ANEDÓTICO",segLabel:"FAVORÁVEL",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Tripeptídeo C-terminal do α-MSH (α-Melanócito Estimulante) · Liga-se a MC1R, MC3R, MC5R · ↓ NF-κB → ↓ TNF-α, IL-1β, IL-6 · ↓ permeabilidade intestinal · Migração intranuclear em células inflamatórias"},
      {icon:"💉",label:"Indicações",desc:"DII (Doença de Crohn, Colite ulcerativa) · Permeabilidade intestinal (leaky gut) · Inflamação sistêmica crônica · Pele: dermatite, psoríase · Combinado com BPC-157 em stacks intestinais"},
      {icon:"📊",label:"Eficácia",desc:"Pré-clínico: ↓ inflamação colônica em modelos murinos de colite · Manutenção da barreira epitelial intestinal · Anti-inflamatório sem imunossupressão global · Sem dados robustos em RCTs humanos"},
      {icon:"⚡",label:"Diferencial",desc:"Tripeptídeo mínimo com atividade anti-MSH · Alta estabilidade · PM ~340 Da · Pode ser usado oral (encapsulado) ou SC · Boa penetração mucosa GI oral"},
    ],
    topico:null,
    fases:[
      {tag:"PROTOCOLO SC",cor:C.steel,dose:"250–500 mcg/dia",freq:"1–2×/dia SC",dur:"4–12 semanas",obs:"Injeção SC ou próxima ao abdômen para efeito intestinal · Monitorar resposta clínica"},
      {tag:"PROTOCOLO ORAL",cor:C.teal,dose:"500 mcg–2 mg/dia",freq:"1–2×/dia oral",dur:"4–12 semanas",obs:"Encapsulado em cápsulas entéricas para DII · Sem dados de biodisponibilidade oral padronizados"},
    ],
    indicacoes:[
      {nome:"DII / colite (anti-inflamatório intestinal)",dose:"250–500 mcg/dia SC ou 1–2 mg/dia oral",freq:"1–2×/dia",dur:"4–12 semanas",evid:"🔴"},
      {nome:"Permeabilidade intestinal / leaky gut",dose:"500 mcg/dia",freq:"1×/dia SC ou oral",dur:"6–12 semanas",evid:"🔴"},
      {nome:"Anti-inflamatório sistêmico",dose:"250–500 mcg/dia",freq:"1×/dia SC",dur:"4–8 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"Marcadores inflamatórios (PCR, IL-6, calprotectina)",quando:"Baseline · 4 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Função intestinal / sintomas GI",quando:"Semanal",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Hipersensibilidade a componentes · Gestação · Lactação · Neoplasia ativa"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Imunossupressores: possível potenciação · Monitorar em doenças autoimunes"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Dor local (SC leve) · Sem efeitos adversos sistêmicos relatados em pré-clínico · Ausência de dados RCT humanos"},
    ],
  },
  {
    id:"ll37", name:"LL-37", cas:"154947-66-7",
    alt:"Catelicidina humana", classe:"Peptídeo antimicrobiano / imunomodulador",
    sub:"Peptídeo antimicrobiano endógeno · Defesa imune inata e cicatrização",
    categoria:"Regeneração / Reparo",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"FASE I-II (pele e infecções)",segLabel:"MODERADO",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Catelicidina humana (37aa) · Peptídeo anfipático catiônico · Disrompe membranas bacterianas (gram+ e gram-) · ↑ migração de queratinócitos/fibroblastos · ↓ biofilme · Imunomodulação: ↑ defensinas, ↓ TLR4 excessivo"},
      {icon:"💉",label:"Indicações",desc:"Úlceras crônicas / feridas de difícil cicatrização · Infecções de pele resistentes · Psoríase (off-label) · Cicatrização pós-cirúrgica · Rosacea / acne inflamatória"},
      {icon:"📊",label:"Eficácia",desc:"Fase I-II pele: ↑ cicatrização em úlceras diabéticas · Atividade antimicrobiana ampla espectro in vitro (incluindo MRSA) · Pré-clínico: ↑ angiogênese e remodelação matricial"},
      {icon:"⚡",label:"Diferencial",desc:"Peptídeo antimicrobiano endógeno — menor risco de resistência que antibióticos · Dual: antimicrobiano + imunomodulador + pró-cicatrizante · Uso tópico ou SC peri-lesional"},
    ],
    topico:"0,01–0,05% · 1–2×/dia · Aplicar em lesão limpa · Curativo oclusivo aumenta absorção",
    fases:[
      {tag:"AGUDO",cor:C.red,dose:"100–300 mcg/dia SC peri-lesional",freq:"Diário SC",dur:"2–4 semanas",obs:"Injeção ao redor da lesão · Fase de controle infecção e início cicatrização"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"100 mcg",freq:"2–3×/semana SC",dur:"2–4 semanas",obs:"Reduzir após controle clínico · Avaliar evolução da ferida"},
    ],
    indicacoes:[
      {nome:"Úlceras crônicas / feridas infectadas",dose:"100–300 mcg/dia SC ou tópico",freq:"1–2×/dia",dur:"4–8 semanas",evid:"🟡"},
      {nome:"Psoríase / dermatite inflamatória",dose:"Tópico 0,02–0,05%",freq:"1–2×/dia tópico",dur:"4–8 semanas",evid:"🔴"},
      {nome:"Prevenção biofilme / MRSA",dose:"100 mcg SC peri-lesional",freq:"3×/semana",dur:"2–4 semanas",evid:"🟡"},
    ],
    monit:[
      {nome:"Avaliação clínica da lesão (área, profundidade)",quando:"Semanal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Marcadores inflamatórios locais",quando:"Baseline · 2 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Culturas microbiológicas (se infecção)",quando:"Baseline · se não melhora em 2 semanas",prior:"recom",priorLabel:"⚠️ Se infecção"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Hipersensibilidade documentada · Gestação · Lactação · Neoplasia ativa"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Antibióticos sistêmicos: possível sinergia · Corticosteroides tópicos: cautela com imunomodulação"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Eritema local (transitório) · Ardência em aplicação tópica · Potencial imunogênico em doses elevadas SC · Sem dados de toxicidade sistêmica em humanos"},
    ],
  },

  // ══ MITOCONDRIAIS ══
  {
    id:"motsc",name:"MOTS-C",cas:"1803056-48-9",
    alt:"Mitochondrial ORF of 12S rRNA Type-C",classe:"Peptídeo mitocondrial endógeno",
    sub:"16aa codificado pelo mtDNA · Ativador AMPK · Mimético de exercício",
    categoria:"Mitocondrial / Metabólico",
    evidencia:"🔴",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"PRÉ-CLÍNICO + ANEDÓTICO",segLabel:"FAVORÁVEL",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Peptídeo 16aa (MRWQEMGYIFYPRKLR) · Codificado pelo mtDNA (12S rRNA) · Transloca para núcleo → ativa AMPK, ARE · ↑ captação glicose (GLUT4) · ↓ lipogênese · ↑ β-oxidação · ↓ NF-κB, IL-6, TNF-α"},
      {icon:"💉",label:"Indicações",desc:"Resistência à insulina / DM tipo 2 · Síndrome metabólica · Longevidade celular · Senescência mitocondrial · Exercício mimético"},
      {icon:"📊",label:"Eficácia",desc:"Pré-clínico: ↓ peso em obesidade induzida por dieta · ↑ lifespan funcional em camundongos · ↓ marcadores SASP · Correlação inversa com DM2/obesidade em humanos"},
      {icon:"⚡",label:"Diferencial",desc:"Peptídeo mitocondrial endógeno que declina com a idade · Mimetiza exercício aeróbico · Sinergia com NAD+ e outros mitocondriais"},
    ],
    topico:null,
    fases:[
      {tag:"PROTOCOLO",cor:C.steel,dose:"5–10 mg/semana",freq:"2–3×/semana SC",dur:"4–12 semanas",obs:"Em jejum · Monitorar glicemia e marcadores inflamatórios · Pausas de 4–8 semanas entre ciclos"},
    ],
    indicacoes:[
      {nome:"Melhora metabólica / insulina",dose:"5–10 mg/sem",freq:"2–3×/sem SC",dur:"4–12 semanas",evid:"🔴"},
      {nome:"Longevidade / senescência celular",dose:"5 mg/sem",freq:"2×/sem SC",dur:"Ciclos supervisionados",evid:"🔴"},
      {nome:"Recuperação energética / mimético exercício",dose:"5–10 mg/sem",freq:"2–3×/sem SC",dur:"4–8 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"Glicemia / HbA1c",quando:"Baseline · 4 semanas · trimestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Marcadores inflamatórios (PCR, IL-6)",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Perfil lipídico",quando:"Baseline · 12 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Gestação · Lactação"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Possível modulação imunológica · Cautela em doenças autoimunes"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Fadiga inicial (transitória) · Ausência de dados de longo prazo em humanos · Perfil pré-clínico sem toxicidade aparente"},
    ],
  },

  {
    id:"nad",name:"NAD⁺",cas:"53-84-9",
    alt:"Nicotinamida adenina dinucleotídeo, NMN, NR",classe:"Cofator metabólico / Suplemento IV/SC",
    sub:"Cofator essencial em >500 reações · Declina ~50% aos 50–60 anos",
    categoria:"Mitocondrial / Metabólico",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🟡",
    evidLabel:"FASE I-II (NMN/NR oral)",segLabel:"FAVORÁVEL",regLabel:"SUPLEMENTO / OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Cofator redox em >500 reações · Substrato sirtuínas (SIRT1–7) → reparo DNA, mitofagia, biogênese mitocondrial (PGC-1α) · Substrato PARP-1 → reparo DNA fita simples · ↓ NF-κB, ↑ GLUT4"},
      {icon:"💊",label:"Formas",desc:"NMN oral: 250–1.000 mg/dia · NR oral: 300–1.000 mg/dia · NAD+ IV: 500–1.000 mg/sessão · NMN SC: 100–500 mg/dia (clínicas regenerativas)"},
      {icon:"📊",label:"Eficácia",desc:"Fase I-II: ↑ NAD+ até 2× basal · ↓ triglicerídeos · ↑ HDL · ↑ sensibilidade insulínica · Trial long-COVID 2025: NR 2g/dia → melhora cognição e energia"},
      {icon:"⚡",label:"Diferencial",desc:"Declínio etário (200→100 ng/mL plasma) · Precursores NMN/NR mais biodisponíveis oralmente · SC > oral em biodisponibilidade para clínicas regenerativas"},
    ],
    topico:null,
    fases:[
      {tag:"TITULAÇÃO",cor:C.inducao,dose:"50 mg 2×/sem SC",freq:"2×/semana SC",dur:"2–4 semanas",obs:"Início conservador · Monitorar náusea, fadiga, irritação local · Concentração 100–200 mg/mL"},
      {tag:"CONSTRUÇÃO",cor:C.steel,dose:"75–100 mg 2–3×/sem",freq:"2–3×/semana SC",dur:"4–8 semanas",obs:"↑ 25 mg/semana se tolerado · Meta: otimizar NAD+ para resiliência celular"},
      {tag:"MANUTENÇÃO",cor:C.teal,dose:"100–150 mg 2–3×/sem",freq:"2–3×/semana SC",dur:"Indefinido c/ pausas",obs:"Total semanal 150–300 mg comum · Pausas 1–2 sem a cada 3 meses"},
      {tag:"IV (CLÍNICA)",cor:C.purple,dose:"500–1.000 mg/sessão",freq:"1–2×/semana IV",dur:"4–12 semanas",obs:"Infusão lenta para evitar flushing · Máx. 300–500 mg/sem para evitar sobrecarga"},
    ],
    indicacoes:[
      {nome:"Melhora metabólica / sensibilidade insulínica",dose:"NMN/NR 250–1.000 mg/dia oral ou 50–150 mg/sem SC",freq:"Diária (oral) / 2–3×/sem (SC)",dur:"3–12 meses",evid:"🟡"},
      {nome:"Longevidade / senescência celular",dose:"500–900 mg/dia NMN oral",freq:"Diária",dur:"Ciclos supervisionados",evid:"🔴"},
      {nome:"Infusão NAD+ regenerativa (IV)",dose:"500–1.000 mg/sessão",freq:"1–2×/semana IV",dur:"4–12 semanas",evid:"🟡"},
      {nome:"Long-COVID / fadiga pós-viral",dose:"NR 2.000 mg/dia oral",freq:"Diária",dur:"12 semanas",evid:"🟡"},
    ],
    monit:[
      {nome:"NAD+ plasmático",quando:"Baseline · 4 semanas · cada 3 meses",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Enzimas hepáticas (TGO/TGP)",quando:"Baseline · 4 semanas · trimestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia / HbA1c",quando:"Baseline · 3 meses",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Perfil lipídico",quando:"Baseline · 3 meses",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa (teórico) · Gestação · Lactação"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Resveratrol + NAD+: sinergia sirtuínas (combinação popular) · Metformina: ambas ativam AMPK — monitorar hipoglicemia"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Idosos: NMN/NR oral preferido sobre IV · Diabéticos: monitorar glicemia (↑ sensibilidade insulínica)"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Flushing (niacina/NAM) · ↑ transitória enzimas hepáticas (altas doses) · Náusea · Insônia/hiperatividade · Cãibras · Ausência de dados >5 anos"},
    ],
  },

  {
    id:"amino1mq", name:"5-AMINO-1-MQ", cas:"1799280-52-6",
    alt:"NNMTi", classe:"Inibidor de NNMT",
    sub:"Pequena molécula inibidora da NNMT · Remodelamento metabólico e lipólise",
    categoria:"Mitocondrial / Metabólico",
    evidencia:"🔴",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"PRÉ-CLÍNICO",segLabel:"MODERADO",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Inibe NNMT (Nicotinamida N-metiltransferase) → ↑ SAM, ↑ NAD+ intracelular · NNMT hipometilação do adipócito → ↓ adipogênese, ↓ armazenamento de gordura · ↑ gasto energético (termogênese) · ↑ biogênese mitocondrial"},
      {icon:"💉",label:"Indicações",desc:"Obesidade / resistência metabólica · Síndrome metabólica · Adiposidade visceral · Combinação com outros mitocondriais (MOTS-C, NAD+) para otimização energética"},
      {icon:"📊",label:"Eficácia",desc:"Pré-clínico (Neelakantan 2019): -30% gordura visceral em camundongos obesos sem redução calórica · ↑ termogênese BAT · Reversão de resistência insulínica em 10 semanas · Sem dados RCT humanos"},
      {icon:"⚡",label:"Diferencial",desc:"Alvo único: inibição NNMT não explorado por outros compostos · Efeito sem redução calórica (pré-clínico) · PM ~151 Da · Alta biodisponibilidade oral teórica · Dados humanos ausentes"},
    ],
    topico:null,
    fases:[
      {tag:"PROTOCOLO",cor:C.steel,dose:"50–100 mg/dia",freq:"1×/dia oral",dur:"4–12 semanas",obs:"Dose empírica baseada em extrapolação pré-clínica · Em jejum · Pausas de 4–8 semanas entre ciclos"},
    ],
    indicacoes:[
      {nome:"Redução adiposidade / metabolismo",dose:"50–100 mg/dia oral",freq:"1×/dia",dur:"4–12 semanas",evid:"🔴"},
      {nome:"Otimização energética mitocondrial",dose:"50 mg/dia",freq:"1×/dia",dur:"Ciclos supervisionados",evid:"🔴"},
    ],
    monit:[
      {nome:"Glicemia / HbA1c",quando:"Baseline · 4 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Perfil lipídico",quando:"Baseline · 8 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Função hepática (TGO/TGP)",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Peso / Composição corporal",quando:"Mensal",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Gestação · Lactação · Neoplasia ativa · Insuficiência hepática"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Metiladores (metionina, betaína): possível interação no ciclo SAM · Monitorar homocisteína"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Sem dados humanos · Pré-clínico: perfil benigno · Teórico: alteração ciclo metilação, ↑ homocisteína"},
    ],
  },
  {
    id:"aicar", name:"AICAR", cas:"2627-69-2",
    alt:"Acadesina", classe:"Ativador de AMPK",
    sub:"Análogo nucleosídeo · Ativa AMPK simulando estado de baixa energia",
    categoria:"Mitocondrial / Metabólico",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"FASE II (hematologia/cardio)",segLabel:"MODERADO",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"5-Aminoimidazol-4-carboxamida ribonucleotídeo · Convertido a ZMP intracelular → mimetiza AMP → ativa AMPK · AMPK: ↑ oxidação ácidos graxos, ↑ GLUT4, ↑ biogênese mitocondrial, ↓ mTOR, ↓ lipogênese"},
      {icon:"💉",label:"Indicações",desc:"Síndrome metabólica / resistência insulínica · Performance esportiva (mimético exercício) · Leucemia linfocítica crônica (pré-clínico/fase II) · Cardioproteção em cirurgia cardíaca"},
      {icon:"📊",label:"Eficácia",desc:"Fase II cardioprotecção: ↓ fibrilação atrial pós-cirurgia cardíaca · Pré-clínico: ↑ endurance 44% em camundongos (Evans/Salk) sem treinamento · ↑ biogênese mitocondrial muscular documentada"},
      {icon:"⚡",label:"Diferencial",desc:"Ativador AMPK mais estudado · Diferente de metformina: ativa AMPK diretamente via ZMP · Banido por WADA (desempenho) · SC/IV mais potente que oral"},
    ],
    topico:null,
    fases:[
      {tag:"PROTOCOLO SC",cor:C.steel,dose:"25–50 mg/kg/dia",freq:"Diário SC",dur:"4–8 semanas",obs:"Dose humana extrapolada de estudos animais · Pausas entre ciclos · Monitorar ácido úrico (ZMP → xantina → urato)"},
      {tag:"ORAL",cor:C.teal,dose:"500–1.000 mg/dia",freq:"1–2×/dia oral",dur:"4–12 semanas",obs:"Biodisponibilidade oral menor · Tomar em jejum para absorção ideal"},
    ],
    indicacoes:[
      {nome:"Melhora metabólica / sensibilidade insulínica",dose:"25–50 mg/kg/dia SC",freq:"Diário",dur:"4–8 semanas",evid:"🟡"},
      {nome:"Endurance / mimético exercício",dose:"500 mg–1 g/dia oral",freq:"1×/dia",dur:"4–8 semanas",evid:"🔴"},
      {nome:"Cardioproteção perioperatória",dose:"Protocolo institucional IV",freq:"Infusão IV pré/intra-cirurgia",dur:"Perioperatório",evid:"🟡"},
    ],
    monit:[
      {nome:"Ácido úrico",quando:"Baseline · 2 semanas (↑ catabolismo purinas)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia / HbA1c",quando:"Baseline · 4 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Função hepática",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Hemograma completo",quando:"Baseline · 8 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Gota ativa · Doença renal grave · Gestação · Lactação"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Insulina/hipoglicemiantes: risco hipoglicemia (AMPK ↑ captação glicose) · Alopurinol: pode ser necessário para hiperuricemia"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Metformina: sinergia AMPK — reduzir dose de metformina · Warfarina: monitorar INR"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Hiperuricemia / gota (comum) · Hipoglicemia · Reações locais SC · Bradicardia (doses altas) · Banido WADA"},
    ],
  },
  {
    id:"slupp332", name:"SLU-PP-332", cas:"—",
    alt:"ERR agonista", classe:"Agonista ERRα/β/γ",
    sub:"Agonista pan-ERR · Mimetiza exercício aeróbico a nível celular",
    categoria:"Mitocondrial / Metabólico",
    evidencia:"🔴",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"PRÉ-CLÍNICO (2023–2024)",segLabel:"MODERADO",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Agonista pan-ERR (receptor relacionado ao estrógeno α/β/γ) · ↑ PGC-1α → biogênese mitocondrial · ↑ β-oxidação, ↑ OXPHOS, ↑ GLUT4 · ↑ fibras tipo I musculares · Mimetiza adaptações de exercício aeróbico crônico"},
      {icon:"💉",label:"Indicações",desc:"Insuficiência cardíaca (pesquisa) · Síndrome metabólica · Sarcopenia / perda muscular · Doenças mitocondriais raras · Obesidade refratária · Mimetismo de exercício sem atividade física"},
      {icon:"📊",label:"Eficácia",desc:"Pré-clínico 2023 (Bhatt, Wash. Univ.): ↑ endurance 70% · ↑ VO2max · ↑ volume cardíaco sistólico · ↑ GLUT4 muscular · ↓ gordura visceral · Sem toxicidade em 4 semanas (camundongos)"},
      {icon:"⚡",label:"Diferencial",desc:"Mais potente que SLU-PP-1072 (anterior) · Pan-ERR: ativa todos 3 isoformas (α, β, γ) simultaneamente · Oral · PM ~400 Da · Promissor para insuficiência cardíaca e metabólica"},
    ],
    topico:null,
    fases:[
      {tag:"PROTOCOLO",cor:C.steel,dose:"Dose humana NÃO estabelecida",freq:"Extrapolação pré-clínica apenas",dur:"Em pesquisa",obs:"Dose murina: 50 mg/kg oral · Extrapolação humana: ~300–500 mg/dia (não validada) · Não usar sem supervisão especializada"},
    ],
    indicacoes:[
      {nome:"Melhora metabólica / mimético exercício",dose:"Não estabelecida em humanos",freq:"Em pesquisa",dur:"Em pesquisa",evid:"🔴"},
      {nome:"Insuficiência cardíaca / cardioproteção",dose:"Em pesquisa",freq:"Em pesquisa",dur:"Em pesquisa",evid:"🔴"},
    ],
    monit:[
      {nome:"Função hepática / renal",quando:"Baseline · 4 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"ECG / Função cardíaca",quando:"Baseline (impacto cardíaco esperado)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Hormônios reprodutivos (ERR é ERR-related ao E2)",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Gestação · Lactação · Uso clínico sem supervisão especializada · Dados de segurança humana ausentes"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Receptor relacionado ao estrógeno: interação teórica com TRE/estrógenos · Sem dados de interações em humanos"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Sem dados humanos · Pré-clínico (4 semanas): sem toxicidade aparente · Extrapolação de segurança humana prematura"},
    ],
  },

  // ══ IMUNOMODULADORES ══
  {
    id:"ta1", name:"Timosina Alfa-1 (TA1)", cas:"62304-98-7",
    alt:"Zadaxin", classe:"Peptídeo tímico imunomodulador",
    sub:"Peptídeo tímico endógeno · Modulação imune em infecções e oncologia",
    categoria:"Imunomodulador",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🟡",
    evidLabel:"MODERADA (estudos asiáticos/europeus)",segLabel:"FAVORÁVEL",regLabel:"APROVADO (Itália, China, Ásia)",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Polipeptídeo 28aa derivado do timo · Liga-se a TLR2/TLR9 → ↑ maturação células dendríticas · ↑ IL-12, IFN-γ · ↑ NK, CD8+ T · ↑ Th1 vs. Th2 · ↓ inflamação excessiva (modulação, não supressão)"},
      {icon:"💉",label:"Indicações",desc:"Imunodeficiência primária/secundária · Hepatite B e C crônicas · Sépsis (adjuvante) · Oncologia (adjuvante quimioterapia) · COVID-19 severo (estudos China) · HIV (adjuvante)"},
      {icon:"📊",label:"Eficácia",desc:"Meta-análise hepatite B: ↑ soroconversão HBeAg vs. IFN isolado · COVID-19 severo (estudos chineses 2020–2021): ↓ mortalidade em UTI · Sépsis: ↓ mortalidade em subgrupo imunoparalisado · Aprovado Itália e China"},
      {icon:"⚡",label:"Diferencial",desc:"Único imunomodulador tímico com aprovação regulatória em múltiplos países · Meia-vida ~2h SC · Administração 2×/semana · Perfil segurança excelente (30+ anos uso clínico)"},
    ],
    topico:null,
    fases:[
      {tag:"TRATAMENTO PADRÃO",cor:C.inducao,dose:"1,6 mg",freq:"2×/semana SC",dur:"6 meses (hepatite) / 4–12 semanas (outras)",obs:"Dose padrão Zadaxin aprovada · SC nos braços/abdômen · Não requer ajuste renal"},
      {tag:"ONCOLOGIA/SÉPSIS",cor:C.steel,dose:"1,6–6,4 mg/dia",freq:"Diário SC ou IV",dur:"Até resposta clínica",obs:"Dose intensiva para sépsis/oncologia · Protocolo hospitalar · Monitorar subpopulações linfocitárias"},
    ],
    indicacoes:[
      {nome:"Hepatite B crônica (adjuvante IFN)",dose:"1,6 mg 2×/sem",freq:"2×/semana SC",dur:"6 meses",evid:"🟡"},
      {nome:"Imunodeficiência / prevenção infecções",dose:"1,6 mg 2×/sem",freq:"2×/semana SC",dur:"3–6 meses",evid:"🟡"},
      {nome:"Adjuvante oncologia / quimioterapia",dose:"1,6–3,2 mg/dia",freq:"Diário SC",dur:"Durante quimioterapia",evid:"🟡"},
      {nome:"Sépsis (imunoparálise)",dose:"1,6–6,4 mg/dia",freq:"Diário SC",dur:"Hospitalização",evid:"🟡"},
    ],
    monit:[
      {nome:"Subpopulações linfocitárias (CD4/CD8/NK)",quando:"Baseline · 4 semanas · mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"ALT/AST (hepatite B/C)",quando:"Baseline · mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Anticorpos (HBsAg, HBeAg)",quando:"Baseline · 3 · 6 meses",prior:"recom",priorLabel:"⚠️ Hepatite B"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Transplante de órgão sólido (sem corticosteroide adjunto) · Hipersensibilidade"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Imunossupressores: antagonismo imunológico potencial · IFN: sinergia documentada em hepatite B"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Gestação: categoria B (usar apenas se necessário) · Doenças autoimunes: cautela (↑ Th1)"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Reação local (eritema leve) · Muito raro: febre transitória · 30 anos de uso: perfil segurança excelente · Sem toxicidade dose-dependente documentada"},
    ],
  },
  {
    id:"thymalin", name:"Thymalin", cas:"—",
    alt:"Timalina", classe:"Extrato tímico peptídico",
    sub:"Extrato polipeptídico timo bovino · Imunoestimulante e longevidade",
    categoria:"Imunomodulador",
    evidencia:"🔴",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"ESTUDOS RUSSOS (série Khavinson)",segLabel:"FAVORÁVEL",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Mistura de polipeptídeos tímicos bovinos (Khavinson, Russia) · Imunoestimulação via restauração de funções tímicas · ↑ maturação linfócitos T · ↑ IL-2, IFN-γ · ↓ marcadores inflamatórios senescentes (SASP)"},
      {icon:"💉",label:"Indicações",desc:"Imunossenescência / longevidade imunológica · Imunodeficiência secundária · Infecções recorrentes em idosos · Recuperação pós-quimioterapia · Frequentemente combinado com Epithalon (protocolo Khavinson)"},
      {icon:"📊",label:"Eficácia",desc:"Estudos russos (Khavinson 1982–2010): ↑ subpopulações T em idosos · ↓ mortalidade por infecções · Estudo follow-up 6 anos: ↓ incidência neoplasias em idosos tratados vs. controles · Sem RCTs independentes ocidentais"},
      {icon:"⚡",label:"Diferencial",desc:"Extrato misto (não peptídeo único) — menor especificidade que TA1 · Associado a Epithalon em protocolos de longevidade russos · Baixo custo · Ausência de confirmação independente ocidental"},
    ],
    topico:null,
    fases:[
      {tag:"PROTOCOLO PADRÃO",cor:C.steel,dose:"10 mg/dia IM",freq:"Diário IM",dur:"10 dias/ciclo (2×/ano)",obs:"Protocolo clássico Khavinson · Extrapolação de extrato bovino · Reconstitui em soro fisiológico"},
      {tag:"MANUTENÇÃO",cor:C.teal,dose:"5–10 mg",freq:"A cada 3 dias IM",dur:"5–10 injeções",obs:"Ciclo de manutenção entre protocolos padrão"},
    ],
    indicacoes:[
      {nome:"Imunosenescência / longevidade",dose:"10 mg/dia IM por 10 dias",freq:"Diário · 2 ciclos/ano",dur:"10 dias/ciclo",evid:"🔴"},
      {nome:"Prevenção infecções recorrentes em idosos",dose:"10 mg/dia IM",freq:"Diário · ciclos",dur:"10 dias/ciclo · repetir PRN",evid:"🔴"},
    ],
    monit:[
      {nome:"Subpopulações linfocitárias (CD3, CD4, CD8)",quando:"Baseline · pós-ciclo",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Marcadores inflamatórios (PCR, IL-6)",quando:"Baseline · pós-ciclo",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Doenças autoimunes ativas · Lúpus · Artrite reumatoide · Gestação · Lactação"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Imunossupressores: potencial antagonismo · Corticosteroides: possível redução de efeito"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Reação local IM · Estudos russos: sem eventos adversos graves relatados · Risco teórico de hipersensibilidade (extrato bovino) · Sem dados de longo prazo independentes"},
    ],
  },

  {
    id:"kisspeptin",name:"Kisspeptin-10 (KP-10)",cas:"374683-27-9",
    alt:"KP-10, Metastin 45-54",classe:"Decapeptídeo regulador eixo HPG",
    sub:"Regulador upstream GnRH · Estimulação gonadotrófica · Fertilidade",
    categoria:"Hormonal",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"FASE I-II (prova de conceito)",segLabel:"FAVORÁVEL",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Decapeptídeo C-terminal do gene KISS1 · Liga-se ao receptor KISS1R (GPR54) em neurônios GnRH → ↑ pulsos GnRH → ↑ LH/FSH → ↑ testosterona (H) / estradiol-progesterona (M)"},
      {icon:"💉",label:"Indicações",desc:"Fertilidade / IVF (gatilho ovulação com menor risco OHSS) · Hipogonadismo hipogonadotrófico · Amenorreia hipotalâmica · Biohacking hormonal"},
      {icon:"📊",label:"Eficácia",desc:"Bolus IV 0,3–1 μg/kg: Pico LH 2–4× basal em 30 min · Testosterona subsequente (George 2011) · Resposta sexual dimórfica (fase pré-ovulatória feminina > outras fases)"},
      {icon:"⚡",label:"Diferencial",desc:"Regulador upstream mais fisiológico que GnRH análogos · Gatilho ovulação com < risco OHSS vs. hCG em IVF · Dessensibilização em infusões contínuas — usar pulsátil"},
    ],
    topico:null,
    fases:[
      {tag:"BOLUS (TESTE)",cor:C.inducao,dose:"0,01–3 μg/kg IV",freq:"Dose única",dur:"Teste diagnóstico",obs:"Pico LH em 30 min · Equivalente 70 kg: 0,7–210 μg · Para avaliação aguda do eixo HPG"},
      {tag:"INFUSÃO",cor:C.steel,dose:"1,5–4 μg/kg/h IV",freq:"Contínua por horas",dur:"4–22 h (estudos)",obs:"Pulsos LH sustentados · Risco de dessensibilização com infusão prolongada"},
      {tag:"OFF-LABEL SC",cor:C.teal,dose:"100–200 mcg/inj.",freq:"2–3×/semana SC",dur:"4–12 semanas",obs:"Protocolos de fertilidade e biohacking · Evitar uso contínuo"},
    ],
    indicacoes:[
      {nome:"Estimulação aguda LH/FSH (diagnóstico)",dose:"0,3–1 μg/kg",freq:"Bolus IV único",dur:"Teste diagnóstico",evid:"🟡"},
      {nome:"Aumento sustentado testosterona",dose:"1,5–4 μg/kg/h",freq:"Infusão IV contínua",dur:"4–22 horas",evid:"🟡"},
      {nome:"Fertilidade / hipogonadismo (off-label)",dose:"100–200 mcg/inj.",freq:"2–3×/sem SC",dur:"4–12 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"LH / FSH",quando:"Baseline · 30 min pós-bolus · semestral (tratamento)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Testosterona total / estradiol",quando:"Baseline · 24–48h pós-bolus · mensal (tratamento)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Prolactina",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"TSH / função tireoidiana",quando:"Baseline",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia hormônio-dependente · Gestação (exceto protocolos específicos IVF)"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Infusão contínua → dessensibilização do eixo HPG · Usar pulsátil ou intermitente para evitar taquifilaxia"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"GnRH análogos: possível interação/competição no receptor"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Flushing transitório · Náusea leve · Dessensibilização HPG com infusão prolongada · Ausência de dados de longo prazo"},
    ],
  },

  // ══ NEUROLÓGICO ══
  {
    id:"dihexa",name:"Dihexa",cas:"1401708-83-5",
    alt:"PNB-0408",classe:"HGF mimético / Potenciador neurotrófico",
    sub:"Oligopeptídeo HGF mimético · Neurogênese e sinaptogênese potentes",
    categoria:"Neurológico / Cognitivo",
    evidencia:"🔴",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"PRÉ-CLÍNICO (prodrug falhou fase III)",segLabel:"MODERADO",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Liga-se ao HGF com alta afinidade → potencializa receptor c-Met (allosteric) · Induz spinogênese, sinaptogênese e neurogênese no hipocampo · Atravessa BBB eficientemente · PI3K/AKT, MAPK"},
      {icon:"💊",label:"Via",desc:"Oral (alta biodisponibilidade BBB) · Cápsulas 5–30 mg · Ou pó liofilizado SC/intranasal · PM ~500–600 Da permite penetração cerebral"},
      {icon:"📊",label:"Eficácia",desc:"Pré-clínico: 7× mais potente que BDNF em neurogênese · Resgata memória em modelos Alzheimer/TBI · Prodrug fosgonimeton (Athira): falhou fase III LIFT-AD 2024–2025"},
      {icon:"⚡",label:"Diferencial",desc:"Extrema potência em sinaptogênese pré-clínica · Mencionado no livro Seeds Cap.10 para neuroplasticidade · Cautela: potencial mitogênico via c-Met"},
    ],
    topico:null,
    fases:[
      {tag:"INÍCIO",cor:C.inducao,dose:"5–10 mg/dia",freq:"1×/dia oral",dur:"2–4 semanas",obs:"Início baixo · Monitorar efeitos cognitivos e colaterais (cefaleia, ansiedade)"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"10–30 mg/dia",freq:"1×/dia oral",dur:"4–12 semanas",obs:"Não exceder 30 mg/dia · Ciclos 90 dias on / 30 off pela falta de dados de longo prazo"},
    ],
    indicacoes:[
      {nome:"Melhora cognitiva / neurogênese",dose:"5–10 mg/dia (início)",freq:"1×/dia oral",dur:"4–12 semanas",evid:"🔴"},
      {nome:"Recuperação de memória / TBI",dose:"10–30 mg/dia",freq:"1×/dia oral",dur:"Até melhora",evid:"🔴"},
      {nome:"Neuroproteção / Alzheimer-like",dose:"10–20 mg/dia",freq:"1×/dia oral",dur:"Ciclos supervisionados",evid:"🔴"},
    ],
    monit:[
      {nome:"Avaliação cognitiva (MoCA, MMSE)",quando:"Baseline · 4 semanas · cada 8 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Marcadores tumorais (CEA, AFP se risco)",quando:"Baseline (cautela c-Met mitogênico)",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Avaliação neurológica",quando:"Baseline · mensal",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Câncer ativo (ativação c-Met potencial mitogênico) · Gestação · Condições neurológicas graves sem supervisão especializada"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Inibidores de c-Met (cabozantinibe, crizotinibe): antagonismo potencial"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Idosos com risco oncológico: screening prévio obrigatório · Pediátrico: contraindicado"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Cefaleia leve · Ansiedade · Distúrbios do sono · Desconforto digestivo · Prodrug fosgonimeton falhou fase III 2024–2025 (sem eficácia em Alzheimer)"},
    ],
  },

  {
    id:"dsip", name:"DSIP", cas:"62568-57-4",
    alt:"Delta Sleep Inducing Peptide", classe:"Neuropeptídeo modulador do sono",
    sub:"Nonapeptídeo · Indução sono delta e neuroproteção",
    categoria:"Neurológico / Cognitivo",
    evidencia:"🔴",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"ESTUDOS ANTIGOS / ANEDÓTICO",segLabel:"FAVORÁVEL",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Nonapeptídeo (Trp-Ala-Gly-Gly-Asp-Ala-Ser-Gly-Glu) · Descoberto em 1977 por Monnier · Atravessa BBB · ↑ ondas delta (sono profundo) · Modulação opioide, adrenocortical e HPA · ↓ cortisol e ACTH · Efeito antistresse"},
      {icon:"💉",label:"Indicações",desc:"Insônia / distúrbios do sono · Redução de cortisol / estresse crônico · Síndrome de abstinência (álcool/opioides) · Neuroproteção antioxidante · Modulação HPA em burnout"},
      {icon:"📊",label:"Eficácia",desc:"Estudos 1970–90: ↑ sono delta em animais e humanos por infusão IV · Estudos humanos pequenos: ↑ sonolência subjetiva · ↓ cortisol noturno · Sem RCTs modernos de qualidade · Dados inconsistentes"},
      {icon:"⚡",label:"Diferencial",desc:"Único peptídeo endógeno com efeito predominante em sono delta · Meia-vida ~30 min IV · SC possivelmente mais sustentada · Efeito antistresse adicional via HPA · Ausência de dados farmacológicos modernos"},
    ],
    topico:null,
    fases:[
      {tag:"SONO / ESTRESSE",cor:C.inducao,dose:"200–400 mcg",freq:"1×/dia SC (noturno)",dur:"4–8 semanas",obs:"Injeção 30–60 min antes de dormir · Em jejum ou pós-jantar leve · Ciclos de 4 semanas com pausa 1 semana"},
    ],
    indicacoes:[
      {nome:"Insônia / melhora qualidade do sono",dose:"200–400 mcg SC noturno",freq:"1×/dia",dur:"4 semanas",evid:"🔴"},
      {nome:"Redução cortisol / estresse crônico",dose:"200 mcg SC noturno",freq:"1×/dia",dur:"4 semanas",evid:"🔴"},
      {nome:"Síndrome de abstinência (adjuvante)",dose:"200–400 mcg SC",freq:"1–2×/dia",dur:"2–4 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"Qualidade do sono (diário/PSQI)",quando:"Baseline · 2 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Cortisol matinal",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Gestação · Lactação · Depressão grave · Apneia do sono grave não tratada"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Benzodiazepínicos / hipnóticos: potenciação sedativa possível · Opioides: cautela em modulação opioide"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Sonolência diurna leve · Dor local SC · Dados de segurança humana muito limitados · Perfil anedótico favorável"},
    ],
  },

  {
    id:"selank", name:"Selank", cas:"129954-34-3",
    alt:"TP-7", classe:"Heptapeptídeo anxiolítico sintético",
    sub:"Análogo da Tuftsin · Ansiedade, cognição e neuroproteção",
    categoria:"Neurológico / Cognitivo",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🟡",
    evidLabel:"ESTUDOS CLÍNICOS (Rússia)",segLabel:"FAVORÁVEL",regLabel:"APROVADO RU (gotas nasais)",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Heptapeptídeo Thr-Lys-Pro-Arg-Pro-Gly-Pro · Análogo da Tuftsin (imunomodulador) com extensão estabilizante · ↑ BDNF, NGF hipocampal · Modulação GABAérgica e serotoninérgica · ↓ ansiedade sem sedação · ↑ expressão gênica BDNF/NTRK2"},
      {icon:"💉",label:"Indicações",desc:"Transtornos de ansiedade generalizada · Estresse crônico · Depressão ansiosa · Melhora cognitiva · Imunomodulação leve · Aprovado na Rússia como ansiolítico sem sedação"},
      {icon:"📊",label:"Eficácia",desc:"Estudos russos (Seredenin, Gudasheva): Ansiolítico comparável a benzodiazepínicos sem sedação · ↑ BDNF hipocampal · Melhora atenção e memória de trabalho · ↓ ansiedade (HAM-A) em transtorno ansioso"},
      {icon:"⚡",label:"Diferencial",desc:"Ansiolítico sem sedação, tolerância ou dependência física · Aprovado RU para uso nasal · Combinação com Semax para efeito cognitivo + ansiolítico · PM ~863 Da"},
    ],
    topico:null,
    fases:[
      {tag:"INDUÇÃO",cor:C.inducao,dose:"250 mcg/dia",freq:"1–2×/dia SC ou intranasal",dur:"Sem 1–2",obs:"Iniciar em dose baixa · Avaliar tolerância e resposta ansiolítica"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"250–500 mcg/dia",freq:"1–2×/dia SC ou intranasal",dur:"Sem 3–8",obs:"Ajustar conforme resposta · 5 gotas 0,15% nasais = ~250 mcg/narina"},
    ],
    indicacoes:[
      {nome:"Ansiedade generalizada / estresse",dose:"250–500 mcg/dia",freq:"1–2×/dia SC ou intranasal",dur:"4–8 semanas",evid:"🟡"},
      {nome:"Melhora cognitiva (atenção/memória)",dose:"250 mcg/dia",freq:"1×/dia SC",dur:"4–6 semanas",evid:"🔴"},
      {nome:"Imunomodulação leve",dose:"250 mcg",freq:"1×/dia SC",dur:"4 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"Escalas de ansiedade (HAM-A, GAD-7)",quando:"Baseline · 2 semanas · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Estado mental / humor",quando:"Semanal nas primeiras 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Gestação · Lactação · Hipersensibilidade · Depressão bipolar fase maníaca"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Benzodiazepínicos: potenciação ansiolítica · Antidepressivos serotoninérgicos: cautela"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Irritação nasal (uso intranasal) · Sonolência leve (raro) · Dor local SC · Sem síndrome de abstinência documentada · Estudos de longo prazo ausentes no ocidente"},
    ],
  },

  {
    id:"semax", name:"Semax", cas:"80714-61-0",
    alt:"MEHFPGP", classe:"Análogo ACTH(4-10) nootrópico",
    sub:"Heptapeptídeo nootrópico · Neuroproteção, AVC e cognição",
    categoria:"Neurológico / Cognitivo",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🟡",
    evidLabel:"ESTUDOS CLÍNICOS (Rússia)",segLabel:"FAVORÁVEL",regLabel:"APROVADO RU (gotas nasais)",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Análogo sintético do fragmento ACTH(4-10) sem atividade adrenocortical · ↑ BDNF, NGF, NT-3 hipocampal e cortical · Upregula genes de neuroproteção · ↑ dopamina e serotonina prefrontal · Melhora transmissão colinérgica · Atravessa BBB via inalação nasal"},
      {icon:"💉",label:"Indicações",desc:"Neuroproteção pós-AVC isquêmico · Melhora cognitiva e atenção · Doença de Alzheimer (adjuvante) · Encefalopatia circulatória · Combinado com Selank para cognitivo + ansiolítico"},
      {icon:"📊",label:"Eficácia",desc:"Estudos clínicos russos: ↓ déficit neurológico pós-AVC em 72h · ↑ BDNF 1,4–2× em CSF · ↑ atenção e memória de trabalho · Aprovado na Rússia para encefalopatias · ↑ resistência ao estresse oxidativo neuronal"},
      {icon:"⚡",label:"Diferencial",desc:"Único peptídeo ACTH-like sem efeitos adrenocorticais · Nasal: biodisponibilidade cerebral direta · N-acetil-Semax: versão lipofilizada mais potente · PM ~864 Da"},
    ],
    topico:null,
    fases:[
      {tag:"NEUROPROTEÇÃO AGUDA",cor:C.red,dose:"12–18 mcg/kg/dia intranasal",freq:"2–3×/dia intranasal",dur:"10 dias",obs:"Protocolo AVC agudo · Administrar nas primeiras 72h · Gotas 0,1% ou 1%"},
      {tag:"COGNITIVO CRÔNICO",cor:C.steel,dose:"300–600 mcg/dia",freq:"1–2×/dia intranasal",dur:"4–12 semanas",obs:"Ciclos 2–4 semanas com pausa 1–2 semanas · Aplicar por pressão nasal suave"},
    ],
    indicacoes:[
      {nome:"Neuroproteção pós-AVC",dose:"12–18 mcg/kg/dia",freq:"2–3×/dia intranasal",dur:"10 dias agudo",evid:"🟡"},
      {nome:"Melhora cognitiva / atenção",dose:"300–600 mcg/dia",freq:"1–2×/dia intranasal",dur:"4–8 semanas",evid:"🟡"},
      {nome:"Neuroproteção / antienvelhecimento cognitivo",dose:"300 mcg/dia",freq:"1×/dia intranasal",dur:"Ciclos supervisionados",evid:"🔴"},
    ],
    monit:[
      {nome:"Avaliação cognitiva (MoCA, TMT)",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Pressão arterial",quando:"Baseline · 2 semanas (dopaminérgico)",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"ACTH / Cortisol (segurança)",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Gestação · Lactação · Ansiedade grave descompensada · Epilepsia não controlada"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Estimulantes (cafeína, anfetaminas): potenciação dopaminérgica · Antipsicóticos: antagonismo"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Irritação nasal · Cefaleia leve transitória · Agitação/hiperatividade em doses altas · Insônia se administrado tarde · Sem eventos adversos graves documentados"},
    ],
  },

  {
    id:"humanin",name:"Humanin",cas:"—",
    alt:"HN, S14G-Humanin, HNG",classe:"Peptídeo mitocondrial 16S rRNA",
    sub:"Peptídeo mitocondrial 24aa · Neuroprotetor · Anti-apoptótico · Longevidade",
    categoria:"Neurológico / Cognitivo",
    evidencia:"🔴",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"PRÉ-CLÍNICO + OBSERVACIONAL",segLabel:"FAVORÁVEL",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Peptídeo 24aa (MAPRGFSCLLLLTSEIDLPVKRRA) codificado pelo mtDNA 16S rRNA · Liga-se a FPRL1, CNTFR, trimeric complex (IGF-1R + IL-6R + CNTFR) · Inibe Bax mitocondrial · Mantém potencial de membrana · Ativa STAT3, SOD2, catalase · ↓ Aβ/tau"},
      {icon:"💉",label:"Indicações",desc:"Neuroproteção (Alzheimer, Parkinson) · DM tipo 2 (melhora sensibilidade insulínica) · Senescência celular / longevidade mitocondrial · Análogo HNG 1000× mais potente"},
      {icon:"📊",label:"Eficácia",desc:"Pré-clínico: ↓ neurotoxicidade Aβ · Protege dopaminérgicos de MPTP · ↑ tolerância glicose · ↓ SASP · Níveis plasmáticos reduzidos em Alzheimer/Parkinson/DM2/envelhecimento"},
      {icon:"⚡",label:"Diferencial",desc:"Análogo S14G-HN (HNG): 1000× mais potente · Via intranasal para penetração cerebral · Potencial mitogênico teórico (cautela neoplasia)"},
    ],
    topico:null,
    fases:[
      {tag:"PROTOCOLO",cor:C.steel,dose:"1–5 mg/dia SC ou intranasal",freq:"Diário ou 3–5×/sem",dur:"4–12 semanas",obs:"Análogo HNG: 0,1–1 mg/dia (mais potente) · Intranasal para neuroproteção · Pausas para avaliação"},
    ],
    indicacoes:[
      {nome:"Neuroproteção / Alzheimer-like",dose:"1–5 mg/dia",freq:"Diário SC/intranasal",dur:"4–12 semanas",evid:"🔴"},
      {nome:"DM tipo 2 / sensibilidade insulínica",dose:"1–3 mg/dia",freq:"Diário SC",dur:"6–12 semanas",evid:"🔴"},
      {nome:"Senescência / longevidade mitocondrial",dose:"1–2 mg/dia",freq:"Diário SC",dur:"Ciclos supervisionados",evid:"🔴"},
    ],
    monit:[
      {nome:"Marcadores tumorais (cautela anti-apoptótico)",quando:"Baseline (screening oncológico)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia / HbA1c",quando:"Baseline · 4 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Avaliação cognitiva (MoCA)",quando:"Baseline · 4 semanas · cada 8 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Marcadores inflamatórios",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa (ativação vias anti-apoptóticas → potencial mitogênico teórico) · Gestação · Lactação"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Análogos HNG: 1000× mais potente → doses muito menores · Ajuste rigoroso se usar análogos"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Dor no local (SC) · Fadiga · Ausência de dados de longo prazo em humanos · Perfil pré-clínico favorável"},
    ],
  },

  // ══ VASOATIVOS / SEXUAIS ══
  {
    id:"vip", name:"VIP", cas:"37221-79-7",
    alt:"Peptídeo Intestinal Vasoativo", classe:"Neuropeptídeo vasoativo",
    sub:"Neuropeptídeo vasodilatador · Inflamação, pulmão e ritmo circadiano",
    categoria:"Vasoativo / Sexual",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"FASE I-II (DPOC, hipertensão pulmonar)",segLabel:"MODERADO",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Polipeptídeo 28aa · Liga-se a VPAC1/VPAC2 → ↑ AMPc → vasodilatação pulmonar e sistêmica · Broncodilatador potente · ↓ TNF-α, IL-6, NF-κB · Modulação neuroendócrina: ↑ prolactina, ↓ TSH · Regula ritmo circadiano (NSQ)"},
      {icon:"💉",label:"Indicações",desc:"Hipertensão arterial pulmonar (investigacional) · DPOC / asma (broncodilatação) · SMAS (Síndrome de ativação mastócito) · Disfunção erétil (vasodilatação) · Pós-COVID respiratório"},
      {icon:"📊",label:"Eficácia",desc:"Fase I-II: Inalação VIP → broncodilatação sustentada em DPOC · ↓ resistência vascular pulmonar em HAP · Anti-inflamatório potente em modelos de sépsis e autoimunidade · Meia-vida ~1–2 min (IV) → uso inalatório preferido"},
      {icon:"⚡",label:"Diferencial",desc:"Vasodilatação + broncodilatação + anti-inflamatório em 1 molécula · Via inalatória contorna meia-vida curta IV · Efeito em ritmo circadiano (regulação SCN) · Uso off-label em SMAS via clínicas especializadas"},
    ],
    topico:null,
    fases:[
      {tag:"INALAÇÃO",cor:C.steel,dose:"400–1.200 mcg/dia inalado",freq:"4×/dia inalatório",dur:"4–12 semanas",obs:"Reconstituir em solução isotônica · Nebulizador de malha ou jato · Protocolo Mathison: 300 mcg 4×/dia"},
      {tag:"SUBCUTÂNEO",cor:C.teal,dose:"50–200 mcg/dia SC",freq:"1–2×/dia",dur:"4–8 semanas",obs:"Off-label · Meia-vida SC > IV · Monitorar hipotensão pós-injeção"},
    ],
    indicacoes:[
      {nome:"Hipertensão arterial pulmonar (adjuvante)",dose:"400–800 mcg/dia inalado",freq:"4×/dia inalatório",dur:"12 semanas",evid:"🟡"},
      {nome:"DPOC / broncoespasmo",dose:"300–600 mcg/dia inalado",freq:"3–4×/dia",dur:"4–8 semanas",evid:"🟡"},
      {nome:"SMAS / inflamação mastocitária",dose:"50–200 mcg/dia SC",freq:"1×/dia",dur:"4–12 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"Pressão arterial / FC",quando:"Antes e 30 min após cada dose · Baseline",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Função pulmonar (espirometria)",quando:"Baseline · 4 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório SC"},
      {nome:"Prolactina",quando:"Baseline · 4 semanas (↑ prolactina esperada)",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Hipotensão grave · Hipersensibilidade · Gestação · Lactação"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Anti-hipertensivos: potenciação hipotensora → reduzir doses · Nitratos: hipotensão grave"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Hipotensão (pós-dose) · Flushing · Taquicardia reflexa · Irritação das vias aéreas (inalação) · ↑ Prolactina · Meia-vida curta IV limita uso endovenoso"},
    ],
  },
  {
    id:"pt141", name:"PT-141 / Bremelanotida", cas:"189691-06-3",
    alt:"Vyleesi", classe:"Agonista MC3R/MC4R",
    sub:"Agonista receptores melanocortina · Disfunção sexual feminina e masculina",
    categoria:"Vasoativo / Sexual",
    evidencia:"🟢",seguranca:"🟡",regulatorio:"🟢",
    evidLabel:"ALTA (aprovação FDA 2019)",segLabel:"MODERADO",regLabel:"APROVADO FDA (Vyleesi – mulheres)",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Heptapeptídeo cíclico análogo da α-MSH · Agonista MC3R/MC4R no SNC (hipotálamo/sistema límbico) · ↑ dopamina e noradrenalina em vias sexuais centrais · Mecanismo CENTRAL (não periférico como sildenafil) · Não depende de estímulo vascular direto"},
      {icon:"💉",label:"Indicações",desc:"TDSH (Transtorno do desejo sexual hipoativo) em mulheres na pré-menopausa (aprovado FDA) · Disfunção erétil (masculino, off-label) · Disfunção sexual induzida por ISRS · Libido em hipogonadismo"},
      {icon:"📊",label:"Eficácia",desc:"RECONNECT trials: ↑ desejo sexual e ↓ sofrimento em TDSH feminino · Aprovado FDA jun/2019 (Vyleesi) · Off-label masculino: ↑ ereção independente de PDE5i · 45 min antes da relação sexual"},
      {icon:"⚡",label:"Diferencial",desc:"Única abordagem CENTRAL para desejo sexual (vs. PDE5i: periférico) · Funciona em ambos os sexos · Ação 4–12h · Máx. 1×/dia, ≤8×/mês · Vyleesi: autorinjector SC abdômen/coxa · Metabólito ativo da melanotan II"},
    ],
    topico:null,
    fases:[
      {tag:"DOSE PADRÃO FDA",cor:C.inducao,dose:"1,75 mg",freq:"1× PRN SC (45 min antes)",dur:"Máx. 1×/dia · ≤8×/mês",obs:"Autorinjector SC abdômen/coxa · Evitar uso com álcool (↑ náusea) · Esperar 45–60 min para efeito pleno"},
      {tag:"OFF-LABEL",cor:C.steel,dose:"0,5–1,75 mg",freq:"1× PRN SC",dur:"Uso conforme necessidade",obs:"Masculino: doses menores são frequentemente eficazes (0,5–1 mg) · Titulação para minimizar náusea"},
    ],
    indicacoes:[
      {nome:"TDSH feminino pré-menopausa (FDA aprovado)",dose:"1,75 mg SC PRN",freq:"1× antes atividade sexual",dur:"Uso conforme necessidade",evid:"🟢"},
      {nome:"Disfunção erétil (off-label)",dose:"0,5–1,75 mg SC",freq:"1× PRN",dur:"Uso conforme necessidade",evid:"🟡"},
      {nome:"Disfunção sexual por ISRS",dose:"1 mg SC",freq:"1× PRN",dur:"Uso conforme necessidade",evid:"🔴"},
    ],
    monit:[
      {nome:"Pressão arterial",quando:"Baseline · Medir 2h pós-dose 1ª vez (↑ transitória)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Coloração pele/mucosas",quando:"Uso prolongado (hiperpigmentação facial rara)",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Doença cardiovascular grave · Hipertensão não controlada · Hipotensão postural · Gestação (FDA contraindicado)"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Álcool: ↑ náusea significativamente · Anti-hipertensivos: potenciação hipotensora"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Agentes vasoconstritores: antagonismo · ISRS: resultado imprevisível (base da indicação off-label)"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Gestação: FDA categoria X · Pós-menopausa: sem aprovação (dados limitados) · Pediátrico: contraindicado"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Náusea (40%) · Rubor facial · Cefaleia · ↑ PA transitória · Hiperpigmentação local (uso crônico) · Vômito · Fadiga"},
    ],
  },
  {
    id:"ocitocina", name:"Ocitocina", cas:"50-56-6",
    alt:"Syntocinon, Pitocin", classe:"Nonapeptídeo neurohipofisário",
    sub:"Hormônio do vínculo social · Comportamento, ansiedade social e autismo",
    categoria:"Vasoativo / Sexual",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🟡",
    evidLabel:"ALTA (obstétrico) / MODER. (comportamental)",segLabel:"MODERADO",regLabel:"APROVADO (uso obstétrico) · OFF-LABEL (nasal)",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Nonapeptídeo (Cys-Tyr-Ile-Gln-Asn-Cys-Pro-Leu-Gly-NH₂) · Produzido no hipotálamo, liberado na neurohipófise · Liga-se ao receptor OT-R (GPCR) · ↑ vínculo, confiança, empatia · ↓ amígdala em processamento de ameaça · Regula HPA · Contração uterina e ejeção láctea"},
      {icon:"💉",label:"Indicações",desc:"Obstétricas (aprovado): indução do trabalho de parto · Hemorragia pós-parto · Comportamentais (off-label): TEA, ansiedade social, PTSD · Disfunção erétil · Vínculo social em terapia"},
      {icon:"📊",label:"Eficácia",desc:"Obstétrico: ↑ contração uterina eficaz · Comportamental (intranasal): meta-análise TEA: ↑ cognição social em estudos pequenos (inconsistente) · PTSD: ↓ excitação amígdala em neuroimagem · Resultados heterogêneos"},
      {icon:"⚡",label:"Diferencial",desc:"Único nonapeptídeo com uso clínico obstétrico amplo · Intranasal: atravessa BBB rapidamente (30 min) · Meia-vida IV 1–6 min vs. intranasal ~30–60 min · Efeito sexo-dependente (dimórfico)"},
    ],
    topico:null,
    fases:[
      {tag:"OBSTÉTRICO",cor:C.inducao,dose:"0,5–8 mUI/min IV",freq:"Infusão IV contínua titulada",dur:"Trabalho de parto",obs:"Protocolo hospitalar · Titulação por tocólogo · Monitorar padrão contrações e BCF"},
      {tag:"COMPORTAMENTAL (OFF-LABEL)",cor:C.steel,dose:"20–40 UI intranasal",freq:"1–2×/dia intranasal",dur:"4–12 semanas",obs:"1–2 jatos por narina (10 UI/jato) · 30 min antes de situação social ou sessão terapêutica · Evitar doses >80 UI/dia"},
    ],
    indicacoes:[
      {nome:"Indução do trabalho de parto",dose:"0,5–8 mUI/min IV",freq:"Infusão IV",dur:"Trabalho de parto",evid:"🟢"},
      {nome:"TEA / cognição social (off-label)",dose:"24 UI intranasal",freq:"1×/dia intranasal",dur:"4–12 semanas",evid:"🟡"},
      {nome:"Ansiedade social / PTSD (off-label)",dose:"20–40 UI intranasal",freq:"1–2×/dia",dur:"4–8 semanas",evid:"🟡"},
    ],
    monit:[
      {nome:"Pressão arterial / FC",quando:"Baseline · durante uso (↑ ou ↓ PA possível)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Sódio sérico (hiponatremia)",quando:"Baseline · 2 semanas uso prolongado",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Estado mental / humor",quando:"Semanal em uso comportamental",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Situações obstétricas: DCP · Apresentação anômala grave · Insuficiência placentária grave · Comportamental: uso isolado sem acompanhamento psicológico"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Ocitocina IV: hiperestimulação uterina → bradicardia fetal · Prostaglandinas: potenciação uterotônica"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Anti-hipertensivos: hipotensão · SSRI: alteração serotoninérgica-ocitocina · Álcool: inibição liberação"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Obstétrico: taquissistolia, bradicardia fetal, hiponatremia · Comportamental: ↑ ciúme/agressividade (raro) · Cefaleia · Irrigação nasal · Dependência emocional teórica (uso prolongado)"},
    ],
  },
  {
    id:"pps", name:"PPS", cas:"37300-23-5",
    alt:"Elmiron, Pentosan Polisulfato", classe:"Polissacarídeo sulfatado semissintético",
    sub:"Anti-inflamatório urothelial · Cistite intersticial e reparo cartilagem",
    categoria:"Anti-inflamatório / Cicatrização",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🟢",
    evidLabel:"MODERADA",segLabel:"MODERADO",regLabel:"APROVADO FDA (Elmiron) · ANVISA off-label",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Polissacarídeo sulfatado semissintético (análogo heparina) · Restaura camada de glicosaminoglicano (GAG) da mucosa urotelial · ↓ permeabilidade urotelial · Anti-inflamatório local · Potencial reparo de cartilagem via ↑ síntese proteoglicanos · Anticoagulante fraco"},
      {icon:"💉",label:"Indicações",desc:"Cistite intersticial / síndrome da bexiga dolorosa (FDA aprovado) · Artrose / regeneração cartilagem (off-label) · Endometriose (off-label) · Reparo de tecidos com GAG"},
      {icon:"📊",label:"Eficácia",desc:"FDA 1996: ↓ dor e urgência em cistite intersticial em 32% vs. 16% placebo · Artrose: estudos pequenos mostram ↓ dor e ↑ função articular · Alerta FDA 2020: risco de maculopatia pigmentária com uso prolongado (>800g cumulativo)"},
      {icon:"⚡",label:"Diferencial",desc:"Único tratamento oral aprovado para cistite intersticial · PM ~4.000–6.000 Da · Biodisponibilidade oral ~3% (intensa excreção urinária) · Alerta maculopatia retiniana com uso prolongado"},
    ],
    topico:null,
    fases:[
      {tag:"INDUÇÃO",cor:C.inducao,dose:"100 mg",freq:"3×/dia oral (30 min antes refeições)",dur:"Sem 1–4",obs:"Dose padrão FDA aprovada · Em jejum para máxima absorção · Benefício pode demorar 3–6 meses"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"100 mg",freq:"3×/dia oral",dur:"Até resposta (mín. 3–6 meses)",obs:"Descontinuar se sem melhora em 6 meses · Monitorar olhos anualmente se uso prolongado"},
    ],
    indicacoes:[
      {nome:"Cistite intersticial / bexiga dolorosa",dose:"100 mg 3×/dia",freq:"3×/dia oral",dur:"3–6 meses (contínuo)",evid:"🟡"},
      {nome:"Artrose / reparo cartilagem (off-label)",dose:"100 mg 3×/dia",freq:"3×/dia oral",dur:"3–6 meses",evid:"🔴"},
    ],
    monit:[
      {nome:"Sintomas urinários (VAS, O'Leary-Sant)",quando:"Baseline · mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Exame oftalmológico (maculopatia)",quando:"Baseline · anual se uso >2 anos",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Coagulação (TP/INR se anticoagulado)",quando:"Baseline se anticoagulação",prior:"recom",priorLabel:"⚠️ Se anticoagulado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Coagulopatias graves · Trombocitopenia · Hipersensibilidade · Gestação (categoria B — usar com cautela)"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Anticoagulantes (varfarina, heparinas): potenciação anticoagulante → monitorar INR · AAS/AINEs: ↑ risco sangramento"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Maculopatia pigmentária retiniana (uso prolongado >800g cumulativo — alerta FDA 2020) · Queda de cabelo · Diarreia · ↑ enzimas hepáticas · Equimoses · Hemorragia (raro)"},
    ],
  },

  // ══ ANTIOXIDANTES / CELULARES ══
  {
    id:"glutationa", name:"Glutationa", cas:"70-18-8",
    alt:"GSH, L-Glutationa reduzida", classe:"Tripeptídeo antioxidante endógeno",
    sub:"Principal antioxidante intracelular · Detoxificação e imunidade",
    categoria:"Antioxidante / Celular",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🟡",
    evidLabel:"MODERADA (IV/inalatória)",segLabel:"FAVORÁVEL",regLabel:"SUPLEMENTO / OFF-LABEL (IV/SC)",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Tripeptídeo Glu-Cys-Gly · Antioxidante intracelular mais abundante · Neutraliza ERO (H₂O₂, radicais OH·) · Cofator glutationa peroxidase/S-transferase · Detoxificação fase II hepática · Regenera vitaminas C e E · ↑ NK e linfócitos T"},
      {icon:"💉",label:"Formas",desc:"IV: 600–2.400 mg/sessão (maior biodisponibilidade) · SC: 100–400 mg/dia · Inalatória: 600 mg/sessão (DPOC) · Lipossomal oral: 250–1.000 mg/dia · Precursores: NAC, glicina+NAC (mais econômicos)"},
      {icon:"📊",label:"Eficácia",desc:"IV: ↑ GSH plasmática e eritrocitária significativamente · ↓ biomarcadores oxidativos · Neuroproteção em Parkinson (estudos piloto) · Clareamento de pele (off-label, uso estético controverso) · Oral convencional: biodisponibilidade muito baixa (~1%)"},
      {icon:"⚡",label:"Diferencial",desc:"Precursores orais (NAC, GlyNAC) mais custo-efetivos para uso crônico · IV/SC para reposição rápida · Efeito clareador (off-label) via ↓ melanina (cautela) · Meia-vida intracelular ~4–5 dias"},
    ],
    topico:null,
    fases:[
      {tag:"IV INTENSIVO",cor:C.inducao,dose:"600–1.200 mg/sessão IV",freq:"2–3×/semana IV",dur:"4–8 semanas",obs:"Infusão lenta 15–30 min · Solução salina 0,9% · Monitorar reação anafilática 1ª sessão"},
      {tag:"SC / MANUTENÇÃO",cor:C.steel,dose:"100–200 mg",freq:"3–5×/semana SC",dur:"Indefinido com pausas",obs:"SC menos dolorosa que IV · Concentração 200 mg/mL em água estéril"},
      {tag:"ORAL LIPOSSOMAL",cor:C.teal,dose:"500 mg–1 g/dia",freq:"1–2×/dia oral",dur:"Contínuo (manutenção)",obs:"Lipossomal absorção ~50% vs <1% convencional · Em jejum · Custo > NAC"},
    ],
    indicacoes:[
      {nome:"Antioxidação / detoxificação (IV)",dose:"600–1.200 mg 2–3×/semana",freq:"2–3×/sem IV",dur:"4–8 semanas",evid:"🟡"},
      {nome:"DPOC / estresse oxidativo pulmonar (inalação)",dose:"600 mg/sessão inalado",freq:"2×/dia",dur:"4–8 semanas",evid:"🟡"},
      {nome:"Neuroproteção (Parkinson, off-label)",dose:"1.400 mg IV 2–4×/semana",freq:"2–4×/sem IV",dur:"12 semanas",evid:"🔴"},
      {nome:"Longevidade / antienvelhecimento",dose:"GlyNAC oral 100–200 mg/kg/dia",freq:"Diário oral",dur:"Ciclos supervisionados",evid:"🟡"},
    ],
    monit:[
      {nome:"GSH eritrocitária (se disponível)",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Marcadores oxidativos (MDA, 8-OHdG)",quando:"Baseline · 8 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Função renal e hepática",quando:"Baseline · 3 meses (uso IV prolongado)",prior:"obrig",priorLabel:"⛔ Obrigatório IV"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Hipersensibilidade documentada · Quimioterapia platina (pode ↓ eficácia) · Gestação: precaução"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Quimioterapia (cisplatina/carboplatina): possível proteção tumoral → contraindicado em oncologia ativa"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"NAC: sinergia (NAC → ↑ GSH endógena); evitar doses cumulativas excessivas · Vitamina C IV: incompatível na mesma seringa"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Reação alérgica IV (raro) · Broncoespasmo (inalatório) · Uso estético clareador: discutível efeitos em melanina (dados inconsistentes) · NAC oral: náusea/vômito"},
    ],
  },
  {
    id:"ss31", name:"SS-31 / Elamipretida", cas:"736992-21-5",
    alt:"Bendavia, MTP-131", classe:"Peptídeo mitocondrial cardiolipina-alvo",
    sub:"Tetrapeptídeo mitocondrial · Proteção cardíaca e renal",
    categoria:"Antioxidante / Celular",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"FASE II-III (cardíaco/renal)",segLabel:"FAVORÁVEL",regLabel:"PESQUISA avançada",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Tetrapeptídeo (D-Arg-2'6'-Dmt-Lys-Phe-NH₂) · Concentra-se seletivamente na membrana mitocondrial interna · Liga-se a cardiolipina → estabiliza estrutura da crista mitocondrial · ↑ eficiência OXPHOS (complexos I, III, IV) · ↓ ROS mitocondriais · Antiapoptótico"},
      {icon:"💉",label:"Indicações",desc:"Insuficiência cardíaca (fase III) · Lesão renal aguda isquêmica · Proteção mitocondrial perioperatória · Retinopatia diabética · Cardiomiopatia aging-associated · Síndrome metabólica"},
      {icon:"📊",label:"Eficácia",desc:"MILO fase II (IC): ↑ distância caminhada 6 min, ↑ VO2max · EVOLVE fase III (IC com fração reduzida): tendência de melhora sem p significativo · DBRPC renal: ↓ AKIN score em isquemia renal perioperatória · Perfil segurança excelente"},
      {icon:"⚡",label:"Diferencial",desc:"Único peptídeo que se concentra seletivamente na membrana mitocondrial interna · Cargas alternantes (catiónico e aniônico) → alta permeabilidade mitocondrial · SC biodisponível · PM ~639 Da"},
    ],
    topico:null,
    fases:[
      {tag:"PESQUISA SC",cor:C.steel,dose:"0,05–0,25 mg/kg/dia SC",freq:"Diário SC",dur:"4–12 semanas",obs:"Dose humana baseada em ensaios fase II · Reconstituir em água estéril · Ciclos de 8–12 semanas"},
      {tag:"IV PERIOPERATÓRIO",cor:C.purple,dose:"0,05 mg/kg IV",freq:"Infusão IV pré-cirurgia",dur:"Protocolo perioperatório",obs:"Proteção renal e cardíaca em cirurgias de alto risco · Protocolo institucional"},
    ],
    indicacoes:[
      {nome:"Insuficiência cardíaca / disfunção mitocondrial",dose:"0,05–0,25 mg/kg/dia SC",freq:"Diário",dur:"4–12 semanas",evid:"🟡"},
      {nome:"Proteção renal perioperatória",dose:"0,05 mg/kg IV",freq:"Pré-cirurgia IV",dur:"Perioperatório",evid:"🟡"},
      {nome:"Envelhecimento mitocondrial / longevidade",dose:"0,05 mg/kg/dia SC",freq:"Diário",dur:"Ciclos supervisionados",evid:"🔴"},
    ],
    monit:[
      {nome:"Função renal (creatinina, eGFR)",quando:"Baseline · 4 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"BNP / NT-proBNP (cardíaco)",quando:"Baseline · 8 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Ecocardiograma",quando:"Baseline · 12 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Gestação · Lactação · Hipersensibilidade · Insuficiência renal grave (ajuste necessário)"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Sem interações medicamentosas documentadas significativas · Cautela com diuréticos potentes"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Reação local SC (eritema leve) · Astenia leve transitória · Perfil segurança fase II/III: excelente · Sem hepatotoxicidade ou nefrotoxicidade observada"},
    ],
  },

  {
    id:"epitalon",name:"Epitalon",cas:"307297-39-8",
    alt:"Epithalone, Epithalamin",classe:"Tetrapeptídeo pineal / Ativador telomerase",
    sub:"Tetrapeptídeo (AEDG) · Ativa telomerase · Geroproteção · Ritmos circadianos",
    categoria:"Antioxidante / Celular",
    evidencia:"🔴",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"ESTUDOS RUSSOS ANTIGOS",segLabel:"FAVORÁVEL",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Tetrapeptídeo Ala-Glu-Asp-Gly (AEDG) · Ativa telomerase (↑ hTERT) → alonga telômeros em células somáticas humanas · ↑ Melatonina · ↓ Peroxidação lipídica · Imunomodulador · Antioxidante"},
      {icon:"💉",label:"Indicações",desc:"Antienvelhecimento / ativação telomerase · Geroproteção e longevidade · Melhora ritmos circadianos · Retinopatia pigmentar · Neuroproteção pineal"},
      {icon:"📊",label:"Eficácia",desc:"Pré-clínico: +11–17% lifespan máximo em camundongos/ratos · Estudos russos: ↓ mortalidade em idosos cardiovasculares (sem eventos adversos em 3 anos + follow-up 12 anos) · Retinopatia: melhora acuidade visual (5 μg parabulbar 10 dias)"},
      {icon:"⚡",label:"Diferencial",desc:"Derivado do epithalamin (extrato pineal bovino) · PM ~390 Da · Alta penetração tecidual · 2–3 ciclos/ano · Atenção: ativação telomerase levanta preocupação mitogênica"},
    ],
    topico:null,
    fases:[
      {tag:"CICLO PADRÃO",cor:C.steel,dose:"5–10 mg/dia",freq:"Diário SC ou IM",dur:"10–20 dias/ciclo",obs:"Protocolo russo: 10 dias consecutivos · Repetir 2–3×/ano · Total ciclo: 50–100 mg"},
      {tag:"ALTERNATIVO",cor:C.teal,dose:"10 mg",freq:"A cada 3 dias",dur:"2 semanas/ciclo",obs:"Protocolo ucraniano · Total ~50 mg por ciclo"},
    ],
    indicacoes:[
      {nome:"Ativação telomerase / longevidade",dose:"5–10 mg/dia",freq:"Diário SC",dur:"10–20 dias/ciclo (2–3×/ano)",evid:"🔴"},
      {nome:"Geroproteção / antienvelhecimento",dose:"10 mg a cada 3 dias",freq:"A cada 3 dias",dur:"2 semanas/ciclo",evid:"🔴"},
      {nome:"Melhora ritmos circadianos / sono",dose:"1–5 mg/dia",freq:"Diário SC",dur:"10 dias/ciclo",evid:"🔴"},
    ],
    monit:[
      {nome:"Marcadores tumorais",quando:"Baseline · pré-ciclo (cautela telomerase em câncer)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"TSH / função tireoidiana",quando:"Baseline · anual",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Níveis hormonais (melatonina se possível)",quando:"Baseline · pós-ciclo",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Câncer ativo (ativação telomerase → potencial mitogênico) · Gestação · Lactação"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"FDA alerta: peptídeos podem ser imunogênicos · Monitorar marcadores tumorais antes de cada ciclo"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"Pediátrico: contraindicado · Histórico familiar de neoplasia: screening oncológico rigoroso"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Fadiga (raro) · Dor no local · Estudos russos: sem eventos adversos graves em 3 anos · Confirmação independente ocidental ausente"},
    ],
  },

  {
    id:"pinealon",name:"Pinealon",cas:"—",
    alt:"EDR (Glu-Asp-Arg)",classe:"Tripeptídeo pineal nootrópico",
    sub:"Tripeptídeo pineal Glu-Asp-Arg · Neuroproteção, sono e longevidade cerebral",
    categoria:"Antioxidante / Celular",
    evidencia:"🔴",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"PRÉ-CLÍNICO (estudos russos)",segLabel:"FAVORÁVEL",regLabel:"PESQUISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Tripeptídeo Glu-Asp-Arg codificado por gene pineal · Neuroprotetor: ↓ peroxidação lipídica · ↑ serotonina e dopamina cerebrais · Normaliza ritmos circadianos · Anti-apoptótico em neurônios"},
      {icon:"💉",label:"Indicações",desc:"Declínio cognitivo etário · Neuroproteção · Distúrbios do sono · Longevidade cerebral · Combinação com Epithalon para protocolo pineal completo"},
      {icon:"⚡",label:"Diferencial",desc:"Derivado do complexo polipeptídico pineal (série Khavinson) · Foco em neuroproteção vs. Epithalon (telomerase/geroproteção) · Estudos apenas russos — sem confirmação independente"},
    ],
    topico:null,
    fases:[
      {tag:"PROTOCOLO",cor:C.steel,dose:"5–10 mg/dia",freq:"Diário SC ou IM",dur:"10 dias/ciclo (2–3×/ano)",obs:"Analogia com Epithalon · Frequentemente combinado com Epithalon em protocolos de longevidade pineal"},
    ],
    indicacoes:[
      {nome:"Neuroproteção / declínio cognitivo",dose:"5–10 mg/dia",freq:"Diário SC",dur:"10 dias/ciclo",evid:"🔴"},
      {nome:"Distúrbios do sono / ritmo circadiano",dose:"5 mg/dia",freq:"Diário SC",dur:"10 dias/ciclo",evid:"🔴"},
    ],
    monit:[
      {nome:"Avaliação cognitiva (MoCA)",quando:"Baseline · pós-ciclo",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Marcadores tumorais (cautela geral)",quando:"Baseline",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa (precaução geral peptídeos pineais) · Gestação · Lactação"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Sem eventos adversos graves reportados · Dados apenas de estudos russos · Ausência de confirmação independente"},
    ],
  },

  // ══ PEQUENAS MOLÉCULAS / HORMONAL ══
  {
    id:"amlexanox", name:"Amlexanox", cas:"68302-57-8",
    alt:"Aphthasol", classe:"Inibidor TBK1/IKKε",
    sub:"Anti-inflamatório / inibidor de quinases · Sensibilizador insulínico",
    categoria:"Pequenas Moléculas",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🟡",
    evidLabel:"FASE II (diabetes/obesidade)",segLabel:"MODERADO",regLabel:"APROVADO (úlceras orais) · OFF-LABEL (metabólico)",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Inibe TBK1 e IKKε → ↓ fosforilação IRS-1 em Ser307 → ↑ sinalização insulínica (sensibilização) · ↓ NF-κB → anti-inflamatório · Inibe PDE (antiinflamatório adicional) · ↑ produção de calor adaptativo (termogênese beige)"},
      {icon:"💉",label:"Indicações",desc:"Úlceras aftosas orais (aprovado FDA como pasta 5%) · Obesidade / resistência insulínica (off-label, fase II) · DM tipo 2 com inflamação · Síndrome metabólica com inflamatório elevado"},
      {icon:"📊",label:"Eficácia",desc:"Úlceras: ↓ dor e cicatrização acelerada (aprovado) · Fase II DM2 (Reilly 2013): ↓ glicemia e ↓ HbA1c em subgrupo com ↑ IL-1RA sérica · ↓ peso e ↓ PCR · Efeito metabólico dependente de fenótipo inflamatório"},
      {icon:"⚡",label:"Diferencial",desc:"Único inibidor duplo TBK1/IKKε clinicamente usado · Mecanismo único entre sensibilizadores insulínicos · Resposta metabólica predita por biomarcadores inflamatórios (IL-1RA, ↑ PCR) · Oral · PM ~298 Da"},
    ],
    topico:"Pasta 5% · Aplicar 4×/dia após escovar · Direto na úlcera · Duração até cicatrização (5–10 dias)",
    fases:[
      {tag:"ÚLCERAS ORAIS",cor:C.inducao,dose:"Pasta 5% tópica",freq:"4×/dia tópico",dur:"Até cicatrização (5–10 dias)",obs:"Aprovado FDA/ANVISA para aftas · Aplicar com dedo limpo ou cotonete"},
      {tag:"OFF-LABEL METABÓLICO",cor:C.steel,dose:"25–50 mg/dia oral",freq:"1–2×/dia oral",dur:"4–12 semanas",obs:"Dose off-label baseada em fase II · Monitorar PCR, HbA1c · Selecionar pacientes com inflamação documentada"},
    ],
    indicacoes:[
      {nome:"Úlceras aftosas orais",dose:"Pasta 5% tópica",freq:"4×/dia",dur:"5–10 dias",evid:"🟡"},
      {nome:"DM tipo 2 / resistência insulínica inflamatória",dose:"25–50 mg/dia oral",freq:"1–2×/dia",dur:"12 semanas",evid:"🟡"},
      {nome:"Obesidade com inflamação crônica",dose:"25 mg/dia oral",freq:"1×/dia",dur:"12–24 semanas",evid:"🟡"},
    ],
    monit:[
      {nome:"Glicemia / HbA1c",quando:"Baseline · 6 semanas · 12 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"PCR / IL-1RA (preditor de resposta)",quando:"Baseline · 6 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Função hepática",quando:"Baseline · 12 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Hipersensibilidade · Gestação (oral) · Insuficiência hepática grave"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Insulina/sulfonilureias: ↑ sensibilidade insulínica → risco hipoglicemia · Anticoagulantes: monitorar INR"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Tópico: ardência local transitória · Oral: náusea, diarreia leve · ↑ transaminases (raro) · Cefaleia · Sem hipoglicemia isolada relatada (oral)"},
    ],
  },

  {
    id:"hcg",name:"HCG",cas:"9002-61-3",
    alt:"Gonadotrofina Coriônica Humana",classe:"Glicoproteína gonadotrófica (LH mimético)",
    sub:"Hormônio gonadotrófico LH-like · Preservação fertilidade em TRT · Hipogonadismo",
    categoria:"Hormonal",
    evidencia:"🟢",seguranca:"🟡",regulatorio:"🟢",
    evidLabel:"ALTA (indicações aprovadas)",segLabel:"MODERADO",regLabel:"APROVADO FDA/ANVISA",
    visao:[
      {icon:"🔬",label:"Mecanismo",desc:"Glicoproteína heterodimérica (α + β específica) · Liga-se ao LHCGR nas células de Leydig → ↑ AMPc → ↑ testosterona endógena · Preserva espermatogênese · Mantém volume testicular"},
      {icon:"💉",label:"Indicações Aprovadas",desc:"Hipogonadismo hipogonadotrófico masculino · Preservação fertilidade durante TRT · Indução de ovulação · Suporte fase lútea IVF"},
      {icon:"📊",label:"Eficácia",desc:"Guidelines AUA/Endocrine Society 2023: Mantém espermatogênese e ↑ testosterona intratesticular com 500–2.000 UI 2–3×/semana durante TRT · Protocolo Simeons (perda de peso): obsoleto e desaconselhado"},
      {icon:"⚡",label:"Diferencial",desc:"Única opção aprovada para manter fertilidade durante TRT · Previne atrofia testicular · Preferir SC (menos dolorosa) à IM · Monitorar estradiol (aromatização)"},
    ],
    topico:null,
    fases:[
      {tag:"HIPOGONADISMO",cor:C.inducao,dose:"1.500–5.000 UI",freq:"2–3×/semana SC/IM",dur:"Contínuo ou até fertilidade",obs:"Para indução de puberdade/fertilidade em hipogonadismo hipogonadotrófico"},
      {tag:"TRT ADJUVANTE",cor:C.steel,dose:"250–500 UI",freq:"2–3×/semana SC",dur:"Durante TRT",obs:"Preservação da fertilidade e testicular durante TRT · Guidelines AUA 2023"},
      {tag:"ESTEROIDES",cor:C.teal,dose:"250–1.000 UI",freq:"2–3×/semana SC",dur:"Durante ciclo",obs:"Prevenção atrofia testicular em usuários de esteroides anabolizantes"},
    ],
    indicacoes:[
      {nome:"Hipogonadismo hipogonadotrófico",dose:"1.500–5.000 UI",freq:"2–3×/sem SC/IM",dur:"Contínuo ou até fertilidade",evid:"🟢"},
      {nome:"Preservação fertilidade em TRT",dose:"250–500 UI",freq:"2–3×/sem SC",dur:"Durante TRT",evid:"🟢"},
      {nome:"Prevenção atrofia testicular (esteroides)",dose:"250–1.000 UI",freq:"2–3×/sem SC",dur:"Durante ciclo",evid:"🟡"},
    ],
    monit:[
      {nome:"Testosterona total/livre + estradiol",quando:"Baseline · 4 semanas · trimestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Hematócrito",quando:"Baseline · 3 meses (↑ testosterona → eritropoiese)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"PSA (homens >40a)",quando:"Baseline · semestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Espermograma",quando:"Baseline · 6 meses (se fertilidade)",prior:"recom",priorLabel:"⚠️ Se fertilidade"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Câncer de próstata ou mama · Trombofilia não controlada · Hipersensibilidade · Hiperplasia prostática grave"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"TRT exógena: HCG impede supressão do eixo HPG → monitorar testosterona total para evitar suprafisiológico"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Inibidores de aromatase: podem ser necessários se estradiol elevado · Anticoagulantes: cautela (↑ eritropoiese)"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Ginecomastia · Retenção hídrica · Acne · ↑ Estradiol · ↑ PSA · Tromboembolismo (raro) · Supressão eixo HPG em doses altas/prolongadas"},
    ],
  },

  // ══ STACKS ══
  {
    id:"stack-tb-bpc",name:"Stack TB-500 + BPC-157",cas:"—",
    alt:"TB/BPC Blend",classe:"Stack regenerativo combinado",
    sub:"Sinergia TB-500 (remodelação) + BPC-157 (proteção) · Reparo musculoesquelético",
    categoria:"Stack / Combinação",
    evidencia:"🟡",seguranca:"🟢",regulatorio:"🔴",
    evidLabel:"SINERGIA PRÉ-CLÍNICA",segLabel:"FAVORÁVEL",regLabel:"OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Sinergia",desc:"TB-500: Remodela citoesqueleto e vascularização (actina, VEGF, anti-fibrose) · BPC-157: Protege tecidos e reduz inflamação (VEGF/NO, ↓ TNF-α/IL-6) · Juntos: aceleração de reparo > cada um isolado"},
      {icon:"💉",label:"Indicações",desc:"Lesões musculares/tendíneas/ligamentares graves · Recuperação pós-cirúrgica · Cicatrização acelerada · Tendinopatias crônicas"},
      {icon:"📊",label:"Eficácia",desc:"Estudos Sikiric e outros: Sinergia em modelos de lesão muscular, tendínea e nervosa · Maior recuperação que cada peptídeo isolado · Relatos clínicos off-label promissores"},
      {icon:"⚡",label:"Diferencial",desc:"TB-500: Sistêmico (2×/semana) · BPC-157: Local + sistêmico (2×/dia) · Ciclos separados ou blend · Protocolo mais popular em medicina esportiva off-label"},
    ],
    topico:null,
    fases:[
      {tag:"CARGA",cor:C.inducao,dose:"TB: 5–10 mg/sem · BPC: 250 mcg 2×/dia",freq:"TB 2×/sem + BPC 2×/dia SC",dur:"4–6 semanas",obs:"BPC: injetar perto da lesão · TB-500: sistêmico · Fase de reparo intensivo"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"TB: 2–5 mg/sem · BPC: 250 mcg/dia",freq:"TB 2×/sem + BPC 1×/dia",dur:"4–8 semanas",obs:"Reduzir após fase de carga · Manter enquanto há lesão ativa"},
      {tag:"PAUSA",cor:C.washout,dose:"—",freq:"Suspensão",dur:"4 semanas",obs:"Pausa entre ciclos · Reavaliar necessidade de novo ciclo"},
    ],
    indicacoes:[
      {nome:"Reparo muscular/tendíneo",dose:"TB 5–10 mg/sem + BPC 250 mcg 2×/dia",freq:"TB 2×/sem · BPC 2×/dia SC",dur:"4–8 semanas",evid:"🟡"},
      {nome:"Cicatrização feridas / fibrose",dose:"TB 2–5 mg/sem + BPC 250 mcg/dia",freq:"TB 2×/sem · BPC 1×/dia SC",dur:"Até resolução",evid:"🟡"},
      {nome:"Recuperação pós-cirúrgica",dose:"TB 5 mg/sem + BPC 250 mcg 2×/dia",freq:"TB 2×/sem · BPC 2×/dia SC",dur:"4–6 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"Avaliação clínica da lesão",quando:"Semanal (dor, função, amplitude)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Função hepática/renal",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
      {nome:"Marcadores inflamatórios",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Gestação · Lactação"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"Corticosteroides: BPC-157 antagoniza efeitos adversos musculares · Imunomoduladores: cautela"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Dor no local · Efeitos imunomoduladores desconhecidos a longo prazo · Ausência de RCTs em humanos"},
    ],
  },

  {
    id:"stack-aod-tesa", name:"Stack AOD9604 + Tesamorelin", cas:"—",
    alt:"AOD/Tesa Blend", classe:"Stack GH lipolítico",
    sub:"Combinação para redução de gordura visceral e lipodistrofia",
    categoria:"Stack / Combinação",
    evidencia:"🔴",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"TEÓRICO / OFF-LABEL",segLabel:"MODERADO",regLabel:"OFF-LABEL (Tesa aprovado FDA HIV)",
    visao:[
      {icon:"🔬",label:"Composição",desc:"AOD9604 (fragmento HGH 176–191): lipolítico puro via β3-AR e PPARγ, sem ação IGF-1 · Tesamorelin (GHRH análogo): ↑ GH endógeno → lipólise visceral + efeito IGF-1 · Mecanismos complementares: direto (AOD) + indireto via GH (Tesamorelin)"},
      {icon:"💉",label:"Indicações",desc:"Adiposidade visceral refratária · Lipodistrofia em HIV/HAART (Tesamorelin aprovado FDA) · Síndrome metabólica com acúmulo visceral · Composição corporal em peri/pós-menopausa"},
      {icon:"📊",label:"Eficácia",desc:"Tesamorelin (FDA): -15–20% gordura visceral em 26 semanas em HIV · AOD9604 isolado: estudos fase II mostraram efeito lipolítico local modesto · Stack combinado: sem RCT · Teórico: sinergia por mecanismos independentes"},
      {icon:"⚡",label:"Diferencial",desc:"AOD9604: sem atividade GH sistêmica (seguro em DM) · Tesamorelin: aprovado FDA para lipodistrofia HIV (Egrifta) · Stack: sinergia teórica sem dados combinados · Menor risco hiperglicemia vs. GH exógeno"},
    ],
    topico:null,
    fases:[
      {tag:"AOD9604",cor:C.steel,dose:"300–500 mcg/dia SC",freq:"1×/dia SC (jejum)",dur:"12–24 semanas",obs:"Injeção SC abdominal · Em jejum rigoroso (30 min) para máxima lipolítica"},
      {tag:"TESAMORELIN",cor:C.teal,dose:"2 mg/dia SC",freq:"1×/dia SC",dur:"26 semanas (protocolo FDA)",obs:"Dose aprovada FDA para lipodistrofia HIV · Off-label para outras indicações"},
      {tag:"COMBINADO",cor:C.inducao,dose:"AOD 300 mcg + Tesa 1–2 mg",freq:"Ambos 1×/dia SC",dur:"12–24 semanas",obs:"Horários separados (manhã em jejum) · Sem dados de compatibilidade em combinação"},
    ],
    indicacoes:[
      {nome:"Lipodistrofia HIV / gordura visceral (Tesamorelin)",dose:"Tesamorelin 2 mg/dia",freq:"1×/dia SC",dur:"26 semanas",evid:"🟢"},
      {nome:"Adiposidade visceral off-label",dose:"AOD 300–500 mcg + Tesa 1 mg/dia",freq:"1×/dia SC cada",dur:"12–24 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"Gordura visceral (DXA ou TC)",quando:"Baseline · 12 semanas · 24 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"IGF-1 (Tesamorelin ↑ IGF-1)",quando:"Baseline · 6 semanas · trimestral",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia / HbA1c",quando:"Baseline · 3 meses",prior:"obrig",priorLabel:"⛔ Obrigatório"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · NEM-2 / MTC · Gestação · Lactação (Tesamorelin)"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Tesamorelin + GH exógeno: risco acromegalia · Insulina: monitorar glicemia (IGF-1 sensitization)"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"AOD: dor local · Tesamorelin: retenção hídrica, artralgia, ↑ IGF-1, resistência insulínica leve · Stack: sem dados combinados"},
    ],
  },

  {
    id:"stack-klow",name:"KLOW Stack",cas:"—",
    alt:"BPC-157 10mg + GHK-Cu 50mg + TB500 10mg + KPV 10mg",classe:"Stack regenerativo anti-inflamatório",
    sub:"Blend 4 peptídeos · Reparo · Regeneração · Controle inflamatório sistêmico",
    categoria:"Stack / Combinação",
    evidencia:"🔴",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"EMPÍRICO / PRÉ-CLÍNICO",segLabel:"MODERADO",regLabel:"OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Composição",desc:"BPC-157 (10mg): Reparo tecidual e proteção GI · GHK-Cu (50mg): Regeneração, colágeno, anti-aging · TB500 (10mg): Anti-fibrótico, actina, angiogênese · KPV (10mg): Anti-inflamatório via NF-κB, barreira intestinal"},
      {icon:"💉",label:"Indicações",desc:"Cicatrização de feridas pós-cirúrgicas · Lesões esportivas · Saúde intestinal (IBD-like) · Regeneração cutânea · Recuperação pós-lesão crônica"},
      {icon:"📊",label:"Eficácia",desc:"Pré-clínico: Sinergia em modelos de cicatrização acelerada · ↓ Citocinas inflamatórias · Relatos off-label: melhora pele, tendões, IBD · Total blend: ~80 mg por vial"},
      {icon:"⚡",label:"Diferencial",desc:"4 mecanismos complementares em 1 blend · BPC/TB500 fortalecem reparo e vascularização · KPV/GHK-Cu controlam inflamação e renovação · Sinergia eixo cérebro-intestino"},
    ],
    topico:null,
    fases:[
      {tag:"REPARO",cor:C.inducao,dose:"500 mcg–1 mg/dia (blend)",freq:"Diário ou 2×/dia SC perto da lesão",dur:"4–6 semanas",obs:"Reconstituir vial com água bacteriostática estéril · Alta biodisponibilidade SC"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"500 mcg/dia",freq:"Diário SC",dur:"2–4 semanas",obs:"Reduzir após fase aguda · Avaliar resposta"},
    ],
    indicacoes:[
      {nome:"Reparo tecidual / lesões",dose:"500 mcg–1 mg/dia blend",freq:"Diário/2×/dia SC",dur:"4–6 semanas",evid:"🔴"},
      {nome:"Anti-inflamatório / intestinal",dose:"500 mcg/dia",freq:"Diário SC ou oral",dur:"Até melhora",evid:"🔴"},
      {nome:"Regeneração cutânea / anti-idade",dose:"1 mg/dia",freq:"Diário SC",dur:"6–12 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"Cupremia (GHK-Cu)",quando:"Baseline · pós-ciclo (monitorar acúmulo cobre)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Avaliação clínica da lesão/condição",quando:"Semanal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Função hepática/renal",quando:"Baseline · 4 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Doença de Wilson (GHK-Cu) · Câncer ativo · Gestação · Lactação"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"GHK-Cu: separar vitamina C 4h · BPC-157: cautela com corticosteroides"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Dor no local · Sem reações alérgicas relatadas para componentes · Monitorar cobre (GHK-Cu 50mg é dose elevada)"},
    ],
  },

  {
    id:"stack-glow", name:"GLOW Stack", cas:"—",
    alt:"BPC-157 + GHK-Cu + TB-500", classe:"Stack regenerativo estético",
    sub:"Tripla combinação regenerativa · Foco em pele, cabelo e reparo tecidual",
    categoria:"Stack / Combinação",
    evidencia:"🔴",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"EMPÍRICO / PRÉ-CLÍNICO",segLabel:"MODERADO",regLabel:"OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Composição",desc:"BPC-157 (250–500 mcg/dia): Proteção tecidual, ↑ VEGF, ↓ TNF-α, reparo de mucosas · GHK-Cu (tópico + SC): ↑ colágeno I e III, ↑ elastina, ↑ GAG dérmico, anti-aging · TB-500 (2 mg/sem): actina, migração celular, anti-fibrótico, angiogênese"},
      {icon:"💉",label:"Indicações",desc:"Anti-aging cutâneo · Alopecia difusa · Cicatrização acelerada pós-procedimento estético · Regeneração pós-laser/microagulhamento · Elasticidade e firmeza"},
      {icon:"📊",label:"Eficácia",desc:"Pré-clínico: Cada componente demonstrou atividade regenerativa independente · Sinergia esperada por mecanismos complementares: GHK-Cu (síntese colágeno) + TB-500 (migração) + BPC-157 (proteção/VEGF) · Sem RCT combinado"},
      {icon:"⚡",label:"Diferencial",desc:"Stack voltado especificamente para estética e regeneração dérmica · GHK-Cu como âncora tópica · TB-500 para reparo sistêmico · BPC-157 para proteção e vascularização · Popularizado em medicina regenerativa estética"},
    ],
    topico:"GHK-Cu 0,1–2% · 1–2×/dia · pH 4,5–5,5 · Aplicar após higiene · FPS obrigatório pela manhã",
    fases:[
      {tag:"INTENSIVO",cor:C.inducao,dose:"BPC 250 mcg/dia + TB 2–5 mg/sem + GHK-Cu tópico",freq:"BPC diário SC · TB 2×/sem SC · GHK tópico 2×/dia",dur:"4–6 semanas",obs:"Fase de indução regenerativa · Monitorar cupremia (GHK-Cu SC se adicionado)"},
      {tag:"MANUTENÇÃO",cor:C.steel,dose:"BPC 250 mcg 5×/sem + TB 2 mg/sem + GHK tópico",freq:"BPC 5×/sem · TB 1×/sem · GHK diário tópico",dur:"6–12 semanas",obs:"Manutenção pós-procedimento estético · Fotodocumentação mensal"},
    ],
    indicacoes:[
      {nome:"Anti-aging / regeneração cutânea",dose:"BPC 250 mcg/dia + TB 2 mg/sem + GHK tópico 2%",freq:"BPC diário · TB 2×/sem · GHK tópico",dur:"8–12 semanas",evid:"🔴"},
      {nome:"Alopecia difusa",dose:"GHK-Cu 1–2% tópico couro cabeludo + BPC 250 mcg SC",freq:"GHK 1–2×/dia · BPC 5×/sem",dur:"12–24 semanas",evid:"🔴"},
      {nome:"Recuperação pós-procedimento estético",dose:"Stack completo intensivo",freq:"Conforme protocolo",dur:"4–6 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"Cupremia (se GHK-Cu SC)",quando:"Baseline · pós-ciclo",prior:"obrig",priorLabel:"⛔ Se GHK SC"},
      {nome:"Fotodocumentação padronizada",quando:"Baseline · 4 · 8 · 12 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"GAIS / elasticidade dérmica",quando:"Baseline · 8 semanas",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Doença de Wilson (GHK-Cu) · Câncer ativo · Gestação · Lactação"},
      {tipo:"moder",icon:"⚠️",label:"Inter. Moder.",val:"GHK-Cu: separar vitamina C 4h · BPC-157: cautela com corticosteroides tópicos · TB-500: cautela com anticoagulantes"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Eritema local tópico (transitório) · Acúmulo Cu²⁺ (monitorar cupremia) · Dor local SC · Sem interações severas relatadas entre os 3 componentes"},
    ],
  },
  {
    id:"stack-reta-tirze", name:"Stack Retatrutide + Tirzepatida", cas:"—",
    alt:"GLP-1 Triple + Dual Blend", classe:"Stack GLP-1 experimental",
    sub:"Combinação experimental agonistas duplo e triplo · Obesidade refratária",
    categoria:"Stack / Combinação",
    evidencia:"🔴",seguranca:"🔴",regulatorio:"🔴",
    evidLabel:"EXPERIMENTAL — NÃO RECOMENDADO",segLabel:"DESCONHECIDO",regLabel:"NÃO RECOMENDADO",
    visao:[
      {icon:"⚠️",label:"AVISO CRÍTICO",desc:"Stack SEM suporte científico atual · Combinação de agonistas GLP-1R sobrepostos · Risco de efeitos adversos aditivos severos (GI, cardíaco, metabólico) · NÃO utilizar sem supervisão especializada em ensaio clínico"},
      {icon:"🔬",label:"Mecanismo Teórico",desc:"Tirzepatida: agonismo GIP+GLP-1R · Retatrutide: agonismo GLP-1+GIP+Glucagon · Sobreposição significativa nos receptores GLP-1R e GIP → receptor saturation · Potencial sinergia teórica via GCG (retatrutide) sem equivalente em tirzepatida"},
      {icon:"📊",label:"Dados",desc:"NENHUM estudo combinado publicado · Risco teórico: náusea/vômito graves aditivos · Hipoglicemia · ↑ FC (GCG) · Atraso gástrico severo · Redução absorção medicamentos críticos · Pancreatite de risco aumentado"},
      {icon:"🚫",label:"Alternativa",desc:"Monoterapia com retatrutide em dose plena (12 mg/sem) mostrou perda de peso superior a tirzepatida isolada · Não há justificativa clínica para combinação · Aguardar dados de fase III completos"},
    ],
    topico:null,
    fases:[
      {tag:"⛔ NÃO RECOMENDADO",cor:C.red,dose:"—",freq:"—",dur:"—",obs:"Combinação sem embasamento científico atual · Aguardar dados clínicos de fase III e orientações regulatórias"},
    ],
    indicacoes:[
      {nome:"Obesidade refratária — NÃO RECOMENDADO",dose:"Sem protocolo estabelecido",freq:"Não aplicável",dur:"Não aplicável",evid:"🔴"},
    ],
    monit:[
      {nome:"Se utilizado (apenas em contexto de pesquisa supervisionada)",quando:"Monitoração intensiva — ver alertas",prior:"obrig",priorLabel:"⛔ Essencial"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Combinação CONTRAINDICADA em contexto clínico padrão · Sem dados de segurança · Risco de GI grave, pancreatite, hipoglicemia"},
      {tipo:"crit",icon:"⚠️",label:"Risco Combinado",val:"↑ FR cardíaca aditiva (GCG) · Náusea/vômito refratários · Atraso gástrico severo · ↓ absorção medicamentos críticos · Hipoglicemia severa com insulina/sulfonilureias"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"TODOS: contraindicado fora de ensaio clínico · DM tipo 1: absolutamente contraindicado · Pediátrico: absolutamente contraindicado"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Perfil desconhecido · Extrapolação: GI grave aditivo · Pancreatite potencial · ↑ FC · Colelitíase · Sarcopenia acelerada sem monitoração"},
    ],
  },

  {
    id:"stack-cjc-ipa",name:"Stack CJC-1295 + Ipamorelin",cas:"—",
    alt:"GHRH + GHRP Stack",classe:"Stack secretagogo GH sinérgico",
    sub:"Combinação clássica GHRH + GHRP · Pulso fisiológico máximo de GH",
    categoria:"Stack / Combinação",
    evidencia:"🟡",seguranca:"🟡",regulatorio:"🔴",
    evidLabel:"SINERGIA DOCUMENTADA",segLabel:"MODERADO",regLabel:"OFF-LABEL",
    visao:[
      {icon:"🔬",label:"Sinergia",desc:"CJC-1295 (GHRH): Amplifica resposta da hipófise ao GH · Ipamorelin (GHRP): Induz liberação GH via GHS-R1a sem ↑ prolactina/cortisol · Juntos: pulso GH superior a cada um isolado"},
      {icon:"💉",label:"Indicações",desc:"Anti-envelhecimento · Recuperação muscular e tecidual · Melhora do sono · Composição corporal · Lipólise · Densidade óssea"},
      {icon:"📊",label:"Eficácia",desc:"Estudos combinados: Sinergia GHRH+GHRP amplifica pulsos GH com menor risco colateral · Sem DAC + Ipamorelin = stack mais fisiológico e seguro · Melhora composição corporal e energia (off-label)"},
      {icon:"⚡",label:"Diferencial",desc:"Variante com DAC: conveniente 1×/sem mas maior dessensibilização · Variante sem DAC: mais fisiológica 1–3×/dia · Ipamorelin = GHRP mais seguro da classe"},
    ],
    topico:null,
    fases:[
      {tag:"SEM DAC + IPAM",cor:C.steel,dose:"100–200 mcg CJC + 200–300 mcg Ipam/inj.",freq:"1–2×/dia SC",dur:"8–12 semanas",obs:"5 dias on / 2 off · Em jejum · Noturno preferencial · Sinergia máxima"},
      {tag:"COM DAC + IPAM",cor:C.teal,dose:"1 mg CJC/sem + 200–300 mcg Ipam/dia",freq:"CJC 1×/sem · Ipam 1–2×/dia",dur:"8–12 semanas",obs:"CJC com DAC semanal + Ipamorelin diário · Mais conveniente"},
      {tag:"PAUSA",cor:C.washout,dose:"—",freq:"Suspensão",dur:"2–4 semanas",obs:"Entre ciclos para resetar sensibilidade hipofisária"},
    ],
    indicacoes:[
      {nome:"Estimulação GH sinérgica / anti-envelhecimento",dose:"100–200 mcg CJC + 200–300 mcg Ipam",freq:"1–2×/dia SC",dur:"8–12 semanas",evid:"🟡"},
      {nome:"Recuperação muscular / composição corporal",dose:"Stack padrão",freq:"1–2×/dia SC",dur:"8–12 semanas",evid:"🔴"},
      {nome:"Melhora do sono / recuperação noturna",dose:"200 mcg CJC + 300 mcg Ipam (noturno)",freq:"1×/dia SC",dur:"4–12 semanas",evid:"🔴"},
    ],
    monit:[
      {nome:"IGF-1",quando:"Baseline · 4 semanas · cada 8 semanas",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Glicemia em jejum",quando:"Baseline · mensal",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"Prolactina",quando:"Baseline · 4 semanas (confirmar seletividade Ipam)",prior:"obrig",priorLabel:"⛔ Obrigatório"},
      {nome:"TSH / T4 livre",quando:"Baseline · semestral",prior:"recom",priorLabel:"⚠️ Recomendado"},
    ],
    alertas:[
      {tipo:"contrai",icon:"⛔",label:"Contraindicação",val:"Neoplasia ativa · Gestação · Lactação"},
      {tipo:"crit",icon:"⚠️",label:"Inter. Crítica",val:"Corticosteroides: antagonismo GH · Insulina: monitorar glicemia rigorosamente"},
      {tipo:"pop",icon:"🚫",label:"Populações",val:"DM: monitoramento rigoroso de glicemia · Idosos: iniciar com metade da dose · Pediátrico: contraindicado"},
      {tipo:"ea",icon:"💊",label:"Efeito Adverso",val:"Retenção hídrica · Flushing · Dor no local · Fome moderada (Ipam < GHRP-6) · Dessensibilização hipofisária com uso prolongado sem pausa"},
    ],
  },

];

// ── CATEGORIAS ─────────────────────────────────────────
const CATS = ["Todos", ...Array.from(new Set(PEPTIDES.map(p=>p.categoria)))];
const CAT_ICONS = {
  "GLP-1 / Metabólico":"🧬","Secretagogo GH":"📈","HGH / Análogos":"💪",
  "Regeneração / Reparo":"🔧","Mitocondrial / Metabólico":"⚡",
  "Imunomodulador":"🛡️","Neurológico / Cognitivo":"🧠","Hormonal":"⚗️",
  "Vasoativo / Sexual":"❤️","Anti-inflamatório / Cicatrização":"🩹",
  "Antioxidante / Celular":"✨","Pequenas Moléculas":"💊",
  "Stack / Combinação":"🔗","Todos":"💊",
};

const s = {
  app:{fontFamily:"'Segoe UI',system-ui,sans-serif",background:"#ECEFF4",height:"100%",maxWidth:480,margin:"0 auto",display:"flex",flexDirection:"column",overflow:"hidden"},
  hdr:{background:C.navy,padding:"14px 16px 0",flexShrink:0},
  hdrTop:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap"},
  pname:{fontFamily:"monospace",fontWeight:700,fontSize:22,color:"#fff",letterSpacing:"-0.5px"},
  palt:{fontSize:10,color:"#AACCDD"},
  psub:{fontSize:10.5,color:"#CCDDE8",fontStyle:"italic",margin:"3px 0 8px"},
  sem:{background:C.teal,display:"flex",justifyContent:"space-around",padding:"6px 8px",margin:"0 -16px",flexWrap:"wrap",gap:3},
  semS:{fontSize:9.5,fontWeight:600,color:"#fff",whiteSpace:"nowrap"},
  tabs:{display:"flex",background:C.navy,overflowX:"auto",borderBottom:`3px solid ${C.teal}`,flexShrink:0,scrollbarWidth:"none"},
  tab:(a)=>({flex:"0 0 auto",padding:"8px 11px",fontSize:10,fontWeight:600,color:a?"#fff":"#AACCDD",cursor:"pointer",borderBottom:a?`3px solid #5DADE2`:"3px solid transparent",marginBottom:-3,whiteSpace:"nowrap",textTransform:"uppercase",background:"transparent",border:"none",fontFamily:"inherit"}),
  cnt:{flex:1,overflowY:"auto",WebkitOverflowScrolling:"touch"},
  sec:{padding:"10px 10px 20px"},
  sbar:(bg)=>({display:"flex",alignItems:"center",gap:6,padding:"7px 11px",borderRadius:6,fontSize:10.5,fontWeight:700,letterSpacing:"0.5px",textTransform:"uppercase",marginBottom:8,color:"#fff",background:bg}),
  card:{background:"#fff",borderRadius:6,boxShadow:"0 1px 4px rgba(0,0,0,.08)",overflow:"hidden",marginBottom:9,border:`1px solid ${C.border}`},
  vgR:(e)=>({display:"flex",alignItems:"flex-start",gap:9,padding:"8px 11px",borderBottom:`1px solid ${C.border}`,background:e?C.tealBg:"#fff"}),
  vgIc:{fontSize:16,flex:"0 0 20px",textAlign:"center"},
  vgLb:{fontWeight:700,fontSize:10.5,color:C.navy,minWidth:78,flex:"0 0 78px"},
  vgTx:{fontSize:11.5,color:C.dark,flex:1},
  topico:{background:C.tealBg,border:`1px solid ${C.teal}`,borderRadius:6,padding:"8px 11px",display:"flex",alignItems:"flex-start",gap:9,marginBottom:9},
  topLb:{background:C.teal,color:"#fff",fontSize:9,fontWeight:700,padding:"3px 7px",borderRadius:4,flex:"0 0 auto",whiteSpace:"nowrap"},
  topTx:{fontSize:11.5,color:C.dark},
  pc:(c)=>({background:"#fff",borderRadius:6,border:`1px solid ${C.border}`,borderLeft:`4px solid ${c}`,padding:"9px 11px",marginBottom:7,boxShadow:"0 1px 3px rgba(0,0,0,.07)"}),
  pcH:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7},
  ftag:(c)=>({display:"inline-block",padding:"2px 7px",borderRadius:4,fontSize:9.5,fontWeight:700,color:"#fff",letterSpacing:"0.4px",background:c}),
  dose:{color:C.navy,fontWeight:700,fontFamily:"monospace",fontSize:13},
  pg:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5},
  pfLb:{display:"block",fontSize:8.5,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.4px",color:C.light,marginBottom:1},
  pfSp:{fontSize:11.5,fontWeight:600,color:C.dark,fontFamily:"monospace"},
  pobs:{marginTop:6,paddingTop:6,borderTop:`1px dashed ${C.border}`,fontSize:10.5,color:C.mid,fontStyle:"italic"},
  ic:{background:"#fff",borderRadius:6,border:`1px solid ${C.border}`,padding:"9px 11px",marginBottom:7,boxShadow:"0 1px 3px rgba(0,0,0,.07)"},
  icH:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7},
  icN:{fontSize:12,fontWeight:700,color:C.navy,flex:1,paddingRight:8},
  ig:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:4},
  igLb:{display:"block",fontSize:8.5,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.4px",color:C.light,marginBottom:1},
  igSp:{fontSize:11,fontWeight:600,color:C.steel,fontFamily:"monospace"},
  mr:(e)=>({padding:"8px 11px",borderBottom:`1px solid ${C.border}`,background:e?C.tealBg:"#fff"}),
  mrT:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3},
  mrN:{fontWeight:700,fontSize:11.5,color:C.navy},
  mrW:{fontSize:10.5,color:C.mid},
  bOb:{display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:9,fontWeight:600,background:"#FDEDEC",color:C.red},
  bRe:{display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:9,fontWeight:600,background:"#FDF2E9",color:C.orange},
  ar:(t)=>({display:"flex",alignItems:"flex-start",gap:8,padding:"8px 11px",borderBottom:`1px solid rgba(0,0,0,.05)`,background:t==="contrai"||t==="pop"?C.redBg:t==="ea"?C.grayBg:C.warnBg}),
  arLb:(t)=>({fontSize:9,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.3px",minWidth:68,flex:"0 0 68px",paddingTop:1,color:t==="contrai"||t==="pop"?C.red:t==="ea"?C.mid:C.orange}),
  arTx:{fontSize:11.5,flex:1,color:C.dark},
  back:{background:"transparent",border:"none",color:"#AACCDD",fontSize:12,fontWeight:600,padding:"4px 0 4px",cursor:"pointer",display:"flex",alignItems:"center",gap:3,fontFamily:"inherit"},
  empty:{background:"#fff",borderRadius:8,border:`1px solid ${C.border}`,padding:"28px 16px",textAlign:"center",color:C.mid,fontSize:13,marginTop:8},
  lw:{padding:"10px 10px 20px"},
  sW:{position:"relative",marginBottom:9},
  sIc:{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",fontSize:14,color:C.light},
  sIn:{width:"100%",padding:"9px 10px 9px 32px",borderRadius:8,border:`1px solid ${C.border}`,fontSize:13,background:"#fff",outline:"none",fontFamily:"inherit"},
  csW:{display:"flex",gap:5,overflowX:"auto",marginBottom:9,paddingBottom:3,scrollbarWidth:"none"},
  cBtn:(a)=>({flex:"0 0 auto",padding:"5px 10px",borderRadius:20,fontSize:10.5,fontWeight:600,background:a?C.navy:"#fff",color:a?"#fff":C.mid,border:`1px solid ${a?C.navy:C.border}`,cursor:"pointer",whiteSpace:"nowrap",fontFamily:"inherit"}),
  pC:{background:"#fff",borderRadius:8,border:`1px solid ${C.border}`,padding:"11px 13px",marginBottom:7,boxShadow:"0 1px 3px rgba(0,0,0,.06)",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between"},
  pCL:{flex:1,minWidth:0},
  pCN:{fontSize:14,fontWeight:700,color:C.navy,marginBottom:1},
  pCA:{fontSize:10.5,color:C.light,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},
  pCCat:{fontSize:10.5,color:C.teal,fontWeight:600,marginTop:2},
  pCR:{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:2,marginLeft:10},
  foot:{textAlign:"center",fontSize:10,color:C.light,padding:"10px 10px 0",borderTop:`1px solid ${C.border}`,margin:"0 10px",lineHeight:1.6},
};

function PeptideList({onSelect}){
  const [q,setQ]=useState("");
  const [cat,setCat]=useState("Todos");
  const filtered=useMemo(()=>PEPTIDES.filter(p=>{
    const mQ=!q||p.name.toLowerCase().includes(q.toLowerCase())||p.alt.toLowerCase().includes(q.toLowerCase())||p.classe.toLowerCase().includes(q.toLowerCase())||p.categoria.toLowerCase().includes(q.toLowerCase());
    const mC=cat==="Todos"||p.categoria===cat;
    return mQ&&mC;
  }),[q,cat]);
  return(
    <div style={s.lw}>
      <div style={s.sW}><span style={s.sIc}>🔍</span><input style={s.sIn} placeholder="Buscar peptídeo, classe, categoria..." value={q} onChange={e=>setQ(e.target.value)}/></div>
      <div style={s.csW}>{CATS.map(c=><button key={c} style={s.cBtn(c===cat)} onClick={()=>setCat(c)}>{CAT_ICONS[c]||"•"} {c}</button>)}</div>
      <div style={{fontSize:10.5,color:C.light,marginBottom:7}}>{filtered.length} peptídeo{filtered.length!==1?"s":""} · {PEPTIDES.filter(p=>!p._empty).length} fichas completas / {PEPTIDES.length} total</div>
      {filtered.map(p=>(
        <div key={p.id} style={s.pC} onClick={()=>onSelect(p)}>
          <div style={s.pCL}>
            <div style={s.pCN}>{p.name}</div>
            <div style={s.pCA}>{p.alt} · CAS {p.cas}</div>
            <div style={s.pCCat}>{CAT_ICONS[p.categoria]||"•"} {p.categoria}</div>
          </div>
          <div style={s.pCR}>
            <span style={{fontSize:15}}>{p.evidencia}</span>
            {!p._empty&&<span style={{fontSize:9,background:C.teal,color:"#fff",padding:"1px 5px",borderRadius:10,fontWeight:700}}>COMPLETA</span>}
            <span style={{fontSize:15,color:C.light}}>›</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function PeptideCard({p,onBack}){
  const [tab,setTab]=useState("visao");
  const tabs=[{id:"visao",label:"Visão"},{id:"proto",label:"Protocolo"},{id:"indic",label:"Indicações"},{id:"monit",label:"Monitoriz."},{id:"atenc",label:"Atenção"}];
  return(
    <>
      <div style={s.hdr}>
        <button style={s.back} onClick={onBack}>‹ Lista</button>
        <div style={s.hdrTop}><span style={s.pname}>{p.name}</span><span style={s.palt}>{p.alt} · CAS {p.cas}</span></div>
        <div style={s.psub}>{p.sub}</div>
        <div style={s.sem}>
          <span style={s.semS}>{p.evidencia} Evidência: {p.evidLabel}</span>
          <span style={s.semS}>{p.seguranca} Segurança: {p.segLabel}</span>
          <span style={s.semS}>{p.regulatorio} {p.regLabel}</span>
        </div>
      </div>
      <div style={s.tabs}>{tabs.map(t=><button key={t.id} style={{...s.tab(tab===t.id),borderBottom:tab===t.id?`3px solid #5DADE2`:"3px solid transparent"}} onClick={()=>setTab(t.id)}>{t.label}</button>)}</div>
      <div style={s.cnt}>
        {p._empty?(
          <div style={s.sec}>
            <div style={s.empty}>
              <div style={{fontSize:32,marginBottom:12}}>🔬</div>
              <div style={{fontWeight:700,color:C.navy,fontSize:15,marginBottom:6}}>{p.name}</div>
              <div style={{fontSize:12,marginBottom:8}}>Ficha em elaboração</div>
              <div style={{fontSize:11,color:C.light,lineHeight:1.6}}>Classe: {p.classe}<br/>Categoria: {p.categoria}<br/>CAS: {p.cas}</div>
            </div>
          </div>
        ):(
          <div style={s.sec}>
            {tab==="visao"&&<TabVisao p={p}/>}
            {tab==="proto"&&<TabProto p={p}/>}
            {tab==="indic"&&<TabIndic p={p}/>}
            {tab==="monit"&&<TabMonit p={p}/>}
            {tab==="atenc"&&<TabAtenc p={p}/>}
          </div>
        )}
        <div style={s.foot}>Dicionário Clínico de Peptídeos · {p.name} · v2.0 — 2026<br/>Uso exclusivo para profissionais habilitados</div>
      </div>
    </>
  );
}

function TabVisao({p}){return<>
  <div style={s.sbar(C.teal)}>▸ Benefícios e Indicações</div>
  <div style={s.card}>{p.visao.map((v,i)=><div key={i} style={{...s.vgR(i%2!==0),borderBottom:i<p.visao.length-1?`1px solid ${C.border}`:"none"}}><div style={s.vgIc}>{v.icon}</div><div style={s.vgLb}>{v.label}</div><div style={s.vgTx}>{v.desc}</div></div>)}</div>
  {p.topico&&<div style={s.topico}><span style={s.topLb}>TÓPICO</span><span style={s.topTx}>{p.topico}</span></div>}
</>;}

function TabProto({p}){return<>
  <div style={s.sbar(C.navy)}>▸ Fases de Tratamento</div>
  {p.fases.map((f,i)=><div key={i} style={s.pc(f.cor)}>
    <div style={s.pcH}><span style={s.ftag(f.cor)}>{f.tag}</span><span style={s.dose}>{f.dose}</span></div>
    <div style={s.pg}><div><span style={s.pfLb}>Frequência</span><span style={s.pfSp}>{f.freq}</span></div><div><span style={s.pfLb}>Duração</span><span style={s.pfSp}>{f.dur}</span></div></div>
    <div style={s.pobs}>{f.obs}</div>
  </div>)}
</>;}

function TabIndic({p}){return<>
  <div style={s.sbar(C.steel)}>▸ Doses por Objetivo</div>
  {p.indicacoes.map((ic,i)=><div key={i} style={s.ic}>
    <div style={s.icH}><div style={s.icN}>{ic.nome}</div><span style={{fontSize:15}}>{ic.evid}</span></div>
    <div style={s.ig}><div><span style={s.igLb}>Dose</span><span style={s.igSp}>{ic.dose}</span></div><div><span style={s.igLb}>Frequência</span><span style={s.igSp}>{ic.freq}</span></div><div><span style={s.igLb}>Duração</span><span style={s.igSp}>{ic.dur}</span></div></div>
  </div>)}
</>;}

function TabMonit({p}){return<>
  <div style={s.sbar(C.teal)}>▸ Monitorização</div>
  <div style={s.card}>{p.monit.map((m,i)=><div key={i} style={{...s.mr(i%2!==0),borderBottom:i<p.monit.length-1?`1px solid ${C.border}`:"none"}}>
    <div style={s.mrT}><span style={s.mrN}>{m.nome}</span><span style={m.prior==="obrig"?s.bOb:s.bRe}>{m.priorLabel}</span></div>
    <div style={s.mrW}>{m.quando}</div>
  </div>)}</div>
</>;}

function TabAtenc({p}){return<>
  <div style={s.sbar(C.red)}>▸ Segurança e Alertas</div>
  <div style={s.card}>{p.alertas.map((a,i)=><div key={i} style={{...s.ar(a.tipo),borderBottom:i<p.alertas.length-1?`1px solid rgba(0,0,0,.05)`:"none"}}>
    <div style={s.arLb(a.tipo)}>{a.icon} {a.label}</div>
    <div style={s.arTx}>{a.val}</div>
  </div>)}</div>
</>;}

function ListHeader(){
  const completas=PEPTIDES.filter(p=>!p._empty).length;
  return(
    <div style={{...s.hdr,padding:"14px 16px 12px"}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
        <span style={{fontSize:24}}>💊</span>
        <div>
          <div style={{fontWeight:700,fontSize:17,color:"#fff",fontFamily:"monospace",letterSpacing:"-0.3px"}}>Peptídeos Clínicos</div>
          <div style={{fontSize:10,color:"#AACCDD"}}>Dicionário de Bolso · v2.0 — 2026</div>
        </div>
      </div>
      <div style={{...s.sem,margin:"8px -16px 0"}}>
        <span style={s.semS}>🔬 {PEPTIDES.length} compostos</span>
        <span style={s.semS}>✅ {completas} fichas completas</span>
        <span style={s.semS}>⚕️ Uso profissional</span>
      </div>
    </div>
  );
}

export default function App(){
  const [sel,setSel]=useState(null);
  return(
    <div style={s.app}>
      {sel?<PeptideCard p={sel} onBack={()=>setSel(null)}/>:<><ListHeader/><div style={s.cnt}><PeptideList onSelect={setSel}/></div></>}
    </div>
  );
}
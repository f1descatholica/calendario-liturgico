
"use strict";
// =========================================================
// O CÉREBRO - MOTOR LITÚRGICO GLOBAL github
// =========================================================

const anoState = { ano: new Date().getFullYear() };
function calcularPascoa(ano) {
    const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
    const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
    return { mes, dia };
}
function dP(n) { const d = new Date(anoState.pascoaObj); d.setDate(d.getDate() + n); return d; }

function inicializarEpocas() {
    const dataPascoa = calcularPascoa(anoState.ano);
    anoState.pascoaMes = dataPascoa.mes; anoState.pascoaDia = dataPascoa.dia;
    anoState.pascoaObj = new Date(anoState.ano, dataPascoa.mes - 1, dataPascoa.dia);
    anoState.epochSeptuagesima = dP(-63).getTime(); anoState.epochCinzas = dP(-46).getTime();
    anoState.epochLaetare = dP(-21).getTime(); anoState.epochRamosEntrada = dP(-7).getTime();
    anoState.epochSegSanta = dP(-6).getTime(); anoState.epochTerSanta = dP(-5).getTime();
    anoState.epochQuaSanta = dP(-4).getTime(); anoState.epochQuintaSanta = dP(-3).getTime();
    anoState.epochSextaSanta = dP(-2).getTime(); anoState.epochSabadoSanto = dP(-1).getTime();
    anoState.epochPascoa = dP(0).getTime(); anoState.epochAscensao = dP(39).getTime();
    anoState.epochFimAscensao = dP(46).getTime(); anoState.epochPentecostes = dP(49).getTime();
    anoState.epochFimOitPent = dP(56).getTime(); anoState.epochCorpus = dP(60).getTime();
    anoState.epochFimCorpus = dP(67).getTime(); anoState.epochCoracao = dP(68).getTime();
    anoState.epochFimCoracao = dP(75).getTime(); anoState.epochNatal = new Date(anoState.ano, 11, 25).getTime();

    anoState.ivAdv = new Date(anoState.ano, 11, 24);
    while (anoState.ivAdv.getDay() !== 0) anoState.ivAdv.setDate(anoState.ivAdv.getDate() - 1);
    anoState.iiiAdv = new Date(anoState.ivAdv); anoState.iiiAdv.setDate(anoState.ivAdv.getDate() - 7);
    anoState.iiAdv = new Date(anoState.ivAdv); anoState.iiAdv.setDate(anoState.ivAdv.getDate() - 14);
    anoState.iAdv = new Date(anoState.ivAdv); anoState.iAdv.setDate(anoState.ivAdv.getDate() - 21);
    anoState.ultimDom = new Date(anoState.iAdv); anoState.ultimDom.setDate(anoState.iAdv.getDate() - 7);
    anoState.cristoRei = new Date(anoState.ano, 9, 31);
    while (anoState.cristoRei.getDay() !== 0) anoState.cristoRei.setDate(anoState.cristoRei.getDate() - 1);
    anoState.epochQuaAdv = new Date(anoState.iiiAdv.getFullYear(), anoState.iiiAdv.getMonth(), anoState.iiiAdv.getDate() + 3).getTime();
    anoState.epochSexAdv = new Date(anoState.iiiAdv.getFullYear(), anoState.iiiAdv.getMonth(), anoState.iiiAdv.getDate() + 5).getTime();
    anoState.epochSabAdv = new Date(anoState.iiiAdv.getFullYear(), anoState.iiiAdv.getMonth(), anoState.iiiAdv.getDate() + 6).getTime();

    let quaSet = new Date(anoState.ano, 8, 15);
    while (quaSet.getDay() !== 3) quaSet.setDate(quaSet.getDate() + 1);
    anoState.epochQuaSet = quaSet.getTime();
    anoState.epochSexSet = new Date(quaSet.getFullYear(), quaSet.getMonth(), quaSet.getDate() + 2).getTime();
    anoState.epochSabSet = new Date(quaSet.getFullYear(), quaSet.getMonth(), quaSet.getDate() + 3).getTime();
}

const RITO = { DUPLEX_I: { abrev: "D.I.cl." }, DUPLEX_II: { abrev: "D.II.cl." }, DUPLEX_MAJ: { abrev: "D.maj." }, DUPLEX: { abrev: "D." }, SEMIDUPLEX: { abrev: "Sd." }, SIMPLEX: { abrev: "Simp." }, LOCAL: { abrev: "Local" } };
const TIPO = Object.freeze({ DOMINGO: "domingo", FESTA: "festa", FERIA: "feria", VIGILIA: "vigilia", OITAVA: "oitava", SABADO_BVM: "sabado_bvm", COMEMORACAO: "comemoracao", LOCAL: "local" });
const DIGNITAS = Object.freeze({ DOMINI: 60, BVM: 50, ANGELORUM: 40, BAPTISTAE: 30, JOSEPH: 20, APOSTOLORUM: 10 });
const PREC = Object.freeze({ DOMINGO_I_CLASSE: 100, FERIA_PRIVILEGIADA: 95, FESTA_I_CLASSE: 90, INFRA_OCTAVAM_PRIV_1_ORDEM: 89, DOMINGO_II_CLASSE: 85, FESTA_II_CLASSE: 80, VIGILIA_MAIOR: 78, FESTA_SENHOR_DUPLEX_MAJ: 65, DOMINGO_COMUM: 60, INFRA_OCTAVAM_PRIV_2_ORDEM: 55, FESTA_DUPLEX_MAJ: 50, DIA_OITAVA_COMUM: 50, FESTA_DUPLEX: 40, FESTA_SEMIDUPLEX: 35, INFRA_OCTAVAM_PRIV_3_ORDEM: 30, INFRA_OCTAVAM: 27, FERIA_MAIOR: 25, VIGILIA_COMUM: 22, SABADO_BVM: 12, FESTA_SIMPLEX: 10, FERIA_COMUM: 5, COMEMORACAO_FIXA: 3, PRO_ALIQUIBUS_LOCIS: 2 });
const COR = { BRANCA: "br", VERMELHA: "vm", VERDE: "vd", ROXA: "rx", PRETA: "pt", ROSA: "rs" };
const COR_TEXTO = { br: "c-br", vm: "c-vm", vd: "c-vd", rx: "c-rx", pt: "c-pt", rs: "c-rs" };
const ABREV_MESES = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const PREF = { COMUM: "comum", QUARESMA: "quaresma", PASCAL: "pascal", NATAL: "natal", EPIFANIA: "epifania", APOSTOLOS: "apostolos", BVM: "bvm", CRUZ: "cruz", TRINDADE: "trindade", ASCENSAO: "ascensao", PENTECOSTES: "pentecostes", DEFUNTOS: "defuntos", DEDICACAO: "dedicacao", CORACAO: "coracao", SAO_JOSE: "sao_jose", CRISTO_REI: "cristo_rei" };
const SEQ = { VICTIMAE: "victimae", VENI: "veni", LAUDA: "lauda", DIES_IRAE: "dies_irae", STABAT: "stabat" };
const COMUM = { PROPRIA: "Própria", BVM: "Communi B.M.V.", SUM_PONT: "Communi Summorum Pontificum", DOCT: "Communi Doctorum", ABBATIS: "Communi Abbatis", CONF_PONT: "Communi Conf. Pont.", CONF_PONT_1: "Communi Conf. Pont., 1º loco", CONF_PONT_2: "Communi Conf. Pont., 2º loco", CONF_NPON: "Communi Conf. non Pont.", CONF_NPON_1: "Communi Conf. non Pont., 1º loco", CONF_NPON_2: "Communi Conf. non Pont., 2º loco", MART_1: "Communi unius Martyris", MART_1_2: "Communi unius Martyris, 2º loco", MART_1_TP: "Communi unius Martyris, 1º loco (T.P.)", MART_1_PONT: "Communi unius Martyris Pont.", MART_1_PONT_1: "Communi unius Martyris Pont., 1º loco", MART_1_PONT_2: "Communi unius Martyris Pont., 2º loco", MART_N: "Communi plur. Martyrum", MART_N_1: "Communi plur. Martyrum, 1º loco", MART_N_2: "Communi plur. Martyrum, 2º loco", MART_N_3: "Communi plur. Martyrum, 3º loco", MART_N_TP: "Communi plur. Martyrum (T.P.)", MART_N_PONT: "Communi plur. Martyrum Pont.", VIRG_1: "Communi Virginum", VIRG_1_1: "Communi Virginum, 1º loco", VIRG_1_2: "Communi Virginum, 2º loco", VIRG_1_3: "Communi Virginum, 3º loco", VIRG_MART: "Communi Virg. et Mart.", VIRG_MART_1: "Communi Virg. et Mart., 1º loco", VIRG_MART_2: "Communi Virg. et Mart., 2º loco", NON_VIRG: "Communi nec Virg. nec Mart.", APOSTOL: "Communi Apostolorum", EVANG_TP: "Communi Evangelistarum (T.P.)", DEDIC: "Dedicationis Ecclesiæ" };
const PREF_LABEL = { comum: "Comum", quaresma: "Quaresma", pascal: "Páscoa", natal: "Natal", epifania: "Epifania", apostolos: "Apóst.", bvm: "BVM", cruz: "Cruz", trindade: "Trind.", ascensao: "Ascensão", pentecostes: "Pentecostes", defuntos: "Defunt.", dedicacao: "Dedicação", coracao: "S. Coração", sao_jose: "São José", cristo_rei: "Cristo Rei" };
const SEQ_LABEL = { victimae: "Victimæ paschali", veni: "Veni Sancte Spiritus", lauda: "Lauda Sion", dies_irae: "Dies Iræ", stabat: "Stabat Mater" };
const COMM_LABEL = { natal: "do Natal", epifania: "da Epifania", quintafeira: "da Quinta-feira Santa", pascal: "pascal", ascensao: "da Ascensão", pentecostes: "de Pentecostes" };
const PREFACIOS_PROPRIOS = new Set([PREF.APOSTOLOS, PREF.BVM, PREF.CRUZ, PREF.TRINDADE, PREF.ASCENSAO, PREF.PENTECOSTES, PREF.DEFUNTOS, PREF.DEDICACAO, PREF.CORACAO, PREF.NATAL, PREF.EPIFANIA, PREF.PASCAL, PREF.SAO_JOSE, PREF.CRISTO_REI]);
const introitosPentecostesMap = { "I": "Tb 12. Benedicta sit sancta Trinitas", "II": "Sl 17. Factus est Dóminus protéctor meus", "III": "Sl 24. Réspice in me et miserére mei", "IV": "Sl 26. Dóminus illuminátio mea et salus mea", "V": "Sl 26. Exáudi Dómine vocem meam", "VI": "Sl 27. Dóminus fortitúdo plebis suæ", "VII": "Sl 46. Omnes gentes pláudite mánibus", "VIII": "Sl 47. Suscépimus Deus misericórdiam tuam", "IX": "Sl 53. Ecce Deus ádjuvat me", "X": "Sl 54. Dum clamárem ad Dóminum", "XI": "Sl 67. Deus in loco sancto suo", "XII": "Sl 69. Deus in adjutórium meum inténde", "XIII": "Sl 73. Réspice Dómine in testaméntum tuum", "XIV": "Sl 83. Protéctor noster áspice Deus", "XV": "Sl 85. Inclína Dómine aurem tuam", "XVI": "Sl 85. Miserére mihi Dómine quóniam ad te clamávi", "XVII": "Sl 118. Justus es Dómine", "XVIII": "Eclo 36. Da pacem Dómine sustinéntibus te", "XIX": "Est 13. Salus pópuli ego sum", "XX": "Dn 3. Omnia quæ fecísti nobis Dómine", "XXI": "Est 13. In voluntáte tua Dómine", "XXII": "Sl 129. Si iniquitátes observáveris Dómine", "XXIII": "Est 13. Salus pópuli ego sum", "XXIV": "Jr 29. Dicit Dóminus: Ego cógito cogitatiónes pacis", "XXV": "Jr 29. Dicit Dóminus: Ego cógito cogitatiónes pacis", "XXVI": "Jr 29. Dicit Dóminus: Ego cógito cogitatiónes pacis", "XXVII": "Jr 29. Dicit Dóminus: Ego cógito cogitatiónes pacis", "XXVIII": "Jr 29. Dicit Dóminus: Ego cógito cogitatiónes pacis" };



const SANTOS_FIXOS = {

  // [REGRA] Toda entrada aqui deve constar no Missal Romano universal pré-1954.
  // =========================================================
  // MÊS DE JANEIRO
  // =========================================================
  "1-1": [{
      id:"circuncisao-do-senhor",
      t:"Circuncisão de Nosso Senhor e Oitava do Natal",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Is 9. Puer natus est nobis... Tt 2,11-15 • Lc 2,21",
      l:"/2025/01/liturgia-diaria-01-jan-circuncisao-do.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal", comum: COMUM.PROPRIA }
  }],
  "1-2": [{
      id:"oitava-santo-estevao",
      t:"Oitava de S. Estêvão, protomártir",
      rito:RITO.SIMPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Sl 118. Sedérunt príncipes... At 6,8-10; 7,54-59 • Mt 23,34-39",
      l:"/2025/01/liturgia-diaria-02-jan-oitava-de-santo.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.NATAL, communicantes: "natal", comum: COMUM.PROPRIA }
  }],
  "1-3": [{
      id:"oitava-sao-joao-evangelista",
      t:"Oitava de S. João, apóstolo e evang.",
      rito:RITO.SIMPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... Eclo 15,1-6 • Jo 21,19-24",
      l:"/2025/01/liturgia-diaria-03-jan-oitava-de-sao.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.NATAL, communicantes: "natal", comum: COMUM.PROPRIA }
  }],
  "1-4": [{
      id:"oitava-santos-inocentes",
      t:"Oitava dos Santos Inocentes, mártires",
      rito:RITO.SIMPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Sl 8. Ex ore infantium Deus... Ap 14,1-5 • Mt 2,13-18",
      l:"/2024/12/liturgia-diaria-28-dez-os-S.s",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.NATAL, communicantes: "natal", comum: COMUM.PROPRIA }
  }],
"1-5": [{
      id:"vigilia-epifania",
      t:"Vigília da Epifania",
      rito:RITO.SEMIDUPLEX, prec:PREC.VIGILIA_MAIOR,
      s:"Sb 18. Dum médium siléntium... Gl 4,1-7 • Mt 2,19-23",
      l:"/2026/01/05-jan-vigilia-da-epifania.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.NATAL, communicantes: "natal", comum: COMUM.PROPRIA }
  }, {
      id:"s-telesforo",
      t:"S. Telésforo, papa e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.NATAL, comum: COMUM.SUM_PONT }
  }],
  "1-6": [{
      id:"epifania-do-senhor",
      t: "Epifania do Senhor (com Oitava)",
      rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE,
      s:"Ml 3. Ecce advénit dominátor Dóminus... Is 60,1-6 • Mt 2,1-12",
      l:"/2025/01/liturgia-diaria-06-jan-epifania-do.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.EPIFANIA, communicantes: "epifania", comum: COMUM.PROPRIA }
  }],
  "1-7": [{
      id:"epifania-do-senhor",
      t:"Na Oitava da Epifania",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_2_ORDEM,
      s:"Ml 3. Ecce advénit dominátor Dóminus... Is 60,1-6 • Mt 2,1-12",
      l:"/2025/01/liturgia-diaria-06-jan-epifania-do.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.EPIFANIA, communicantes: "epifania", comum: "da Epifania" }
  }],
  "1-8": [{
      id:"epifania-do-senhor",
      t:"Na Oitava da Epifania",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_2_ORDEM,
      s:"Ml 3. Ecce advénit dominátor Dóminus... Is 60,1-6 • Mt 2,1-12",
      l:"/2025/01/liturgia-diaria-06-jan-epifania-do.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.EPIFANIA, communicantes: "epifania", comum: "da Epifania" }
  }],
  "1-9": [{
      id:"epifania-do-senhor",
      t:"Na Oitava da Epifania",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_2_ORDEM,
      s:"Ml 3. Ecce advénit dominátor Dóminus... Is 60,1-6 • Mt 2,1-12",
      l:"/2025/01/liturgia-diaria-06-jan-epifania-do.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.EPIFANIA, communicantes: "epifania", comum: "da Epifania" }
  }],
  "1-10":[{
      id:"epifania-do-senhor",
      t:"Na Oitava da Epifania",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_2_ORDEM,
      s:"Ml 3. Ecce advénit dominátor Dóminus... Is 60,1-6 • Mt 2,1-12",
      l:"/2025/01/liturgia-diaria-06-jan-epifania-do.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.EPIFANIA, communicantes: "epifania", comum: "da Epifania" }
  }],
  "1-11":[{
      id:"epifania-do-senhor",
      t:"Na Oitava da Epifania",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_2_ORDEM,
      s:"Ml 3. Ecce advénit dominátor Dóminus... Is 60,1-6 • Mt 2,1-12",
      l:"/2025/01/liturgia-diaria-06-jan-epifania-do",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.EPIFANIA, communicantes: "epifania", comum: "da Epifania" }
  }, {
      id:"s-higino",
      t:"S. Higino, papa e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.EPIFANIA, comum: COMUM.SUM_PONT }
  }],
  "1-12":[{
      id:"epifania-do-senhor",
      t:"Na Oitava da Epifania",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_2_ORDEM,
      s:"Ml 3. Ecce advénit dominátor Dóminus... Is 60,1-6 • Mt 2,1-12",
      l:"/2025/01/liturgia-diaria-06-jan-epifania-do",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.EPIFANIA, communicantes: "epifania", comum: "da Epifania" }
  }],
  "1-13":[{
      id:"batismo-do-senhor",
      t:"Oitava da Epifania",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_SENHOR_DUPLEX_MAJ,
      s:"Ml 3. Ecce advénit dominátor Dóminus... Is 60,1-6 • Jo 1,29-34",
      l:"/2025/01/liturgia-diaria-13-jan-batismo-de-nosso.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.EPIFANIA, communicantes: "epifania", comum: COMUM.PROPRIA }
  }],
  "1-14":[{
      id:"santo-hilario-poitiers",
      t:"S. Hilário de Poitiers, bispo e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2025/01/liturgia-diaria-14-jan-santo-hilario.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT, orProprias: true }
  }, {
      id:"s-felix-presbitero",
      t:"S. Félix, presbítero e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 20. In virtúte tua... 2 Tm 2,8-10; 3,10-12 • Mt 10,26-32",
      l:"",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_2 }
  }],
  "1-15":[{
      id:"sao-paulo-eremita",
      t:"S. Paulo Eremita, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 91. Justus ut palma florébit... Fl 3,7-12 • Mt 11,25-30",
      l:"/2025/01/liturgia-diaria-15-jan-sao-paulo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON_2, orProprias: true }
  }, {
      id:"s-mauro-abade",
      t:"S. Mauro, abade",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditábitur sapiéntiam... Eclo 45,1-6 • Mt 19,27-29",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.ABBATIS }
  }],
  "1-16":[{
      id:"sao-marcelo-i",
      t:"S. Marcelo I, papa e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2025/01/liturgia-diaria-16-jan-sao-marcelo-i.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT, orProprias: true }
  }],
  "1-17":[{
      id:"santo-antao-abade",
      t:"S. Antão, abade",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditábitur sapiéntiam... Eclo 45,1-6 • Lc 12,35-40",
      l:"/2025/01/liturgia-diaria-17-jan-s-antao-abade.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.ABBATIS, orProprias: true }
  }],
"1-18":[{
      id:"catedra-sao-pedro-roma",
      t:"Cátedra de S. Pedro em Roma",
      isPedroPaulo:true,
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Eclo 45. Státuit ei Dóminus... 1 Pd 1,1-7 • Mt 16,13-19",
      l:"/2026/01/18-jan-catedra-de-s-pedro-em-roma.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA, orProprias: true }
  }, {
      t:"S. Paulo Apóstolo",
      isPedroPaulo:true,
      rito:null, prec:PREC.COMEMORACAO_FIXA,
      s:"Comemoração especial",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.APOSTOLOS, comum: "Comemoração especial" }
  }, {
      id:"santa-prisca",
      t:"S. Prisca, virgem e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 118. Me exspectavérunt peccatóres... Eclo 51,1-8; 51,12 • Mt 13,44-52",
      l:"/2025/01/l-iturgia-diaria-18-jan-s-maria-no.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_MART_2 }
  }],
  "1-19":[{
      id:"ss-mario-marta-audifax-abaco",
      t:"Ss. Mário, Marta, Audífax e Abaco, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Salus autem justórum... Hb 11,33-39 • Mt 24,3-13",
      l:"/2026/01/19-jan-ss-mario-marta-audifaz-e-abaco.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_3, orProprias: true }
  }, {
      id:"s-canuto",
      t:"S. Canuto, rei e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 20. In virtúte tua... Sb 10,10-14 • Mt 10,34-39",
      l:"",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_2 }
  }],
  "1-20":[{
      id:"ss-fabiano-sebastiao",
      t:"S. Fabiano, papa, e S. Sebastião, mártires",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 78. Intret in conspéctu tuo... Hb 11,33-39 • Lc 6,17-23",
      l:"/2025/01/liturgia-diaria-20-jan-s-fabiano-e-s.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_1, orProprias: true }
  }],
  "1-21":[{
      id:"santa-ines",
      t:"S. Inês, virgem e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 118. Me exspectavérunt peccatóres... Eclo 51,1-8; 51,12 • Mt 25,1-13",
      l:"/2025/01/liturgia-diaria-21-jan-santa-ines.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA, orProprias: true }
  }],
  "1-22":[{
      id:"ss-vicente-anastacio",
      t:"Ss. Vicente e Anastácio, mártires",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 78. Intret in conspéctu tuo... Sb 3,1-8 • Lc 21,9-19",
      l:"/2025/01/liturgia-diaria-22-jan-ss-vicente-e.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_1, orProprias: true }
  }],
  "1-23":[{
      id:"s-raimundo-penaforte",
      t:"S. Raimundo de Penaforte, confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 36. Os justi meditábitur sapiéntiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2025/01/liturgia-diaria-23-jan-s-raimundo-de.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON_1, orProprias: true }
  }, {
      id:"santa-emerenciana",
      t:"S. Emerenciana, virgem e mártir",
      rito:null, prec:PREC.COMEMORACAO_FIXA,
      s:"Sl 118. Me exspectavérunt peccatóres... Eclo 51,1-8; 51,12 • Mt 13,44-52",
      l:"",
      p: { cor: COR.VERMELHA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_MART }
  }],
  "1-24":[{
      id:"sao-timoteo",
      t:"S. Timóteo, bispo e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 45. Státuit ei Dóminus... 1 Tm 6,11-16 • Lc 14,26-33",
      l:"/2025/01/liturgia-diaria-24-jan-sao-timoteo.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_PONT, orProprias: true }
  }],
  "1-25":[{
      id:"conversao-sao-paulo",
      t:"Conversão de S. Paulo Apóstolo",
      isPedroPaulo:true,
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"2 Tm 1. Scio cui crédidi... At 9,1-22 • Mt 19,27-29",
      l:"/2025/01/liturgia-diaria-25-jan-conversao-de-sao.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA, orProprias: true }
  }, {
      t:"S. Pedro Apóstolo",
      isPedroPaulo:true,
      rito:null, prec:PREC.COMEMORACAO_FIXA,
      s:"Comemoração especial",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.APOSTOLOS, comum: "Comemoração especial" }
  }],
  "1-26":[{
      id:"s-policarpo",
      t:"S. Policarpo, bispo e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Dn 3. Sacerdótes Dei... 1 Jo 3,10-16 • Mt 10,26-32",
      l:"/2026/01/26-jan-s-policarpo-bispo-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_PONT_2, orProprias: true }
  }],
  "1-27":[{
      id:"sao-joao-crisostomo",
      t:"S. João Crisóstomo, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In médio Ecclésiæ apéruit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2025/01/liturgia-diaria-27-jan-sao-joao.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT, orProprias: true }
  }],
  "1-28":[{
      id:"s-pedro-nolasco",
      t:"S. Pedro Nolasco, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 91. Justus ut palma florébit... 1 Co 4,9-14 • Lc 12,32-34",
      l:"/2025/01/liturgia-diaria-28-jan-s-pedro-nolasco.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON_2, orProprias: true }
  }, {
      id:"santa-ines-2",
      t:"S. Inês, virgem e mártir (segunda vez)",
      rito:null, prec:PREC.COMEMORACAO_FIXA,
      s:"Sl 118. Vultum tuum deprecabuntur... 2 Co 10,17-18; 11,1-2 • Mt 25,1-13",
      l:"",
      p: { cor: COR.VERMELHA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "1-29":[{
      id:"sao-francisco-de-sales",
      t:"S. Francisco de Sales, bispo e doutor",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Eclo 15. In médio Ecclésiæ apéruit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2025/01/liturgia-diaria-29-jan-sao-francisco-de.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT, orProprias: true }
  }],
  "1-30":[{
      id:"santa-martinha",
      t:"S. Martinha, virgem e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 118. Loquébar de testimóniis tuis... Eclo 51,1-8; 51,12 • Mt 25,1-13",
      l:"/2025/01/liturgia-diaria-30-jan-santa-martinha.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_MART_1, orProprias: true }
  }],
  "1-31":[{
      id:"s-joao-bosco",
      t:"S. João Bosco, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"3 Rs 4. Dedit illi Deus... Fl 4,4-9 • Mt 18,1-5",
      l:"/2025/01/liturgia-diaria-31-jan-s-joao-bosco.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA, orProprias: true }
  }],

  // =========================================================
  // MÊS DE FEVEREIRO
  // =========================================================
  "2-1": [{
      id:"santo-inacio-antioquia",
      t:"S. Inácio de Antioquia, bispo e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Gl 6. Mihi autem absit gloriari... Rm 8,35-39 • Jo 12,24-26",
      l:"/2025/02/liturgia-diaria-01-fev-santo-inacio.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA, orProprias: true }
  }],
  "2-2": [{
      id:"purificacao-nossa-senhora",
      t:"Purificação da Santíssima Virgem Maria",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 47. Suscépimus, Deus, misericórdiam tuam... Ml 3,1-4 • Lc 2,22-32",
      l:"/2025/02/liturgia-diaria-02-fev-purificacao-de.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA, observacao: "Bênção das Velas (cor roxa) e Procissão" }
  }],
  "2-3": [{
      id:"s-bras-bispo-martir",
      t:"S. Brás, bispo e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Dn 3. Sacerdótes Dei... 2 Co 1,3-7 • Mt 16,24-27",
      l:"/2025/02/liturgia-diaria-03-fev.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_PONT_2, observacao: "Bênção das gargantas" }
  }],
  "2-4": [{
      id:"s-andre-corsini",
      t:"S. André Corsini, bispo e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 45. Státuit ei Dóminus... Eclo 44,16-27; 45,3-20 • Mt 25,14-23",
      l:"/2026/02/04-fev-s-andre-corsini-bispo-e-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT_1, orProprias: true }
  }],
  "2-5": [{
      id:"santa-agueda",
      t:"S. Águeda, virgem e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 44. Gaudeámus omnes in Dómino... 1 Co 1,26-31 • Mt 19,3-12",
      l:"/2025/02/liturgia-diaria-05-fev-santa-agueda.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA, orProprias: true }
  }],
  "2-6": [{
      id:"s-tito-bispo",
      t:"S. Tito, bispo e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 45. Státuit ei Dóminus... Eclo 44,16-27; 45,3-20 • Lc 10,1-9",
      l:"/2025/02/liturgia-diaria-06-fev-s-tito.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT_1, orProprias: true }
  }, {
      id:"santa-doroteia",
      t:"S. Dorotéia, virgem e mártir",
      rito:null, prec:PREC.COMEMORACAO_FIXA,
      s:"Sl 118. Me exspectavérunt peccatóres... Eclo 51,1-8; 51,12 • Mt 13,44-52",
      l:"/2026/02/6-fev-s-doroteia-virgem-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_MART_2 }
  }],
  "2-7": [{
      id:"s-romualdo",
      t:"S. Romualdo, abade",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditábitur sapiéntiam... Eclo 45,1-6 • Mt 19,27-29",
      l:"/2025/02/liturgia-diaria-07-fev-s-romualdo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.ABBATIS, orProprias: true }
  }],
  "2-8": [{
      id:"s-joao-da-mata",
      t:"S. João da Mata, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditábitur sapiéntiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2025/02/liturgia-diaria-08-fev-s-joao-da-mata.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON_1, orProprias: true }
  }],
  "2-9": [{
      id:"s-cirilo-alexandria",
      t:"S. Cirilo de Alexandria, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In médio Ecclésiæ apéruit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2026/02/9-fev-s-cirilo-de-alexandria.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT, orProprias: true }
  }, {
      id:"santa-apolonia",
      t:"S. Apolônia, virgem e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 118. Loquébar de testimóniis tuis... Eclo 51,13-17 • Mt 25,1-13",
      l:"/2026/02/9-fev-s-apolonia.html",
      p: { cor: COR.VERMELHA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_MART_1 }
  }],
  "2-10":[{
      id:"santa-escolastica",
      t:"S. Escolástica, virgem",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 44. Dilexísti justítiam et odísti iniquitátem... 2 Co 10,17-18; 11,1-2 • Mt 25,1-13",
      l:"/2025/02/liturgia-diaria-10-fev-s-escolastica.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_1_1, orProprias: true }
  }],
  "2-11":[{
      id:"n-sra-lourdes",
      t:"Aparição de N. Sra. Imaculada de Lourdes",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Ap 21. Vidi civitátem sanctam... Ap 11,19; 12,1-10 • Lc 1,26-31",
      l:"/2025/02/liturgia-diaria-11-fev-nossa-senhora-de.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "2-12":[{
      id:"sete-fundadores-servitas",
      t:"Sete Ss. Fundadores dos Servitas, confessores",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sb 10. Justi decantavérunt... Eclo 44,1-15 • Mt 19,27-29",
      l:"/2025/02/liturgia-diaria-12-fev-os-sete.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA, orProprias: true }
  }],
  "2-14":[{
      id:"s-valentim",
      t:"S. Valentim, presbítero e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 20. In virtúte tua... Sb 10,10-14 • Mt 10,34-39",
      l:"/2025/02/liturgia-diaria-14-fev-feria.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_2 }
  }],
  "2-15":[{
      id:"ss-faustino-jovita",
      t:"Ss. Faustino e Jovita, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Salus autem justórum... Hb 10,32-38 • Lc 12,1-8",
      l:"/2025/02/liturgia-diaria-15-fev-s-faustino-e.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_3 }
  }],
  "2-18":[{
      id:"s-simeao-bispo-martir",
      t:"S. Simeão, bispo e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Eclo 45. Státuit ei Dóminus... Tg 1,12-18 • Mt 16,24-27",
      l:"/2025/02/liturgia-diaria-18-fev-feria.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_PONT_1 }
  }],
"2-22":[{
      id:"catedra-sao-pedro-antioquia",
      t:"Cátedra de S. Pedro em Antioquia",
      isPedroPaulo:true,
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Eclo 45. Státuit ei Dóminus... 1 Pd 1,1-7 • Mt 16,13-19",
      l:"/2025/02/liturgia-diaria-22-fev-catedra-de-sao.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA, orProprias: true }
  }, {
      t:"S. Paulo Apóstolo",
      isPedroPaulo:true,
      rito:null, prec:PREC.COMEMORACAO_FIXA,
      s:"Comemoração especial",
      l:"",
      p: { cor: COR.BRANCA, gloria: false, credo: false, prefacio: PREF.APOSTOLOS, comum: "Comemoração especial" }
  }],
  "2-23":[{
      id:"s-pedro-damiao",
      t:"S. Pedro Damião, bispo e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In médio Ecclésiæ apéruit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2026/02/23-fev-s-pedro-damiao-bispo-e-doutor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT, orProprias: true }
  }, {
      id:"vigilia-s-matias",
      t:"Vigília de S. Matias, apóstolo",
      rito:null, prec:PREC.VIGILIA_COMUM,
      s:"Sl 51. Ego autem sicut oliva fructifera... Eclo 44,25-27; 45,2-4; 45,6-9 • Jo 15,12-16",
      l:"",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: "Missa da Vigília" }
  }],
  "2-24":[{
      id:"s-matias-apostolo",
      t:"S. Matias, apóstolo",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 138. Mihi autem nimis honoráti sunt amíci tui... At 1,15-26 • Mt 11,25-30",
      l:"/2025/02/liturgia-diaria-24-fev-s-matias.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA, orProprias: true }
  }],
  "2-27":[{
      id:"s-gabriel-virgem-dolorosa",
      t:"S. Gabriel da Virgem Dolorosa, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 11. Oculus Dei respéxit illum in bono... 1 Jo 2,14-17 • Mc 10,13-16",
      l:"/2025/02/liturgia-diaria-27-fev-s-gabriel-da.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA, orProprias: true }
  }],

  // =========================================================
  // MÊS DE MARÇO
  // =========================================================
  "3-4": [{
      id:"s-casimiro",
      t:"S. Casimiro, confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 36. Os justi meditábitur sapiéntiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2025/03/liturgia-diaria-04-mar-s-casimiro.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON_1, orProprias: true }
  }, {
      id:"s-lucio-i",
      t:"S. Lúcio I, papa e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "3-6": [{
      id:"ss-perpetua-felicidade",
      t:"Ss. Perpétua e Felicidade, mártires",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 118. Me exspectavérunt peccatóres... 1 Co 7,25-34 • Mt 13,44-52",
      l:"/2025/02/6-marco-s-perpetua-e-s-felicidade.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.NON_VIRG, orProprias: true }
  }],
  "3-7": [{
      id:"santo-tomas-aquino",
      t:"S. Tomás de Aquino, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In médio Ecclésiæ apéruit os ejus... Sb 7,7-14 • Mt 5,13-19",
      l:"/2025/02/7-marco-s-tomas-de-aquino-confessor-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT, orProprias: true }
  }],
  "3-8": [{
      id:"s-joao-de-deus",
      t:"S. João de Deus, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditábitur sapiéntiam... 1 Jo 3,13-18 • Mt 22,34-46",
      l:"/2025/02/8-marco-s-joao-de-deus-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON_1, orProprias: true }
  }],
  "3-9": [{
      id:"santa-francisca-romana",
      t:"S. Francisca Romana, viúva",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 118. Cognóvi, Dómine, quia aéquitas judícia tua... Pr 31,10-31 • Mt 13,44-52",
      l:"/2026/03/8-mar-francisca-romana-viuva.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.NON_VIRG, orProprias: true }
  }],
  "3-10":[{
      id:"quarenta-martires",
      t:"Ss. Quarenta Mártires",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 33. Clamavérunt justi... Hb 11,33-39 • Lc 6,17-23",
      l:"/2025/03/liturgia-diaria-10-mar-segunda-feira-da.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_3, orProprias: true }
  }],
  "3-12":[{
      id:"sao-gregorio-magno",
      t:"S. Gregório Magno, papa, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Jo 21. Si díligis me... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2025/02/12-marco-s-gregorio-magno.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT, orProprias: true }
  }],
  "3-17":[{
      id:"s-patricio",
      t:"S. Patrício, bispo e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 45. Státuit ei Dóminus... Eclo 44,16-27; 45,3-20 • Mt 25,14-23",
      l:"/2025/03/17-marco-s-patricio-bispo-e-confessor-o.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT_1, orProprias: true }
  }],
  "3-18":[{
      id:"s-cirilo-jerusalem",
      t:"S. Cirilo de Jerusalém, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In médio Ecclésiæ apéruit os ejus... Eclo 39,6-14 • Mt 10,23-28",
      l:"/2025/03/18-mar-s-cirilo-de-jerusalem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT, orProprias: true }
  }],
  "3-19":[{
      id:"s-jose-esposo-bvm",
      t:"S. José, esposo da Santíssima Virgem",
      rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE,
      s:"Sl 91. Justus ut palma florébit... Eclo 45,1-6 • Mt 1,18-21",
      l:"/2025/03/liturgia-diaria-19-mar-s-jose-esposo-da.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.SAO_JOSE, comum: COMUM.PROPRIA }
  }],
  "3-21":[{
      id:"s-bento-nursia",
      t:"S. Bento, abade",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 36. Os justi meditábitur sapiéntiam... Eclo 45,1-6 • Mt 19,27-29",
      l:"/2025/03/21-mar-s-bento-de-nursia-abade.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.ABBATIS, orProprias: true }
  }],
  "3-24":[{
      id:"sao-gabriel-arcanjo",
      t:"S. Gabriel Arcanjo",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 102. Benedícite Dóminum... Dn 9,21-26 • Lc 1,26-38",
      l:"/2025/03/24-de-marco-sao-gabriel-arcanjo-o.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "3-25":[{
      id:"anunciacao-nossa-senhora",
      t:"Anunciação da Virgem Santíssima",
      rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE,
      s:"Sl 44. Vultum tuum deprecabúntur... Is 7,10-15 • Lc 1,26-38",
      l:"/2025/03/25-mar-anunciacao-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA, observacao: "Genuflexão no Et incarnatus est" }
  }],
  "3-27":[{
      id:"s-joao-damasceno",
      t:"S. João Damasceno, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 72. Tenuísti manum déxteram meam... Sb 10,10-14 • Lc 6,6-11",
      l:"/2025/03/27-mar-s-joao-damasceno-confessor-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.PROPRIA, orProprias: true }
  }],
  "3-28":[{
      id:"s-joao-capistrano",
      t:"S. João de Capistrano, confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Hab 3. Ego autem in Domino gaudébo... Sb 10,10-14 • Lc 9,1-6",
      l:"/2026/03/ver-pagina-98-do-missal-sd.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA, orProprias: true }
  }],

  // =========================================================
  // MÊS DE ABRIL
  // =========================================================
  "4-2": [{
      id:"s-francisco-paula",
      t: "S. Francisco de Paula, confessor",
      rito: RITO.DUPLEX, prec: PREC.FESTA_DUPLEX,
      s: "Sl 91. Justus ut palma florébit... Fp 3,7-12 • Lc 12,32-34",
      l: "/",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.CONF_NPON_2, orProprias: true }
  }],
  "4-4": [{
      id:"santo-isidoro-sevilha",
      t: "S. Isidoro, bispo, confessor e doutor",
      rito: RITO.DUPLEX, prec: PREC.FESTA_DUPLEX,
      s: "Eclo 15. In médio Ecclésiæ apéruit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l: "/2025/04/4-abril-s-isidoro-confessor-e-doutor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.PASCAL, comum: COMUM.DOCT, orProprias: true }
  }],
  "4-5": [{
      id:"s-vicente-ferrer",
      t: "S. Vicente Férrer, confessor",
      rito: RITO.DUPLEX, prec: PREC.FESTA_DUPLEX,
      s: "Sl 36. Os justi meditábitur sapiéntiam... Eclo 31,8-11 • Lc 12,35-40",
      l: "/2025/04/5-abril-s-vicente-ferrer-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.CONF_NPON_1, orProprias: true }
  }],
  "4-11":[{
      id:"s-leao-magno",
      t: "S. Leão I (Magno), papa, confessor e doutor",
      rito: RITO.DUPLEX, prec: PREC.FESTA_DUPLEX,
      s: "Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l: "/2025/11/11abr-s-leao-i-magno-papa-confessor-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.PASCAL, comum: COMUM.SUM_PONT, orProprias: true }
  }],
  "4-13":[{
      id:"s-hermenegildo",
      t: "S. Hermenegildo, mártir",
      rito: RITO.SEMIDUPLEX, prec: PREC.FESTA_SEMIDUPLEX,
      s: "Sl 63. Protexísti me, Deus, a convéntu malignántium... Sb 5,1-5 • Lc 14,26-33",
      l: "/2026/04/13-abril-s-hermenegildo-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.MART_1_TP, orProprias: true }
  }],
"4-14":[{
      id:"s-justino-martir",
      t: "S. Justino, mártir",
      rito: RITO.DUPLEX, prec: PREC.FESTA_DUPLEX,
      s: "Sl 118. Narravérunt mihi iníqui fabulatiónes... 1 Co 1,18-25; 1,30 • Lc 12,2-8",
      l: "/2026/04/14-abril-s-justino-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA, orProprias: true }
  }, {
      id:"ss-tiburcio-valeriano-maximo",
      t: "Ss. Tibúrcio, Valeriano e Máximo, mártires",
      rito: RITO.SIMPLEX, prec: PREC.FESTA_SIMPLEX,
      s: "[Na Quaresma] Eclo 44. Sapiéntiam... Sb 5,16-20 • Lc 6,17-23 | [No T. Pascal] Sl 144. Sancti tui... Sb 5,1-5 • Jo 15,1-7",
      l: "/2026/04/14-abril-ss-tiburcio-valeriano-e-maximo.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_2 }
  }],
  "4-17":[{
      id:"s-aniceto",
      t: "S. Aniceto, papa e mártir",
      rito: RITO.SIMPLEX, prec: PREC.FESTA_SIMPLEX,
      s: "Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l: "/2025/04/17-abril-s-aniceto-papa-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.SUM_PONT }
  }],
  "4-21":[{
      id:"santo-anselmo",
      t: "S. Anselmo, bispo, confessor e doutor",
      rito: RITO.DUPLEX, prec: PREC.FESTA_DUPLEX,
      s: "Eclo 15. In médio Ecclésiæ apéruit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l: "/2026/04/21-abril-s-anselmo-bispo-confessor-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.PASCAL, comum: COMUM.DOCT, orProprias: true }
  }],
  "4-22":[{
      id:"ss-sotero-caio",
      t: "Ss. Sotero e Caio, papas e mártires",
      rito: RITO.SEMIDUPLEX, prec: PREC.FESTA_SEMIDUPLEX,
      s: "Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l: "/2026/04/22-abril-ss-sotero-e-caio-papas-e.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.SUM_PONT }
  }],
  "4-23":[{
      id:"sao-jorge-martir",
      t: "S. Jorge, mártir",
      rito: RITO.SEMIDUPLEX, prec: PREC.FESTA_SEMIDUPLEX,
      s: "Sl 63. Protexísti me, Deus, a convéntu malignántium... 2 Tm 2,8-10; 3,10-12 • Jo 15,1-7",
      l: "/2026/04/sao-jorge-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.MART_1_TP, orProprias: true }
  }],
  "4-24":[{
      id:"s-fidelis-sigmaringa",
      t: "S. Fidélis de Sigmaringa, mártir",
      rito: RITO.DUPLEX, prec: PREC.FESTA_DUPLEX,
      s: "Sl 63. Protexísti me, Deus, a convéntu malignántium... Sb 5,1-5 • Jo 15,1-7",
      l: "/2026/04/s-fiel-de-sigmaringa.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.MART_1_TP, orProprias: true }
  }],
  "4-25":[{
      id:"sao-marcos-evangelista",
      t: "São Marcos, evangelista",
      rito: RITO.DUPLEX_II,  prec: PREC.FESTA_II_CLASSE,
      s: "Sl 63. Protexísti me, Deus, a convéntu malignántium... Ez 1,10-14 • Lc 10,1-9",
      l: "/2025/04/25-de-abril-sao-marcos-evangelista.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.EVANG_TP, orProprias: true }
  }, {
      id:"litanias-maiores",
      t: "Litanias Maiores (Rogações)",
      isLitania: true, prec: PREC.FERIA_MAIOR,
      s: "Sl 17. Exaudívit de templo sancto suo... Tg 5,16-20 • Lc 11,5-13",
      l: "/",
      p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.PASCAL, observacao: "Litanias na Procissão" }
  }],
  "4-26":[{
      id:"ss-cleto-marcelino",
      t: "Ss. Cleto e Marcelino, papas e mártires",
      rito: RITO.SEMIDUPLEX, prec: PREC.FESTA_SEMIDUPLEX,
      s: "Sl 144. Sancti tui, Dómine, benedícent te... 1 Pd 1,3-7 • Jo 15,1-7",
      l: "/",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.MART_N_TP }
  }],
  "4-27":[{
      id:"s-pedro-canisio",
      t: "S. Pedro Canísio, confessor e doutor",
      rito: RITO.DUPLEX, prec: PREC.FESTA_DUPLEX,
      s: "Eclo 15. In médio Ecclésiæ apéruit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l: "/2026/04/27-abril-s-pedro-canisio-confessor-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.PASCAL, comum: COMUM.DOCT, orProprias: true }
  }],
  "4-28":[{
      id:"s-paulo-da-cruz",
      t: "S. Paulo da Cruz, confessor",
      rito: RITO.DUPLEX, prec: PREC.FESTA_DUPLEX,
      s: "Gl 2. Christo confíxus sum cruci... 1 Co 1,17-25 • Lc 10,1-9",
      l: "/2025/04/28-marco-s-paulo-da-cruz-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.PROPRIA, orProprias: true }
  }, {
      id:"s-vital",
      t: "S. Vital, mártir",
      rito: null, prec: PREC.COMEMORACAO_FIXA,
      s: "Sl 63. Protexísti me, Deus, a convéntu malignántium... Sb 5,1-5 • Jo 15,1-7",
      l: "/",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.MART_1_TP }
  }],
  "4-29":[{
      id:"s-pedro-verona",
      t: "S. Pedro de Verona, mártir",
      rito: RITO.DUPLEX, prec: PREC.FESTA_DUPLEX,
      s: "Sl 63. Protexísti me, Deus, a convéntu malignántium... 2 Tm 2,8-10; 3,10-12 • Jo 15,1-7",
      l: "/2025/04/29-abril-sao-pedro-de-verona-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.MART_1_TP, orProprias: true }
  }],
  "4-30":[{
      id:"santa-catarina-sena",
      t: "S. Catarina de Sena, virgem",
      rito: RITO.DUPLEX, prec: PREC.FESTA_DUPLEX,
      s: "Sl 44. Dilexísti justítiam et odísti iniquitátem... 2 Co 10,17-18; 11,1-2 • Mt 25,1-13",
      l: "/2025/04/30-abril-s-catarina-de-sena-virgem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.VIRG_1_3, orProprias: true }
  }],

  // =========================================================
  // MÊS DE MAIO
  // =========================================================
  "5-1": [{
      id:"ss-filipe-tiago-menor",
      t:"Ss. Filipe e Tiago Menor, apóstolos",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Ne 9. Exclamaverunt ad te Domine... Sb 5,1-5 • Jo 14,1-13",
      l:"/2025/05/1-maio-ss-filipe-e-tiago-apostolos.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "5-2": [{
      id:"santo-atanasio",
      t:"S. Atanásio, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Co 4,5-14 • Mt 10,23-28",
      l:"/2025/05/02-maio-s-atanasio-bispo-confessor-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT }
  }],
  "5-3": [{
      id:"invencao-santa-cruz",
      t:"Invenção da Santa Cruz",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Gl 6. Nos autem gloriari oportet... Fl 2,5-11 • Jo 3,1-15",
      l:"/2025/05/03-maio-invencao-da-santa-cruz.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.CRUZ, comum: COMUM.PROPRIA }
  }],
  "5-4": [{
      id:"santa-monica",
      t:"S. Mônica, viúva",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 118. Cognovi Domine quia æquitas judicia tua... 1 Tm 5,3-10 • Lc 7,11-16",
      l:"/2026/05/405-santa-monica-viuva-modelo-de-esposa.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.NON_VIRG }
  }],
  "5-5": [{
      id:"s-pio-v",
      t:"S. Pio V, papa e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2025/05/05-maio-s-pio-v-papa-e-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "5-6": [{
      id:"s-joao-porta-latina",
      t:"S. João ante a Porta Latina",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 63. Protexisti me Deus a conventu malignantium... Sb 5,1-5 • Mt 20,20-23",
      l:"/2025/05/6-maio-s-joao-apostolo-e-evangelista.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "5-7": [{
      id:"s-estanislau",
      t:"S. Estanislau, bispo e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 63. Protexisti me Deus a conventu malignantium... Sb 5,1-5 • Jo 15,1-7",
      l:"/2025/05/6-maio-s-estanislau-bispo-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_TP }
  }],
  "5-8": [{
      id:"aparicao-sao-miguel",
      t:"Aparição de S. Miguel Arcanjo",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 102. Benedícite Dóminum omnes Angeli ejus... Ap 1,1-5 • Mt 18,1-10",
      l:"/2025/05/08-maio-aparicao-de-sao-miguel-arcanjo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id: "nossa-senhora-medianeira-maio",
      t: "Nossa Senhora Medianeira de todas as Graças",
      rito: RITO.LOCAL, prec: PREC.PRO_ALIQUIBUS_LOCIS,
      s: "Hb 4. Adeámus cum fidúcia ad thronum grátiæ... Is 55,1-5 • Jo 19,25-27",
      l: "",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "5-9": [{
      id:"s-gregorio-nazianzeno",
      t:"S. Gregório Nazianzeno, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... Eclo 39,6-14 • Mt 5,13-19",
      l:"/2025/05/09-maio-sao-gregorio-nazianzeno-bispo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT, orProprias: true, observacao: "Epístola própria" }
  }],
  "5-10":[{
      id:"santo-antonino",
      t:"S. Antonino, bispo e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 45. Statuit ei Dominus testamentum pacis... Eclo 44,16-27; 45,3-20 • Mt 25,14-23",
      l:"/2025/05/10-maio-santo-antonino-bispo-e-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT }
  }, {
      id:"ss-gordiano-epimaco",
      t:"Ss. Gordiano e Epímaco, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 144. Sancti tui Domine benedicent te... 1 Pd 1,3-7 • Jo 15,1-7",
      l:"/2026/05/10-maio-s-gordiano-e-s-epimaco-martires.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.PASCAL, comum: COMUM.MART_N_TP, orProprias: true, observacao: "Epístola própria" }
  }],
  "5-12":[{
      id:"ss-nereu-aquileu-domitila-pancracio",
      t:"Ss. Nereu, Aquileu, Domitila e Pancrácio, mártires",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 32. Ecce oculi Domini super timentes eum... Sb 5,1-5 • Jo 4,46-53",
      l:"/2025/05/12-maio-ss-nereu-aquileu-domitila-e.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "5-13":[{
      id:"s-roberto-belarmino",
      t:"S. Roberto Belarmino, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... Sb 7,7-14 • Mt 5,13-19",
      l:"/2025/05/13-maio-sao-roberto-belarmino-bispo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT }
  }, {
      id:"n-sra-fatima",
      t:"Nossa Senhora do Rosário de Fátima",
      rito:RITO.LOCAL, prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Sedul. Salve, sancta parens... Eclo 24,14-16 • Lc 11,27-28",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "5-14":[{
      id:"s-bonifacio-martir",
      t:"S. Bonifácio, mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 63. Protexisti me Deus a conventu malignantium... Sb 5,1-5 • Jo 15,1-7",
      l:"/2025/05/14-maio-missa-da-feria.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1 }
  }],
  "5-15":[{
      id:"s-joao-batista-la-salle",
      t:"S. João Batista de la Salle, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Mt 18,1-5",
      l:"/2025/05/15-maio-s-joao-batista-de-la-salle.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON, orProprias: true }
  }],
  "5-16":[{
      id:"santo-ubaldo",
      t:"S. Ubaldo, bispo e confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Eclo 45. Statuit ei Dominus testamentum pacis... Eclo 44,16-27; 45,3-20 • Mt 25,14-23",
      l:"/2025/05/16-maio-santo-ubaldo-bispo-e-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT }
  }],
  "5-17":[{
      id:"s-pascoal-bailao",
      t:"S. Pascoal Bailão, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2025/05/17-maio-s-pascoal-bailao-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }],
  "5-18":[{
      id:"s-venancio",
      t:"S. Venâncio, mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 63. Protexisti me Deus a conventu malignantium... Sb 5,1-5 • Jo 15,1-7",
      l:"/2025/05/18-maio-s-venancio-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_TP, orProprias: true }
  }],
  "5-19":[{
      id:"s-pedro-celestino",
      t:"S. Pedro Celestino, papa e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2025/05/19-maio-s-pedro-celestino-papa-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }, {
      id:"santa-pudenciana",
      t:"S. Pudenciana, virgem",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 44. Dilexisti justitiam... 2 Co 10,17-18; 11,1-2 • Mt 25,1-13",
      l:"/2026/05/19-de-maio-santa-pudenciana-virgem-o.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_1_3, orProprias: true }
  }],
  "5-20":[{
      id:"s-bernardino-sena",
      t:"S. Bernardino de Sena, confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Mt 19,27-29",
      l:"/2025/05/20-maio-s-bernardino-de-sena-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "5-22":[{
      id:"santa-rita-cassia",
      t:"Santa Rita de Cássia, viúva",
      rito:RITO.LOCAL, prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Sl 118. Cognovi Domine quia æquitas judicia tua... Pr 31,10-31 • Mt 13,44-52",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.NON_VIRG }
  }],
  "5-25":[{
      id:"s-gregorio-vii",
      t:"S. Gregório VII, papa e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 24,42-47",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }, {
      id:"s-urbano-i",
      t:"S. Urbano I, papa e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "5-26":[{
      id:"s-filipe-neri",
      t:"S. Felipe Néri, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Rm 5. Caritas Dei diffusa est in cordibus nostris... Sb 7,7-14 • Lc 12,35-40",
      l:"/2025/05/26-maio-s-filipe-neri-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"s-eleuterio",
      t:"S. Eleutério, papa e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "5-27":[{
      id:"s-beda-veneravel",
      t:"S. Beda, o Venerável, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2025/05/27-maio-s-beda-o-veneravel-confessor-e_27.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT }
  }, {
      id:"s-joao-i-papa",
      t:"S. João I, papa e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2026/05/27-maio-sao-joao-i-papa-e-martir-o-bom.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "5-28":[{
      id:"santo-agostinho-cantuaria",
      t:"S. Agostinho de Cantuária, bispo e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 131. Sacerdotes tui induantur justitiam... 1 Ts 2,2-9 • Lc 10,1-9",
      l:"/2026/05/28-maio-sao-agostinho-de-cantuaria.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT }
  }],
  "5-29":[{
      id:"santa-maria-madalena-pazzi",
      t:"S. Maria Madalena de Pazzi, virgem",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 44. Dilexisti justitiam et odisti iniquitatem... 2 Co 10,17-18; 11,1-2 • Mt 25,1-13",
      l:"/2026/05/29-maio-santa-maria-madalena-de-pazzi.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_1_3, orProprias: true }
  }],
  "5-30":[{
      id:"s-felix-i",
      t:"S. Félix I, papa e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si díligis me... Sb 5,1-5 • Jo 15,1-7",
      l:"",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }, {
      id:"santa-joana-darc",
      t:"S. Joana d'Arc, virgem",
      rito:RITO.LOCAL, prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Sb 8. Proposui ergo hanc assumere mihi... Sb 8,9-15 • Lc 10,21-24",
      l:"https://f1descatholica.blogspot.com/2025/05/30-maio-feria.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"s-fernando-iii",
      t:"S. Fernando III, rei e confessor",
      rito:RITO.LOCAL, prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Sl 36. Os justi meditabitur sapientiam... Sb 10,10-14 • Lc 19,12-26",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }],
"5-31":[{
      id:"nossa-senhora-rainha",
      t:"Nossa Senhora Rainha",
      rito:RITO.LOCAL, 
      prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Sl 44. Gaudeamus omnes in Domino... Eclo 24,5; 7; 9-11; 30-31 • Lc 1,26-33",
      l:"/2025/05/31-maio-nossa-senhora-rainha.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }, {
      id:"santa-petronila",
      t:"S. Petronila, virgem",
      prec:PREC.COMEMORACAO_FIXA,
      s:"Sl 44. Vultum tuum deprecabuntur omnes divites plebis... 1 Co 7,25-34 • Mt 13,44-52",
      l:"",
      p: { cor: COR.BRANCA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_1 }
  },
  {
      id:"santa-angela-merici",
      t:"Santa Ângela Merici, virgem",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 44. Dilexisti justitiam et odisti iniquitatem... 2 Co 10,17-18; 11,1-2 • Mt 25,1-13",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_1 }
  }],

  // =========================================================
  // MÊS DE JUNHO
  // =========================================================

  "6-2": [{
      id:"ss-marcelino-pedro-erasmo",
      t:"Ss. Marcelino, Pedro e Erasmo, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 33. Clamaverunt justi... Rm 8,18-23 • Lc 21,9-19",
      l:"/2025/06/2-junho-feria-ss-marcelino-pedro-e.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "6-4": [{
      id:"s-francisco-caracciolo",
      t:"S. Francisco Caracciolo, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 21. Factum est cor meum... Sb 4,7-14 • Lc 12,35-40",
      l:"/2025/06/04-junho-s-francisco-caracciolo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "6-5": [{
      id:"s-bonifacio-bispo",
      t:"S. Bonifácio, bispo e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 63. Lætábitur justus in Domino... 1 Jo 3,13-18 • Mt 10,26-32",
      l:"/2025/06/05-junho-s-bonifacio-bispo-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "6-6": [{
      id:"s-norberto",
      t:"S. Norberto, bispo e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 45. Statuit ei Dominus testamentum pacis... Eclo 44,16-27; 45,3-20 • Mt 25,14-23",
      l:"/2025/06/06-junho-s-norberto-bispo-e-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT }
  }],
  "6-9": [{
      id:"ss-primo-feliciano",
      t:"Ss. Primo e Feliciano, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Eclo 44. Sapientiam sanctorum narrant populi... Sb 5,16-20 • Mt 11,25-30",
      l:"/2026/06/09-junho-santos-primo-e-feliciano.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "6-10":[{
      id:"santa-margarida-escocia",
      t:"S. Margarida, rainha e viúva",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 118. Cognovi Domine quia æquitas judicia tua... Pr 31,10-31 • Mt 13,44-52",
      l:"/2026/06/10-jun-santa-margarida-da-escocia.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.NON_VIRG }
  }],
  "6-11":[{
      id:"s-barnabe-apostolo",
      t:"S. Barnabé, apóstolo",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 138. Mihi autem nimis honorati sunt amici tui... At 11,21-26; 13,1-3 • Mt 10,16-22",
      l:"/2025/06/11-junho-s-barnabe-apostolo.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "6-12":[{
      id:"s-joao-sao-facundo",
      t:"S. João de S. Facundo, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2026/06/12-junho-sao-joao-de-sao-facundo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }, {
      id:"ss-basilides-companheiros",
      t:"Ss. Basílides, Cirino, Nabor e Nazário, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 78. Intret in conspectu... Hb 10,32-38 • Mt 24,3-13",
      l:"/2025/06/12-junho-ss-basilides-e-companheiros.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "6-13":[{
      id:"s-antonio-padua",
      t:"S. Antônio de Pádua, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2025/06/13-junho-s-antonio-de-padua-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "6-14":[{
      id:"s-basilio-magno",
      t:"S. Basílio Magno, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tim 4, 1-8 • Lc 14,26-35",
      l:"/2025/06/14-junho-s-basilio-magno-bispo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT, orProprias: true, observacao: "Epístola e Evang. próprios" }
  }],
  "6-15":[{
      id:"ss-vito-modesto-crescencia",
      t:"Ss. Vito, Modesto e Crescência, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 33. Multæ tribulatiónes justórum... Sb 3,1-8 • Lc 10,16-20",
      l:"/2026/06/15-jun-santos-vito-modesto-e-crescencia.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "6-18":[{
      id:"s-efrem-diacono",
      t:"S. Efrém, diácono, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2025/06/18-junho-s-efrem-diacono-confessor-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT }
  }, {
      id:"ss-marcos-marceliano",
      t:"Ss. Marcos e Marceliano, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Salus autem justorum a Domino... Hb 10,32-38 • Lc 12,1-8",
      l:"/2026/06/18-jun-santos-marcos-e-marceliano.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "6-19":[{
      id:"santa-juliana-falconieri",
      t:"S. Juliana Falconieri, virgem",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 44. Dilexisti justitiam et odisti iniquitatem... 2 Co 10,17-18; 11,1-2 • Mt 25,1-13",
      l:"/2026/06/19-junho-s-juliana-falconieri-virgem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_1_3 }
  }, {
      id:"ss-gervasio-protasio",
      t:"Ss. Gervásio e Protásio, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 84. Loquétur Dóminus... 1 Pd 4,13-19 • Lc 6,17-23",
      l:"/2026/06/19-junho-ss-gervasio-e-protasio.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "6-20":[{
      id:"s-silverio",
      t:"S. Silvério, papa e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4.10-11 • Mt 16,13-19",
      l:"/2025/06/20-junho-na-oitava-de-corpus-christi.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "6-21":[{
      id:"s-luis-gonzaga",
      t:"S. Luís Gonzaga, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 8. Minuisti eum paulo minus ab Angelis... Eclo 31,8-11 • Mt 22,29-40",
      l:"/2025/06/21-junho-s-luis-gonzaga-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "6-22":[{
      id:"s-paulino-nola",
      t:"S. Paulino, bispo e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 131. Sacerdotes tui, Domine... 2 Co 8,9-15 • Lc 12,32-34",
      l:"/2026/06/22-junho-sao-paulino-de-nola-bispo-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "6-23":[{
      id:"vigilia-natividade-joao-batista",
      t:"Vigília da Natividade de S. João Batista",
      rito:null, prec:PREC.VIGILIA_COMUM,
      s:"Lc 1. Ne timeas Zacharia... Jr 1,4-10 • Lc 1,5-17",
      l:"/2025/06/23-junho-vigilia-da-natividade-de-s.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "6-24":[{
      id:"natividade-sao-joao-batista",
      t: "Natividade de S. João Batista (com Oitava)",
      rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE,
      s:"Is 49. De ventre matris meæ vocavit me Dominus... Is 49,1-3.5-7 • Lc 1,57-68",
      l:"/2025/06/24-junho-natividade-de-s-joao-batista.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
 "6-25":[{
      id:"s-guilherme-abade",
      t:"S. Guilherme, abade",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 45,1-6 • Mt 19,27-29",
      l:"/2025/06/25-junho-s-guilherme-abade.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.ABBATIS }
  }, {
      id:"natividade-sao-joao-batista",
      t:"Na Oitava de S. João Batista",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Is 49. De ventre matris meæ... Is 49,1-3.5-7 • Lc 1,57-68",
      l:"/2025/06/24-junho-natividade-de-s-joao-batista.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: "da Festa" }
  }],
  "6-26":[{
      id:"ss-joao-paulo-martires",
      t:"Ss. João e Paulo, mártires",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 33. Multæ tribulationes justorum... Ap 11,3-7 • Lc 12,1-8",
      l:"/2025/06/26-junho-ss-joao-e-paulo-martires.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"natividade-sao-joao-batista",
      t:"Na Oitava de S. João Batista",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Is 49. De ventre matris meæ... Is 49,1-3.5-7 • Lc 1,57-68",
      l:"/2025/06/24-junho-natividade-de-s-joao-batista.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: "da Festa" }
  }],
  "6-27":[{
      id:"n-sra-perpetuo-socorro",
      t:"Nossa Senhora do Perpétuo Socorro",
      rito:RITO.LOCAL, prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Sedul. Salve, sancta parens... Eclo 24,14-16 • Lc 11,27-28",
      l:"/2026/06/27-jun-nossa-senhora-do-perpetuo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }, {
      id:"natividade-sao-joao-batista",
      t:"Na Oitava de S. João Batista",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Is 49. De ventre matris meæ... Is 49,1-3.5-7 • Lc 1,57-68",
      l:"/2025/06/24-junho-natividade-de-s-joao-batista.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: "da Festa" }
  }],
  "6-28":[{
      id:"s-irineu",
      t:"S. Irineu, bispo e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Ml 2. Lex veritatis fuit in ore ejus... 2 Tm 3,14-17; 4,1-5 • Mt 10,28-33",
      l:"/2025/06/28-junho-s-irineu-bispo-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"vigilia-ss-pedro-paulo",
      t:"Vigília dos Ss. Pedro e Paulo",
      prec:PREC.VIGILIA_COMUM,
      s:"Jo 21. Dicit Dominus Petro... At 3,1-10 • Jo 21,15-19",
      l:"/2025/06/28-junho-vigilia-dos-ss-pedro-e-paulo.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"natividade-sao-joao-batista",
      t:"Na Oitava de S. João Batista",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Is 49. De ventre matris meæ... Is 49,1-3.5-7 • Lc 1,57-68",
      l:"/2025/06/24-junho-natividade-de-s-joao-batista.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: "da Festa" }
  }],
  "6-29":[{
      id:"ss-pedro-paulo-apostolos",
      t: "Ss. Pedro e Paulo, Apóstolos (com Oitava)",
      isPedroPaulo:true,
      rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE,
      s:"At 12. Nunc scio vere quia misit Dominus Angelum suum... At 12,1-11 • Mt 16,13-19",
      l:"/2025/06/29junho-sao-pedro-e-sao-paulo-apostolos.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }, {
      id:"natividade-sao-joao-batista",
      t:"Na Oitava de S. João Batista",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Is 49. De ventre matris meæ... Is 49,1-3.5-7 • Lc 1,57-68",
      l:"/2025/06/24-junho-natividade-de-s-joao-batista.html",
      p: { cor: COR.BRANCA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: "da Festa" }
  }],
  "6-30":[{
      id:"comemoracao-s-paulo-apostolo",
      t:"Comemoração de S. Paulo Apóstolo",
      isPedroPaulo:true,
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"2 Tm 1. Scio cui credidi... Gl 1,11-20 • Mt 10,16-22",
      l:"/2025/06/30-junho-comemoracao-de-s-paulo-apostolo.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }, {
      t:"S. Pedro Apóstolo",
      isPedroPaulo:true,
      rito:null, prec:PREC.COMEMORACAO_FIXA,
      s:"Comemoração especial",
      l:"",
      p: { cor: COR.VERMELHA, gloria: false, credo: false, prefacio: PREF.APOSTOLOS, comum: "Comemoração especial" }
  }, {
      id:"natividade-sao-joao-batista",
      t:"Na Oitava de S. João Batista",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Is 49. De ventre matris meæ... Is 49,1-3.5-7 • Lc 1,57-68",
      l:"/2025/06/24-junho-natividade-de-s-joao-batista.html",
      p: { cor: COR.BRANCA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: "da Festa" }
  }],

  // =========================================================
  // MÊS DE JULHO
  // =========================================================
  "7-1": [{
      id:"preciosissimo-sangue",
      t:"Festa do Preciosíssimo Sangue de N.S.J.C.",
      rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE,
      s:"Ap 5. Redemisti nos Domine in sanguine tuo... Hb 9,11-15 • Jo 19,30-35",
      l:"/2025/07/01-julho-festa-do-preciosissimo-sangue.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.CRUZ, comum: COMUM.PROPRIA }
  }, {
      id:"ss-pedro-paulo-apostolos",
      t:"Na oitava dos Ss. Pedro e Paulo, apóstolos",
      isOitava:true,
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"At 12. Nunc scio vere quia misit Dominus Angelum suum... At 12,1-11 • Mt 14,22-33",
      l:"/2025/06/29junho-sao-pedro-e-sao-paulo-apostolos.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }, {
      id:"natividade-sao-joao-batista",
      t:"Dia da Oitava de S. João Batista",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Is 49. De ventre matris meæ... Is 49,1-3.5-7 • Lc 1,57-68",
      l:"/2025/06/24-junho-natividade-de-s-joao-batista.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM }
  }],
  "7-2": [{
      id:"visitacao-nossa-senhora",
      t:"Visitação da Santíssima Virgem Maria",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sedul. Salve sancta parens... Ct 2,8-14 • Lc 1,39-47",
      l:"/2025/07/02-julho-visitacao-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }, {
      id:"ss-pedro-paulo-apostolos",
      t:"Na oitava dos Ss. Pedro e Paulo, apóstolos",
      isOitava:true,
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"At 12. Nunc scio vere quia misit Dominus Angelum suum... At 12,1-11 • Mt 14,22-33",
      l:"/2025/06/29junho-sao-pedro-e-sao-paulo-apostolos.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }, {
      id:"ss-processo-martiniano",
      t:"Ss. Processo e Martiniano, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sb 3. Judicant sancti gentes... Hb 11,33-39 • Lc 12,1-8",
      l:"/2025/07/02-julho-ss-processo-e-martiano-martires.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
"7-3": [{
      id:"s-leao-ii",
      t:"S. Leão II, papa e confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2025/07/03-julho-s-leao-ii-papa-e-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }, {
      id:"ss-pedro-paulo-apostolos",
      t:"Na oitava dos Ss. Pedro e Paulo, apóstolos",
      isOitava:true,
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"At 12. Nunc scio vere quia misit Dominus Angelum suum... At 12,1-11 • Mt 14,22-33",
      l:"/2025/06/29junho-sao-pedro-e-sao-paulo-apostolos.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "7-4": [{
      id:"ss-pedro-paulo-apostolos",
      t:"Na oitava dos Ss. Pedro e Paulo, apóstolos",
      isOitava:true,
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"At 12. Nunc scio vere quia misit Dominus Angelum suum... At 12,1-11 • Mt 14,22-33",
      l:"/2025/06/29junho-sao-pedro-e-sao-paulo-apostolos.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "7-5": [{
      id:"s-antonio-maria-zaccaria",
      t:"S. Antônio Maria Zaccaria, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"1 Cor 2. Sermo meus et prædicatio mea... 1 Tm 4,8-16 • Mc 10,15-21",
      l:"/2025/07/05-julho-s-antonio-maria-zaccaria.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"ss-pedro-paulo-apostolos",
      t:"Na oitava dos Ss. Pedro e Paulo, apóstolos",
      isOitava:true,
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"At 12. Nunc scio vere quia misit Dominus Angelum suum... At 12,1-11 • Mt 14,22-33",
      l:"/2025/06/29junho-sao-pedro-e-sao-paulo-apostolos.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "7-6": [{
      id:"ss-pedro-paulo-apostolos",
      t:"Oitava dos Ss. Pedro e Paulo, apóstolos",
      isPedroPaulo:true,
      isOitava:true,
      rito:RITO.DUPLEX_MAJ, prec:PREC.DIA_OITAVA_COMUM,
      s:"At 12. Nunc scio vere quia misit Dominus Angelum suum... At 12,1-11 • Mt 14,22-33",
      l:"/2025/06/29junho-sao-pedro-e-sao-paulo-apostolos.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "7-7": [{
      id:"ss-cirilo-metodio",
      t:"Ss. Cirilo e Metódio, bispos e confessores",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 131. Sacerdotes tui induantur justitiam... Hb 7,23-27 • Lc 10,1-9",
      l:"/2025/07/ss-cirilo-e-medodio-bispos-e-confessores.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "7-8": [{
      id:"santa-isabel-portugal",
      t:"S. Isabel, Rainha de Portugal, viúva",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 118. Cognovi Domine quia æquitas judicia tua... Pr 31,10-31 • Mt 13,44-52",
      l:"/2025/07/08-julho-s-isabel-rainha-de-portugal.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.NON_VIRG }
  }],
  "7-9": [{
            id:"santa-maria-goretti",
            t: "Santa Maria Goretti, Virgem e Mártir",
            rito: RITO.LOCAL,
            prec: PREC.PRO_ALIQUIBUS_LOCIS,
            s: "Sl 118. Loquébar de testimóniis tuis... Eclo 51, 1-8 e 12 • Mt 25,1-13",
            l: "/2026/07/09-julho-santa-maria-goretti-virgem-e.html",
            p: { 
                cor: COR.VERMELHA, 
                gloria: true, 
                credo: false, 
                prefacio: PREF.COMUM,
                observacao: "Missa do Comum das Virgens e Mártires (Loquebar)" }
        },{
            id:"n-sra-rainha-da-paz",
            t: "Nossa Senhora, Rainha da Paz",
            rito: RITO.LOCAL,
            prec: PREC.PRO_ALIQUIBUS_LOCIS,
            s: "Sedul. Salve, sancta parens... Eclo 24,14-16 • Lc 11,27-28",
            l: "/2025/07/09-julho-nossa-senhora-rainha-da-paz.html",
            p: { 
                cor: COR.BRANCA, 
                gloria: true, 
                credo: false, 
                prefacio: PREF.BVM,
                observacao: "Missa do Comum da BVM" 
            }
        }],
  "7-10":[{
      id:"sete-irmaos-rufina-secunda",
      t:"Sete Irmãos mártires, Ss. Rufina e Secunda",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 112. Laudate pueri Dominum... Pr 31,10-31 • Mt 12,46-50",
      l:"/2025/07/10-julho-ss-sete-irmaos-martires-e-ss.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "7-11":[{
      id:"s-pio-i",
      t:"S. Pio I, papa e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2025/07/11-julho-feria.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "7-12":[{
      id:"s-joao-gualberto",
      t:"S. João Gualberto, abade",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 45,1-6 • Mt 5,43-48",
      l:"/2025/07/12-julho-s-joao-gualberto-abade.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.ABBATIS, evangelhoProprio: true }
  }, {
      id:"ss-nabor-felix",
      t:"Ss. Nabor e Félix, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Salus autem justorum... Hb 10,32-38 • Lc 12,1-8",
      l:"/2025/07/ss-nabor-e-felix-martires-sl-33.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "7-13":[{
      id:"santo-anacleto",
      t:"S. Anacleto, papa e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2025/07/s-anacleto-papa-e-martir-jo-21-si.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "7-14":[{
      id:"s-boaventura",
      t:"S. Boaventura, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2025/07/s-boaventura-bispo-confessor-e-doutor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT }
  }],
  "7-15":[{
      id:"santo-henrique-imperador",
      t:"S. Henrique, imperador e confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2025/07/15-julho-santo-henrique-imperador-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }, 
  }, {
      id:"inacio-azevedo-companheiros",
      t:"S. Inácio de Azevedo e Companheiros, mártires",
      rito:RITO.LOCAL, prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Sl 78. Intret in conspéctu tuo... Sb 3,1-8 • Lc 21,9-19",
      l:"/2025/07/15-julho-bem-aventurados-inacio-de.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_1 }
  }],
  "7-16":[{
      id:"nossa-senhora-do-carmo",
      t:"Nossa Senhora do Carmo",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 44. Gaudeamus omnes in Domino... Eclo 24,23-31 • Lc 11,27-28",
      l:"/2025/07/16-julho-festa-de-nossa-senhora-do-carmo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "7-17":[{
      id:"santo-aleixo",
      t:"S. Aleixo, confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... 1 Tm 6,11-12 • Mt 19,27-29",
      l:"/2025/07/17-julho-santo-aleixo-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "7-18":[{
      id:"s-camilo-de-lellis",
      t:"S. Camilo de Léllis, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Jo 15. Majorem hac dilectionem nemo habet... 1 Jo 3,13-18 • Jo 15,12-16",
      l:"/2025/07/18-julho-s-camilo-de-lellis-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"santa-sinforosa-sete-filhos",
      t:"S. Sinforosa e seus sete filhos, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 78. Intret in conspéctu tuo... Hb 11,33-39 • Lc 12,1-8",
      l:"/2026/07/18-julho-s-sinforosa-e-seus-sete-filhos.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "7-19":[{
      id:"s-vicente-de-paulo",
      t:"S. Vicente de Paulo, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 91. Justus ut palma florebit... 1 Co 4,9-14 • Lc 12,32-34",
      l:"/2025/07/19-julho-s-vicente-de-paulo-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "7-20":[{
      id:"s-jeronimo-emiliani",
      t:"S. Jerônimo Emiliani, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Is 58,7-11 • Mt 19,13-21",
      l:"/2026/07/20-julho-s-jeronimo-emiliani-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"santa-margarida-antioquia",
      t:"S. Margarida, virgem e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 118. Me exspectaverunt peccatores... Eclo 51,1-8; 12 • Mt 13,44-52",
      l:"/2026/07/20-julho-s-margarida-virgem-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_MART }
  }],
  "7-21":[{
      id:"santa-praxedes",
      t:"S. Práxedes, virgem",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 118. Loquebar de testimoniis tuis... 1 Co 7,25-34 • Mt 13,44-52",
      l:"/2025/07/21-julho-s-praxedes-virgem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "7-22":[{
      id:"santa-maria-madalena",
      t:"S. Maria Madalena, penitente",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 118. Me exspectaverunt peccatores ut perderent me... Ct 3,2-5; 8,6-7 • Lc 7,36-50",
      l:"/2025/07/s-maria-madalena-penitente.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "7-23":[{
      id:"s-apolinario",
      t:"S. Apolinário, bispo e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Dn 3. Sacerdotes Dei benedicite Dominum... 1 Pd 5,1-11 • Lc 22,24-30",
      l:"/2025/07/s-apolinario-bispo-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"s-liborio",
      t:"S. Libório, bispo e confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Eclo 45. Statuit ei Dominus testamentum pacis... Eclo 44,16-27; 45,3-20 • Mt 25,14-23",
      l:"/2025/07/23-julho-sao-liborio-bispo-e-confessor.html",
      p: { cor: COR.BRANCA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT }
  }],
  "7-24":[{
      id:"vigilia-s-tiago-maior",
      t:"Vigília de S. Tiago Maior, apóstolo",
      rito:null, prec:PREC.VIGILIA_COMUM,
      s:"Sl 51. Ego autem sicut oliva fructifera in domo Domini... 1 Co 4,9-14 • Jo 15,12-16",
      l:"/2025/07/24-julho-vigilia-de-s-tiago-apostolo.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: "Missa da Vigília" }
  }, {
      id:"santa-cristina",
      t:"S. Cristina, virgem e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 118. Me exspectaverunt peccatores ut perderent me... Eclo 51,1-8; 12 • Mt 13,44-52",
      l:"/2025/07/24-julho-santa-cristina-virgem-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_MART }
  }],
  "7-25":[{
      id:"s-tiago-maior",
      t:"S. Tiago Maior, apóstolo",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 138. Mihi autem nimis honorati sunt amici tui Deus... 1 Co 4,9-15 • Mt 20,20-23",
      l:"/2025/07/25-julho-s-tiago-maior-apostolo.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }, {
      id:"s-cristovao",
      t:"S. Cristóvão, mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 20. In virtute tua Domine lætabitur justus... Tg 1,12-18 • Mt 16,24-27",
      l:"/2025/07/25-julho-s-cristovao-martir.html",
      p: { cor: COR.VERMELHA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1 }
  }],
  "7-26":[{
      id:"santa-ana",
      t:"S. Ana, mãe da Santíssima Virgem Maria",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 44. Gaudeamus omnes in Domino... Pr 31,10-31 • Mt 13,44-52",
      l:"/2025/07/26-julho-s-ana-mae-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "7-27":[{
      id:"s-pantaleao",
      t:"S. Pantaleão, mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 20. In virtute tua Domine lætabitur justus... 2 Tm 2,8-10; 3,10-12 • Mt 10,26-32",
      l:"/2025/07/27-julho-s-pantaleao-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_4 }
  }],
"7-28": [{
      id:"ss-nazario-celso-vitor-inocencio",
      t:"Ss. Nazário e Celso, Mm., S. Vítor I, Papa e M., e S. Inocêncio I, Papa e Conf.",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 78. Intret in conspectu tuo Domine... Sb 10,17-20 • Lc 21,9-19",
      l:"/2025/07/28-julho-ss-nazario-e-celso-martires-s.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "7-29":[{
      id:"santa-marta",
      t:"S. Marta, virgem",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 44. Dilexisti justitiam et odisti iniquitatem... 2 Co 10,17-18; 11,1-2 • Lc 10,38-42",
      l:"/2025/07/29-julho-s-marta-virgem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"ss-felix-ii-simplicio-faustino-beatriz",
      t:"Ss. Félix II, Simplício, Faustino e Beatriz, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Eclo 44. Sapientiam sanctorum... Sb 5,16-20 • Lc 6,17-23",
      l:"/2026/07/29-julho-santos-felix-ii-simplicio.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_2 }
  }],
  "7-30":[{
      id:"ss-abdon-sennen",
      t:"Ss. Abdon e Sennen, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 78. Intret in conspectu tuo Domine... 2 Co 6,4-10 • Mt 5,1-12",
      l:"/2025/07/30-julho-ss-abdao-e-senen-martires.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "7-31":[{
      id:"santo-inacio-loyola",
      t:"S. Inácio de Loyola, confessor",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Fp 2. In nomine Jesu omne genu flectatur... 2 Tm 2,8-10; 3,10-12 • Lc 10,1-9",
      l:"/2025/07/31-julho-s-inacio-de-loiola-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],

  // =========================================================
  // MÊS DE AGOSTO
  // =========================================================
  "8-1": [{
      id:"s-pedro-acorrentado",
      t:"S. Pedro Acorrentado",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"At 12. Nunc scio vere, quia misit Dominus Angelum suum... At 12,1-11 • Mt 16,13-19",
      l:"/2025/08/01-ago-s-pedro-apostolo-as-correntes.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }, {
      t:"S. Paulo Apóstolo",
      isPedroPaulo:true,
      rito:null, prec:PREC.COMEMORACAO_FIXA,
      s:"Comemoração especial",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.APOSTOLOS, comum: "Comemoração especial" }
  }, {
      id:"santos-macabeus",
      t:"Santos Macabeus, mártires",
      rito:null, prec:PREC.COMEMORACAO_FIXA,
      s:"Sl 33. Clamavérunt justi, et Dóminus exaudívit eos... Hb 11,33-39 • Mt 10,16-22",
      l:"/2026/08/01-ago-os-sete-irmaos-macabeus.html",
      p: { cor: COR.VERMELHA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "8-2": [{
      id:"santo-afonso-ligorio",
      t:"S. Afonso Maria de Ligório, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Lc 4. Spiritus Domini super me... 2 Tm 4,1-8 • Lc 10,1-9",
      l:"/2025/08/02-ago-s-afonso-maria-de-ligorio-bispo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"s-estevao-i-papa",
      t:"S. Estêvão I, papa e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2026/08/02-ago-s-estevao-i-papa-e-martir-rocha.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "8-3": [{
      id:"invencao-reliquias-santo-estevao",
      t:"Invenção (encontro das relíquias) de S. Estêvão, protomártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 118. Sederunt principes... At 6,8-10; 7,54-59 • Mt 23,34-39",
      l:"/2026/07/03-ago-invencao-das-reliquias-de-santo.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "8-4": [{
      id:"santo-domingos",
      t:"S. Domingos, confessor",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 36. Os justi meditabitur sapientiam... 2 Tm 4,1-8 • Lc 12,35-40",
      l:"/2025/08/04-ago-s-domingos-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "8-5": [{
      id:"dedicacao-santa-maria-maior",
      t:"Dedicação da Basílica de S. Maria Maior (Nossa Senhora das Neves)",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sedul. Salve, sancta parens... Eclo 24,14-16 • Lc 11,27-28",
      l:"/2025/08/05-ago-dedicacao-de-n-senhora-das-neves.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "8-6": [{
      id:"transfiguracao-do-senhor",
      t:"Transfiguração de Nosso Senhor Jesus Cristo",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 96. Illuxerunt coruscationes tuæ... 2 Pd 1,16-19 • Mt 17,1-9",
      l:"/2025/08/06-ago-transfiguracao-de-nosso-senhor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, comum: COMUM.PROPRIA }
  }, {
      id:"ss-xisto-ii-felicissimo-agapito",
      t:"Ss. Xisto II, papa, Felicíssimo e Agapito, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Eclo 44. Sapientiam sanctorum... Sb 5,16-20 • Lc 6,17-23",
      l:"/2025/08/06-ago-ss-xisto-ii-papa-felicissimo-e_0900200832.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_2 }
  }],
  "8-7": [{
      id:"s-caetano",
      t:"S. Caetano, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Mt 6,24-33",
      l:"/2025/08/07-ago-s-caetano-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"s-donato",
      t:"S. Donato, bispo e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Dn 3. Sacerdótes Dei... Tg 1, 2-12 • Mc 13, 33-37",
      l:"/2025/08/07-ago-s-donato-bispo-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "8-8": [{
      id:"ss-ciriaco-largo-esmaragdo",
      t:"Ss. Ciríaco, Largo e Esmaragdo, mártires",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 33. Timete Dominum, omnes sancti ejus... 1 Ts 2,13-16 • Mc 16,15-18",
      l:"/2025/08/08-ago-ss-ciriaco-largo-e-esmaragdo.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "8-9": [{
      id:"s-joao-maria-vianney",
      t:"S. João Maria Vianney, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2025/08/09-ago-s-joao-maria-vianney-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }, {
      id:"vigilia-s-lourenco",
      t:"Vigília de S. Lourenço",
      rito:null, prec:PREC.VIGILIA_COMUM,
      s:"Sl 111. Dispersit, dedit pauperibus... Eclo 51,1-8; 12 • Mt 16,24-27",
      l:"/2026/08/9-agosto-vigilia-de-sao-lourenco-martir.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"s-romao-martir",
      t:"S. Romão, mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 63. Lætabitur justus in Domino... 2 Tm 2,8-10; 3,10-12 • Mt 10,26-32",
      l:"/2025/08/9-ago-s.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_4 }
  }],
  "8-10":[{
      id:"s-lourenco-martir",
      t:"S. Lourenço, mártir (com Oitava Simples)",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 95. Confessio et pulchritudo in conspectu ejus... 2 Co 9,6-10 • Jo 12,24-26",
      l:"/2025/08/10-ago-s-lourenco-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "8-11":[{
      id:"ss-tiburcio-susana",
      t:"Ss. Tibúrcio e Susana, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Salus autem justorum a Domino... Hb 10,32-38 • Lc 12,1-8",
      l:"/2025/08/11-ago-ss-tiburcio-e-susana-martires.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "8-12":[{
      id:"santa-clara",
      t:"S. Clara, virgem",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 44. Dilexisti justitiam, et odisti iniquitatem... 2 Co 10,17-18; 11,1-2 • Mt 25,1-13",
      l:"/2025/08/12-ago-s-clara-virgem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_1 }
  }],
  "8-13":[{
      id:"ss-hipolito-cassiano",
      t:"Ss. Hipólito e Cassiano, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Salus autem justorum a Domino... Hb 10,32-38 • Lc 12,1-8",
      l:"/2025/08/13-ago-ss-hipolito-e-cassiano-martires.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
"8-14":[{
      id:"vigilia-assuncao",
      t:"Vigília da Assunção da Santíssima Virgem Maria",
      rito:RITO.SEMIDUPLEX, prec:PREC.VIGILIA_MAIOR,
      s:"Sl 44. Vultum tuum deprecabuntur omnes divites plebis... Eclo 24,23-31 • Lc 11,27-28",
      l:"/2025/08/14-ago-vigilia-de-nossa-senhora-da.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
    }, {
      id:"s-eusebio-confessor",
      t:"S. Eusébio, confessor",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Os justi meditábitur sapiéntiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2026/08/14-ago-sao-eusebio-confessor-coragem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }],
  "8-15":[{
      id:"assuncao-nossa-senhora",
      t:"Assunção da Bem-Aventurada Virgem Maria (com Oitava)",
      rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE,
      s:"Ap 12. Signum magnum apparuit in cælo... Jt 13,22-25; 15,10 • Lc 1,41-50",
      l:"/2025/08/15-ago-assuncao-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "8-16":[{
      id:"s-joaquim",
      t:"S. Joaquim, pai da Santíssima Virgem Maria",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 111. Dispersit, dedit pauperibus... Eclo 31,8-11 • Mt 1,1-16",
      l:"/2025/08/16-ago-s-joaquim-confessor-pai-de-nossa.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }, {
      id:"assuncao-nossa-senhora",
      t:"Na Oitava da Assunção de Nossa Senhora",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Ap 12. Signum magnum apparuit in cælo... Jt 13,22-25; 15,10 • Lc 1,41-50",
      l:"/2025/08/15-ago-assuncao-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: "da Festa" }
  }, {
      id:"s-roque-confessor",
      t:"S. Roque, confessor",
      rito:RITO.LOCAL, prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Sl 91. Justus ut palma florébit... 1 Co 4,9-14 • Lc 12,35-40",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.BVM, comum: COMUM.CONF_NPON_2 }
  }],
  "8-17":[{
      id:"s-jacinto-confessor",
      t:"S. Jacinto, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2025/08/17-agosto-sao-jacinto-confessor-tocha.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.CONF_NPON }
  }, {
      id:"oitava-s-lourenco",
      t:"Oitava de S. Lourenço",
      rito:RITO.SIMPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Sl 16. Probásti, Dómine, cor meum... 2 Co 9,6-10 • Jo 12,24-26",
      l:"/2026/08/17-agosto-oitava-de-sao-lourenco.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: "da Festa" }
  }, {
      id:"assuncao-nossa-senhora",
      t:"Na Oitava da Assunção de Nossa Senhora",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Ap 12. Signum magnum apparuit in cælo... Jt 13,22-25; 15,10 • Lc 1,41-50",
      l:"/2025/08/15-ago-assuncao-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: false, credo: false, prefacio: PREF.BVM, comum: "da Festa" }
  }],
  "8-18":[{
      id:"assuncao-nossa-senhora",
      t:"Na Oitava da Assunção de Nossa Senhora",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Ap 12. Signum magnum apparuit in cælo... Jt 13,22-25; 15,10 • Lc 1,41-50",
      l:"/2025/08/15-ago-assuncao-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: "da Festa" }
  }, {
      id:"santo-agapito-martir",
      t:"S. Agapito, mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 20. Lætabitur justus... 2 Tm 2,8-10; 3,10-12 • Mt 10,26-32",
      l:"/2026/08/18-agosto-santo-agapito-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1 }
  }],
  "8-19":[{
      id:"s-joao-eudes",
      t:"S. João Eudes, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Mt 11,25-30",
      l:"/2025/08/19-ago-s-joao-eudes-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }, {
      id:"assuncao-nossa-senhora",
      t:"Na Oitava da Assunção de Nossa Senhora",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Ap 12. Signum magnum apparuit in cælo... Jt 13,22-25; 15,10 • Lc 1,41-50",
      l:"/2025/08/15-ago-assuncao-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: false, credo: false, prefacio: PREF.BVM, comum: "da Festa" }
  }],
  "8-20":[{
      id:"s-bernardo-claraval",
      t:"S. Bernardo, abade e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... Eclo 39,6-14 • Mt 5,13-19",
      l:"/2025/08/20-ago-s-bernardo-confessor-e-doutor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.DOCT }
  }, {
      id:"assuncao-nossa-senhora",
      t:"Na Oitava da Assunção de Nossa Senhora",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Ap 12. Signum magnum apparuit in cælo... Jt 13,22-25; 15,10 • Lc 1,41-50",
      l:"/2025/08/15-ago-assuncao-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: false, credo: false, prefacio: PREF.BVM, comum: "da Festa" }
  }],
  "8-21":[{
      id:"santa-joana-francisca-chantal",
      t:"S. Joana Francisca de Chantal, viúva",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 118. Cognovi, Domine, quia æquitas judicia tua... Pr 31,10-31 • Mt 13,44-52",
      l:"/2025/08/21-ago-s-joana-francisca-de-chantal.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }, {
      id:"assuncao-nossa-senhora",
      t:"Na Oitava da Assunção de Nossa Senhora",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Ap 12. Signum magnum apparuit in cælo... Jt 13,22-25; 15,10 • Lc 1,41-50",
      l:"/2025/08/15-ago-assuncao-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: false, credo: false, prefacio: PREF.BVM, comum: "da Festa" }
  }],
  "8-22":[{
      id:"imaculado-coracao-maria",
      t:"Imaculado Coração de Maria",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Hb 4. Adeamus cum fiducia ad thronum gratiæ... Eclo 24,17-21 • Jo 19,25-27",
      l:"/2025/08/22-ago-imaculado-coracao-de-maria.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }, {
      id:"assuncao-nossa-senhora",
      t:"Oitava da Assunção de Nossa Senhora",
      rito:RITO.SIMPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Ap 12. Signum magnum apparuit in cælo... Jt 13,22-25; 15,10 • Lc 1,41-50",
      l:"/2025/08/15-ago-assuncao-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.BVM, comum: "da Festa" }
  }, {
      id:"ss-timoteo-hipolito-sinforiano",
      t:"Ss. Timóteo, Hipólito e Sinforiano, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Salus autem justorum a Domino... Hb 10,32-38 • Lc 12,1-8",
      l:"/2025/08/22-agosto-ss-timoteo-hipolito-e.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "8-23":[{
      id:"s-filipe-benicio",
      t:"S. Filipe Benício, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 91. Justus ut palma florebit... 1 Co 4,9-14 • Lc 12,32-34",
      l:"/2025/08/23-ago-s-filipe-benicio-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"vigilia-s-bartolomeu",
      t:"Vigília de S. Bartolomeu, apóstolo",
      rito:null, prec:PREC.VIGILIA_COMUM,
      s:"Sl 51. Ego autem sicut oliva... Eclo 44,25-27; 45,2-4; 6-9 • Jo 15,12-16",
      l:"/2026/08/23-de-agosto-vigilia-de-sao-bartolomeu.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: "Missa da Vigília" }
  }],
  "8-24":[{
      id:"s-bartolomeu-apostolo",
      t:"S. Bartolomeu, apóstolo",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 138. Mihi autem nimis honorati sunt amici tui, Deus... 1 Co 12,27-31 • Lc 6,12-19",
      l:"/2025/08/24-ago-s-bartolomeu-apostolo.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "8-25":[{
      id:"s-luis-ix-rei",
      t:"S. Luís IX, rei e confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Sb 10,10-14 • Lc 19,12-26",
      l:"/2025/08/25-ago-s-luis-rei-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "8-26":[{
      id:"s-zeferino",
      t:"S. Zeferino, papa e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si diligis me, Simon Petre, pasce agnos meos... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2025/08/26-ago-sao-zeferino-papa-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "8-27":[{
      id:"s-jose-calasanz",
      t:"S. José de Calasanz, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 33. Venite, filii, audite me... Sb 10,10-14 • Mt 18,1-5",
      l:"/2025/08/27-ago-s-jose-de-calasanz-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "8-28":[{
      id:"santo-agostinho-hipona",
      t:"S. Agostinho, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2025/08/28-ago-s-agostinho-bispo-confessor-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT }
  }, {
      id:"s-hermes-martir",
      t:"S. Hermes, mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 63. Lætabitur justus in Domino... Sb 10,10-14 • Lc 14,26-33",
      l:"/2026/08/28-agosto-s.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1 }
  }],
  "8-29":[{
      id:"decapitacao-sao-joao-batista",
      t:"Decapitação de S. João Batista",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 118. Loquebar de testimoniis tuis in conspectu regum... Jr 1,17-19 • Mc 6,17-29",
      l:"/2025/08/29-ago-degola-de-s-joao-batista.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"santa-sabina",
      t:"Santa Sabina, mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 118. Me exspectaverunt peccatores... Eclo 51,1-8; 51,12 • Mt 13,44-52",
      l:"/2026/08/29-agosto-santa-sabina-martir-perola.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.NON_VIRG }
  }],
"8-30":[{
      id:"santa-rosa-lima",
      t:"S. Rosa de Lima, virgem",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 44. Dilexisti justitiam, et odisti iniquitatem... 2 Co 10,17-18; 11,1-2 • Mt 25,1-13",
      l:"/2025/08/30-de-ago-santa-rosa-de-lima-virgem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_1 }
  }, {
      id:"ss-felix-adaucto",
      t:"Santos Félix e Adaucto, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Eclo 44. Sapiéntiam Sanctórum narrent pópuli... Sb 10,17-20 • Lc 10,16-20",
      l:"/2026/08/30-agosto-santos-felix-e-adaucto.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: "Missa Própria" }
  }],
  "8-31":[{
      id:"s-raimundo-nonato",
      t:"S. Raimundo Nonato, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2026/08/3108-s-raimundo-nonato-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }],

  // =========================================================
  // MÊS DE SETEMBRO
  // =========================================================
  "9-1": [{
      id:"s-egidio-abade",
      t:"S. Egídio, abade",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 45,1-6 • Mt 19,27-29",
      l:"/2026/09/01-setembro-santo-egidio-abade-santa.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.ABBATIS }
  }, {
      id:"doze-santos-irmaos-martires",
      t:"Os Doze Santos Irmãos, Mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 33. Clamaverunt justi... Rm 8,18-23 • Lc 21,9-19",
      l:"/2026/08/1-setembro-os-doze-santos-irmaos.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "9-2": [{
      id:"s-estevao-rei-hungria",
      t:"S. Estêvão, rei e confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 19,12-26",
      l:"/2025/09/02-set-s-estevao-rei-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }],
"9-3": [{
      id:"s-pio-x",
      t:"S. Pio X, papa e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 88. Extuli electum de populo... 1 Ts 2,2-8 • Jo 21,15-17",
      l:"/2025/09/03-set-s-pio-x-papa-e-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: "Missa Própria" }
  }],
  "9-5": [{
      id:"s-lourenco-justiniano",
      t:"S. Lourenço Justiniano, bispo e confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Eclo 45. Statuit ei Dominus testamentum pacis... Eclo 44,16-27; 45,3-20 • Mt 25,14-23",
      l:"/2025/09/05-ago-s-lourenco-justiniani-bispo-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT }
  }],
  "9-8": [{
      id:"natividade-nossa-senhora",
      t:"Natividade da B. V. Maria (com Oitava Simples)",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sedul. Salve, sancta parens... Pr 8,22-35 • Mt 1,1-16",
      l:"/2025/09/08-set-natividade-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }, {
      id:"s-adriano-martir",
      t:"S. Adriano, mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 20. In virtúte tua... 2 Tm 2,8-10; 3,10-12 • Mt 10,26-32",
      l:"/2026/09/8-setembro-sao-adriano-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1 }
  }],
  "9-9": [{
      id:"s-pedro-claver",
      t:"S. Pedro Claver, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditábitur sapiéntiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2025/09/09-de-setembro-s-pedro-claver-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON_1 }
  }, {
      id:"s-gorgonio",
      t:"S. Gorgônio, mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 63. Lætábitur justus in Dómino... 2 Tm 2,8-10; 3,10-12 • Mt 10,26-32",
      l:"/2026/09/9-setembro-sao-gorgonio-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1 }
  }],
  "9-10":[{
      id:"s-nicolau-tolentino",
      t:"S. Nicolau de Tolentino, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 91. Justus ut palma florebit... 1 Co 4,9-14 • Lc 12,32-34",
      l:"/2025/09/10-de-setembro-sao-nicolau-de-tolentino.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }],
  "9-11":[{
      id:"ss-proto-jacinto",
      t:"Ss. Proto e Jacinto, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Salus autem justorum a Domino... Rm 8,18-23 • Lc 21,9-19",
      l:"/2025/09/11-set-ss-proto-e-jacinto-martires.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "9-12":[{
      id:"santissimo-nome-maria",
      t:"Santíssimo Nome de Maria",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 44. Vultum tuum deprecabuntur omnes divites plebis... Eclo 24,23-31 • Lc 1,26-38",
      l:"/2025/09/12-set-o-santissimo-nome-de-maria.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "9-14":[{
      id:"exaltacao-santa-cruz",
      t:"Exaltação da Santa Cruz",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_SENHOR_DUPLEX_MAJ,
      s:"Gl 6. Nos autem gloriari oportet in cruce... Fl 2,5-11 • Jo 12,31-36",
      l:"/2025/09/14-set-exaltacao-da-santa-cruz.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.CRUZ, comum: COMUM.PROPRIA }
  }],
"9-15":[{
      id:"sete-dores-nossa-senhora",
      t:"As Sete Dores de Nossa Senhora",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Jo 19. Stabant juxta crucem Jesu... Jt 13,22-25 • Jo 19,25-27",
      l:"/2025/09/15-set-as-sete-dores-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.STABAT, prefacio: PREF.BVM, comum: COMUM.PROPRIA, observacao: "BVM na Transfixão" }
  }, {
      id:"natividade-nossa-senhora",
      t:"Dia da Oitava da Natividade de Nossa Senhora",
      isOitava: true,
      rito:RITO.DUPLEX_MAJ, prec:PREC.DIA_OITAVA_COMUM,
      s:"Sedul. Salve, sancta parens... Pr 8,22-35 • Mt 1,1-16",
      l:"/2025/09/08-set-natividade-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: "da Festa" }
  }, {
      id:"s-nicomedes",
      t:"S. Nicomedes, mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 20. In virtúte tua... 2 Tm 2,8-10; 3,10-12 • Mt 10,26-32",
      l:"/2026/09/15-set-sao-nicomedes-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1 }
  }],
"9-16":[{
      id:"ss-cornelio-cipriano",
      t:"Ss. Cornélio e Cipriano, mártires",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 78. Intret in conspectu tuo... Sb 3,1-8 • Lc 21,9-19",
      l:"/2025/09/16-set-s-cornelio-papa-e-s-cipriano.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_PONT }
  }, {
      id:"santas-eufemia-lucia-geminiano",
      t:"Santas Eufêmia, Lúcia e S. Geminiano, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 78. Intret in conspéctu tuo... Sb 3,1-8 • Lc 6,17-23",
      l:"/2026/09/16-set-sta-eufemia-lucia-e-geminiano.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_1 }
  }],
  "9-17":[{
      id:"estigmas-s-francisco",
      t:"Impressão dos Estigmas de S. Francisco de Assis",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Gl 6. Mihi autem absit gloriari... Gl 6,14-18 • Mt 24,42-47",
      l:"/2025/09/17-set-impressao-dos-estigmas-de-s.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "9-18":[{
      id:"s-jose-cupertino",
      t:"S. José de Cupertino, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 1. Dilectio Dei honorabilis sapientia... 1 Co 13,1-8 • Mt 22,1-14",
      l:"/2025/09/18-set-s-jose-de-cupertino-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "9-19":[{
      id:"s-januario-companheiros",
      t:"S. Januário, bispo e companheiros, mártires",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Salus autem justorum a Domino... Hb 10,32-38 • Mt 24,3-13",
      l:"/2025/09/19-set-s-januario-bispo-e-seus.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }, {
      id:"n-sra-la-salette",
      t:"Nossa Senhora de La Salette",
      rito:RITO.LOCAL, prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Jr 18. Recordáre, Virgo Mater... 2 Co 1,3-5 • Jo 19,25-27",
      l:"/2025/09/19-set-nossa-senhora-de-la-salette.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: "Missa Própria", observacao: "BVM na Aparição" }
  }],
  "9-20":[{
      id:"s-eustaquio-companheiros",
      t:"Ss. Eustáquio e companheiros, mártires",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 44. Sapientiam sanctorum... Sb 5,16-20 • Lc 6,17-23",
      l:"/2025/09/20-set-s-eustaquio-e-companheiros.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_2 }
  }, {
      id:"s-mateus-apostolo-evangelista",
      t:"Vigília de S. Mateus, apóstolo e evang.",
      rito:null, prec:PREC.VIGILIA_COMUM,
      s:"Sl 51. Ego autem sicut oliva... Ez 1,10-14 • Mt 9,9-13",
      l:"/2025/09/21-set-s-mateus-apostolo-e-evangelista.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: "Missa da Vigília" }
  }],
  "9-21":[{
      id:"s-mateus-apostolo-evangelista",
      t:"S. Mateus, apóstolo e evangelista",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 138. Mihi autem nimis honorati sunt amici tui, Deus... Ez 1,10-14 • Mt 9,9-13",
      l:"/2025/09/21-set-s-mateus-apostolo-e-evangelista.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "9-22":[{
      id:"s-tomas-vilanova",
      t:"S. Tomás de Vilanova, bispo e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 45. Statuit ei Dominus testamentum pacis... Eclo 44,16-27; 45,3-20 • Mt 25,14-23",
      l:"/2025/09/22-set-s-tomas-de-vilanova-bispo-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT }
  }, {
      id:"s-mauricio-companheiros",
      t:"S. Maurício e companheiros, mártires",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 78. Intret in conspectu tuo... Sb 10,17-20 • Lc 21,9-19",
      l:"/2025/09/22-set-s-mauricio-e-companheiros.html",
      p: { cor: COR.VERMELHA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "9-23":[{
      id:"s-lino-papa",
      t:"S. Lino, papa e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Jo 21. Si diligis me, Simon Petre, pasce agnos meos... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2025/09/23-set-s-lino-papa-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }, {
      id:"santa-tecla",
      t:"Santa Tecla, virgem e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 118. Loquébar de testimóniis tuis... Eclo 51,1-8; 51,12 • Mt 25,1-13",
      l:"/2025/09/23-set-s-tecla-virgem-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_MART_1 }
  }],
  "9-24":[{
      id:"nossa-senhora-das-merces",
      t:"Nossa Senhora das Mercês",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sedul. Salve, sancta parens... Eclo 24,14-16 • Lc 11,27-28",
      l:"/2026/09/nossa-senhora-das-merces-libertadora_0503426170.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "9-26":[{
      id:"ss-cipriano-justina",
      t:"Ss. Cipriano e Justina, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Salus autem justorum a Domino... Hb 10,32-38 • Mt 10,28-33",
      l:"/2026/09/santos-cipriano-e-justina-martires.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "9-27":[{
      id:"ss-cosme-damiao",
      t:"Ss. Cosme e Damião, mártires",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Eclo 44. Sapientiam sanctorum narrant populi... Sb 5,16-20 • Lc 6,17-23",
      l:"/2025/09/27-set-ss-cosme-e-damiao-martires.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "9-28":[{
      id:"s-venceslau",
      t:"S. Venceslau, duque e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 20. In virtute tua, Domine, lætabitur justus... Sb 10,10-14 • Mt 10,34-39",
      l:"/2026/09/28-set-s-venceslau-martir_0351859393.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "9-29":[{
      id:"dedicacao-s-miguel-arcanjo",
      // [LOCKED-RITO] A Dedicação de S. Miguel é I Classe (Duplex I. cl.) no rito pré-1954. NÃO REBAIXAR.
      t:"Dedicação de S. Miguel Arcanjo",
      rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE,
      s:"Sl 102. Benedicite Dominum, omnes Angeli ejus... Ap 1,1-5 • Mt 18,1-10",
      l:"/2026/09/29-set-dedicacao-de-s-miguel-arcanjo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "9-30":[{
      id:"s-jeronimo",
      t:"S. Jerônimo, presbítero, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2026/09/30-set-s-jeronimo-presbitero-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT }
  }],

  // =========================================================
  // MÊS DE OUTUBRO
  // =========================================================
  "10-1": [{
      id:"s-remigio",
      t:"S. Remígio, bispo e confessor",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Eclo 45. Statuit ei Dominus testamentum pacis... Eclo 44,16-27; 45,3-20 • Lc 12,35-40",
      l:"/2026/10/01-out-s-remigio-bispo-e-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT }
  }, {
      id: "nossa-senhora-medianeira-outubro",
      t: "Nossa Senhora Medianeira de todas as Graças",
      rito: RITO.LOCAL, prec: PREC.PRO_ALIQUIBUS_LOCIS,
      s: "Hb 4. Adeámus cum fidúcia ad thronum grátiæ... Is 55,1-5 • Jo 19,25-27",
      l: "/2026/10/nossa-senhora-medianeira-de-todas-as.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "10-2": [{
      id:"santos-anjos-guarda",
      t:"Santos Anjos da Guarda",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 102. Benedicite Dominum omnes Angeli ejus... Ex 23,20-23 • Mt 18,1-10",
      l:"/2026/10/02-out-os-santos-anjos-da-guarda.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "10-3": [{
      id:"santa-teresa-menino-jesus",
      t:"S. Teresa do Menino Jesus, virgem",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 44. Vultum tuum deprecabuntur... Is 66,12-14 • Mt 18,1-4",
      l:"/2026/10/santa-teresa-do-menino-jesus-virgem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "10-4": [{
      id:"s-francisco-de-assis",
      t:"S. Francisco de Assis, confessor",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Gl 6. Mihi autem absit gloriari... Gl 6,14-18 • Mt 11,25-30",
      l:"/2026/10/4-out-s-francisco-de-assis-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "10-5": [{
      id:"ss-placido-companheiros",
      t:"Ss. Plácido e companheiros, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Salus autem justorum a Domino... Hb 10,32-38 • Lc 12,1-8",
      l:"/2026/10/ss-placido-e-companheiros-martires-5-out.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "10-6": [{
      id:"s-bruno",
      t:"S. Bruno, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2026/10/06-out-s-bruno-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }],
  "10-7": [{
      id:"nossa-senhora-do-rosario",
      t:"Nossa Senhora do Rosário",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 44. Gaudeamus omnes in Domino... Pr 8,22-24; 32-35 • Lc 1,26-38",
      l:"/2026/10/07-out-nossa-senhora-do-santo-rosario.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }, {
      id:"s-marcos-papa",
      t:"S. Marcos, papa e confessor",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si diligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2026/10/7-out-sao-marcos-i-papa-e-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }, {
      id:"ss-sergio-baco-marcelo-apuleio",
      t:"Ss. Sérgio, Baco, Marcelo e Apuleio, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Eclo 44. Sapientiam sanctorum narrant populi... Sb 5,16-20 • Lc 6,17-23",
      l:"/2026/10/santos-sergio-baco-marcelo-e-apuleio.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "10-8": [{
      id:"santa-brigida",
      t:"S. Brígida, viúva",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 118. Cognovi Domine quia aequitas judicia tua... 1 Tm 5,3-10 • Mt 13,44-52",
      l:"/2026/10/08-out-s-brigida-viuva.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.NON_VIRG, orProprias: true }
  }],
  "10-9": [{
      id:"s-joao-leonardo",
      t:"S. João Leonardo, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"2 Cor 4. Inluxit in cordibus nostris... 2 Co 4,1-6; 15-18 • Lc 10,1-9",
      l:"/2026/10/09-out-s-joao-leonardi-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"ss-dionisio-rustico-eleuterio",
      t:"Ss. Dionísio, Rústico e Eleutério, mártires",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 78. Intret in conspectu tuo Domine... 2 Co 6,4-10 • Lc 12,1-8",
      l:"/2026/10/09-out-s-dionisio-bispo-s-rustico-e-s_01550483856.html",
      p: { cor: COR.VERMELHA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "10-10":[{
      id:"s-francisco-borja",
      t:"S. Francisco de Borja, confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 45,1-6 • Mt 19,27-29",
      l:"/2026/10/10-out-s-francisco-de-borgia-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }],
  "10-11":[{
      id:"maternidade-nossa-senhora",
      t:"Maternidade da Santíssima Virgem Maria",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Is 7. Ecce Virgo concipiet et pariet filium... Eclo 24,23-31 • Lc 2,43-51",
      l:"/2026/10/11-out-maternidade-de-nossa-senhora_0406438818.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "10-12":[{
      id:"nossa-senhora-aparecida",
      t:"Nossa Senhora da Conceição Aparecida",
      rito:RITO.LOCAL, prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Est 14. Recordare, Virgo Mater... Eclo 24,23-31 • Jo 2,1-11",
      l:"/2026/10/12-out-festa-de-nossa-senhora-aparecida.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "10-13":[{
      id:"s-eduardo-rei",
      t:"S. Eduardo, rei e confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2026/10/13-out-s-eduardo-rei-e-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }],
  "10-14":[{
      id:"s-calisto-i",
      t:"S. Calisto I, papa e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Jo 21. Si diligis me Simon Petre... 1 Pd 5,1-4; 10-11 • Mt 16,13-19",
      l:"/2026/10/14-out-s-calisto-i-papa-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "10-15":[{
      id:"santa-teresa-avila",
      t:"S. Teresa de Ávila, virgem",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 44. Dilexisti justitiam et odisti iniquitatem... 2 Co 10,17-18; 11,1-2 • Mt 25,1-13",
      l:"/2026/10/15-out-s-teresa-virgem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "10-16":[{
      id:"santa-edwiges",
      t:"S. Edwiges, viúva",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 118. Cognovi Domine quia aequitas judicia tua... Pr 31,10-31 • Mt 13,44-52",
      l:"/2026/10/16-out-s-hedviges-virgem.html",
      p: { cor: COR.BRANCA, orProprias: true, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.NON_VIRG }
  }],
  "10-17":[{
      id:"santa-margarida-maria-alacoque",
      t:"S. Margarida Maria Alacoque, virgem",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Cant 2. Sub umbra illius quem desideraveram... Ef 3,8-9; 14-19 • Mt 11,25-30",
      l:"/2026/10/17-out-s-margarida-maria-alacoque-virgem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "10-18":[{
      id:"s-lucas-evangelista",
      t:"S. Lucas, evangelista",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 138. Mihi autem nimis honorati sunt amici tui Deus... 2 Co 8,16-24 • Lc 10,1-9",
      l:"/2026/10/18-out-s-lucas-evangelista.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "10-19":[{
      id:"s-pedro-alcantara",
      t:"S. Pedro de Alcântara, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Fl 3,7-12 • Lc 12,32-34",
      l:"/2026/10/19-out-s-pedro-de-alcantara-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "10-20":[{
      id:"s-joao-cancio",
      t:"S. João Câncio, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 18. Miseratio hominis circa proximum suum... Tg 2,12-17 • Lc 12,35-40",
      l:"/2026/10/20-out-s-joao-cancio-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "10-21":[{
      id:"s-hilariao-abade",
      t:"S. Hilarião, abade",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2026/10/21-out-s-hilario-abade.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.ABBATIS }
  }, {
      id:"santa-ursula-companheiras",
      t:"Ss. Úrsula e companheiras, virgens e mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 118. Loquebar de testimoniis tuis... Eclo 51,1-8 • Mt 25,1-13",
      l:"/2026/10/santas-ursula-e-companheiras.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_MART_1, orProprias: true }
  }],
  "10-23": [{
      id: "s-antonio-maria-claret",
      t: "S. Antônio Maria Claret, bispo e confessor",
      rito: RITO.LOCAL, prec: PREC.PRO_ALIQUIBUS_LOCIS,
      s: "Sl 39. Annuntiavi justitiam tuam in ecclesia magna... 2 Co 5,14-20 • Lc 10,1-9",
      l: "/2025/10/23-out-s-antonio-maria-claret-bispo-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "10-24":[{
      id:"s-rafael-arcanjo",
      t:"S. Rafael Arcanjo",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 102. Benedicite Dominum omnes Angeli ejus... Tb 12,7-15 • Jo 5,1-15",
      l:"/2026/10/24-out-s-rafael-arcanjo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "10-25":[{
      id:"ss-crisanto-daria",
      t:"Ss. Crisanto e Daria, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 78. Intret in conspectu tuo Domine... 2 Co 6,4-10 • Lc 11,47-51",
      l:"/2026/10/25-out-s-crisanto-e-s-daria-martires.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "10-26":[{
      id:"s-evaristo",
      t:"S. Evaristo, papa e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2026/10/evaristo-papa-e-martir-26-out.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "10-27":[{
      id:"vigilia-ss-simao-judas",
      t:"Vigília de Ss. Simão e Judas Tadeu, apóstolos",
      rito:null, prec:PREC.VIGILIA_COMUM,
      s:"Sl 78. Intret in conspectu tuo Domine... 1 Co 4,9-14 • Jo 15,1-7",
      l:"/2026/10/27-octobris-in-vigilia-s-simao-e-s.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: "Missa da Vigília" }
  }],
  "10-28":[{
      id:"s-simao-s-judas-tadeu",
      t:"S. Simão e S. Judas Tadeu, apóstolos",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 138. Mihi autem nimis honorati sunt amici tui Deus... Ef 4,7-13 • Jo 15,17-25",
      l:"/2026/10/28-out-s-simao-e-s-judas-tadeu-apostolos.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "10-31":[{
      id:"vigilia-todos-os-santos",
      t:"Vigília de Todos os Santos",
      rito:null, prec:PREC.VIGILIA_COMUM,
      s:"Sap 3. Judicant sancti gentes et dominantur populis... Ap 5,11-14 • Lc 6,17-23",
      l:"/2026/10/31-out-vigilia-de-todos-os-santos.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],

  // =========================================================
  // MÊS DE NOVEMBRO
  // =========================================================
  "11-1": [{
      id:"todos-os-santos",
      t:"Festa de Todos os Santos (com Oitava)",
      rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE,
      s:"Liturgia. Gaudeamus omnes in Domino... Ap 7,2-12 • Mt 5,1-12",
      l:"/2026/11/01-nov-festa-de-todos-os-santos.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "11-2": [{
      id:"fieis-defuntos",
      t:"Comemoração de Todos os Fiéis Defuntos",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"4 Esd 2. Requiem æternam dona eis Domine... 1 Co 15,51-57 • Jo 5,25-29",
      l:"/2026/11/03-nov-dia-de-finados.html",
      p: { cor: COR.PRETA, gloria: false, credo: false, sequencia: SEQ.DIES_IRAE, prefacio: PREF.DEFUNTOS, comum: COMUM.PROPRIA, observacao: "3 Missas permitidas" }
  }],
  "11-3": [{
      id:"na-oitava-todos-santos-1",
      t:"Na Oitava de Todos os Santos",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Liturgia. Gaudeamus omnes in Domino... Ap 7,2-12 • Mt 5,1-12",
      l:"/2026/11/01-nov-festa-de-todos-os-santos.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: "da Festa" }
  }],
  "11-4": [{
      id:"s-carlos-borromeu",
      t:"S. Carlos Borromeu, bispo e confessor",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Eclo 45. Statuit ei Dominus testamentum pacis... Eclo 44,16-27; 45,3-20 • Mt 25,14-23",
      l:"/2026/11/04-nov-s-carlos-borromeu-bispo-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.CONF_PONT }
  }, {
      id:"oitava-todos-os-santos-4",
      t:"Na Oitava de Todos os Santos",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Ap 7. Gaudeamus omnes in Domino... Ap 7,2-12 • Mt 5,1-12",
      l:"/2026/11/01-nov-festa-de-todos-os-santos.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: "da Festa" }
  }, {
      id:"ss-vital-agricola",
      t:"Ss. Vital e Agrícola, mártires",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Eclo 44. Sapientiam sanctorum narrant populi... Hb 10,32-38 • Mt 16,24-27",
      l:"/2026/10/4-nov-santos-vital-e-agricola-martires.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N_1 }
  }],
  "11-5": [{
      id:"na-oitava-todos-santos-2",
      t:"Na Oitava de Todos os Santos",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Liturgia. Gaudeamus omnes in Domino... Ap 7,2-12 • Mt 5,1-12",
      l:"/2026/11/01-nov-festa-de-todos-os-santos.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: "da Festa" }
  }],
  "11-6": [{
      id:"na-oitava-todos-santos-3",
      t:"Na Oitava de Todos os Santos",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Liturgia. Gaudeamus omnes in Domino... Ap 7,2-12 • Mt 5,1-12",
      l:"/2026/11/01-nov-festa-de-todos-os-santos.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: "da Festa" }
  }, {
      id:"s-leonardo-limousin",
      t:"S. Leonardo de Limousin, confessor",
      rito:RITO.LOCAL, prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2026/11/06-nov-s-leonardo-de-limousin-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }],
  "11-7": [{
      id:"na-oitava-todos-santos-4",
      t:"Na Oitava de Todos os Santos",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Liturgia. Gaudeamus omnes in Domino... Ap 7,2-12 • Mt 5,1-12",
      l:"/2026/11/01-nov-festa-de-todos-os-santos.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: "da Festa" }
  }],
  "11-8": [{
      id:"oitava-todos-os-santos",
      t:"Oitava de Todos os Santos",
      isOitava:true,
      rito:RITO.DUPLEX_MAJ, prec:PREC.DIA_OITAVA_COMUM,
      s:"Liturgia. Gaudeamus omnes in Domino... Ap 7,2-12 • Mt 5,1-12",
      l:"/2026/11/01-nov-festa-de-todos-os-santos.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: "da Festa" }
  }, {
      id:"ss-quatro-coroados",
      t:"Ss. Quatro Coroados, mártires",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 78. Intret in conspectu tuo... Hb 11,33-39 • Mt 10,26-32",
      l:"/2026/11/08-nov-ss-quatro-coroados-martires.html",
      p: { cor: COR.VERMELHA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N }
  }],
  "11-9": [{
      id:"dedicacao-basilica-latrao",
      t:"Dedicação da Basílica do SSmo. Salvador (Latrão)",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Gn 28. Terribilis est locus iste... Ap 21,2-5 • Lc 19,1-10",
      l:"/2026/11/09-nov-dedicacao-da-basilica-do-ssmo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.DEDICACAO, comum: COMUM.PROPRIA }
  }, {
      id:"s-teodoro-martir",
      t:"S. Teodoro, mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 63. Lætabitur justus in Domino... 2 Tm 2,8-10; 3,10-12 • Mt 10,26-32",
      l:"/2026/11/sao-teodoro-martir-9-de-novembro.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1 }
  }],
  "11-10":[{
      id:"s-andre-avelino",
      t:"S. André Avelino, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 31,8-11 • Lc 12,35-40",
      l:"/2026/11/10-nov-s-andre-avelino-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.CONF_NPON }
  }, {
      id: "ss-trifonio-respicio-ninfa",
      t: "Ss. Trifônio, Respício e Ninfa, mártires",
      rito: RITO.SIMPLEX, prec: PREC.FESTA_SIMPLEX,
      s: "Sl 33. Clamavérunt justi... Rm 8,18-23 • Lc 12,1-8",
      l: "/2026/11/sao-trifonio-e-companheiros-martires-10.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_N, orProprias: true }
  }],
  "11-11":[{
      id:"s-martinho-tours",
      t:"S. Martinho de Tours, bispo e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 45. Statuit ei Dominus testamentum pacis... Eclo 44,16-27; 45,3-20 • Lc 11,33-36",
      l:"/2026/11/11-nov-s-martinho-de-tours-bispo-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id: "s-menas-martir",
      t: "S. Menas, mártir",
      rito: RITO.SIMPLEX, prec: PREC.FESTA_SIMPLEX,
      s: "Sl 63. Lætábitur justus in Dómino... 2 Tm 2,8-10; 3,10-12 • Mt 10,26-32",
      l: "/2026/11/11-nov-sao-menas-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_2, orProprias: true }
  }],
  "11-12":[{
      id:"s-martinho-i-papa",
      t:"S. Martinho I, papa e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2026/11/12-nov-s-martinho-i-papa-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "11-13":[{
      id:"s-diogo",
      t:"S. Diogo, confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 91. Justus ut palma florebit... 1 Co 4,9-14 • Lc 12,32-34",
      l:"/2026/11/13-nov-s-diogo-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "11-14":[{
      id:"s-josafa",
      t:"S. Josafá, bispo e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Liturgia. Gaudeamus omnes in Domino... Hb 5,1-6 • Jo 10,11-16",
      l:"/2026/11/14-nov-s-josafa-bispo-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "11-15":[{
      id:"santo-alberto-magno",
      t:"Santo Alberto Magno, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2026/11/15-nov-s-alberto-magno-bispo-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT }
  }],
  "11-16":[{
      id:"santa-gertrudes",
      t:"Santa Gertrudes, virgem",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 44. Dilexisti justitiam... 2 Co 10,17-18; 11,1-2 • Mt 25,1-13",
      l:"/2026/11/16-nov-s-gertrudes-virgem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "11-17":[{
      id:"s-gregorio-taumaturgo",
      t:"S. Gregório Taumaturgo, bispo e confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Eclo 45. Statuit ei Dominus testamentum pacis... Eclo 44,16-27; 45,3-20 • Mc 11,22-24",
      l:"/2026/11/17-nov-s-gregorio-taumaturgo-bispo-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "11-18":[{
      id:"dedicacao-basilicas-pedro-paulo",
      t:"Dedicação das Basílicas de S. Pedro e S. Paulo",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Gn 28. Terribilis est locus iste... Ap 21,2-5 • Lc 19,1-10",
      l:"/2026/11/18-nov-dedicacao-das-basilicas-de-s.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.DEDICACAO, comum: COMUM.PROPRIA }
  }],
  "11-19":[{
      id:"santa-isabel-hungria",
      t:"Santa Isabel da Hungria, viúva",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 118. Cognovi Domine quia æquitas judicia tua... Pr 31,10-31 • Mt 13,44-52",
      l:"/2026/11/19-nov-s-isabel-da-hungria-viuva.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA },
	 }, {
      id: "s-ponciano-papa",
      t: "S. Ponciano, papa e mártir",
      rito: RITO.SIMPLEX, prec: PREC.FESTA_SIMPLEX,
      s: "Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l: "/2026/11/s-pontiano-papa-et-martyre-19-nov.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT, orProprias: true }
  }],
  "11-20":[{
      id:"s-felix-valois",
      t:"S. Félix de Valois, confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 91. Justus ut palma florebit... 1 Co 4,9-14 • Lc 12,32-34",
      l:"/2026/11/20-nov-s-felix-de-valois-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "11-21":[{
      id:"apresentacao-nossa-senhora",
      t:"Apresentação de Nossa Senhora",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Liturgia. Salve sancta parens... Eclo 24,14-16 • Lc 11,27-28",
      l:"/2026/11/21-nov-apresentacao-de-nossa-senhora.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "11-22":[{
      id:"santa-cecilia",
      t:"Santa Cecília, virgem e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 118. Loquebar de testimoniis tuis... Eclo 51,13-17 • Mt 25,1-13",
      l:"/2026/11/22-nov-s-cecilia-virgem-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "11-23":[{
      id:"s-clemente-i",
      t:"S. Clemente I, papa e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s: "Is 59. Dicit Dóminus: Sermónes mei... Fp 3,17-21; 4,1-3 • Mt 24,42-47",
      l:"/2026/11/s-clementis-i-papae-et-mart-23-nov.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id:"santa-felicidade-martir",
      t:"S. Felicidade, mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s: "Sl 118. Me exspectavérunt peccatóres... Eclo 51,1-8 • Mt 13,44-52",
      l: "/2026/11/santa-felicidade-martir-23-nov.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.NON_VIRG, orProprias: true }
  }],
  "11-24":[{
      id:"s-joao-da-cruz",
      t:"S. João da Cruz, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2026/11/24-nov-s-joao-da-cruz-confessor-e.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT }
  }, {
      id:"s-crisogono",
      t:"S. Crisógono, mártir",
      rito: RITO.SIMPLEX, prec: PREC.FESTA_SIMPLEX,
      s: "Sl 20. In virtute tua Domine lætabitur justus... Sb 10,10-14 • Mt 10,34-42",
      l: "/2026/11/chrysogono-mart-24-nov.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1, orProprias: true }
  }],
  "11-25":[{
      id:"santa-catarina-alexandria",
      t:"Santa Catarina de Alexandria, virgem e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 118. Loquebar de testimoniis tuis... Eclo 51,1-8; 12 • Mt 25,1-13",
      l:"/2026/11/25-nov-s-catarina-de-alexandria-virgem.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "11-26":[{
      id:"s-silvestre-abade",
      t:"S. Silvestre, abade",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 45,1-6 • Mt 19,27-29",
      l:"/2026/11/26-nov-s-silvestre-abade.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.ABBATIS }
  }, {
      id:"s-pedro-alexandria",
      t:"S. Pedro de Alexandria, bispo e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 10-11 • Mt 16,13-19",
      l:"/2026/11/pedro-de-alexandria-bispo-e-marter-26.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_PONT }
  }],
    "11-27": [{
      id: "nossa-senhora-medalha-milagrosa",
      t: "Nossa Senhora da Medalha Milagrosa",
      rito: RITO.LOCAL, prec: PREC.PRO_ALIQUIBUS_LOCIS,
      s: "Ap 12. Signum magnum apparuit in caelo... Ap 11,19; 12,1-10 • Jo 2,1-11",
      l: "/2026/11/27-nov-nossa-senhora-da-medalha.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "11-28": [{
      id: "santa-catarina-laboure",
      t: "S. Catarina Labouré, virgem",
      rito: RITO.LOCAL, prec: PREC.PRO_ALIQUIBUS_LOCIS,
      s: "Sl 44. Dilexisti justitiam... Eclo 51,1-8; 51,12 • Mt 25,1-13",
      l: "/2026/11/28-nov-s-catarina-laboure-virgem.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_1, orProprias: true }
  }],
  "11-29":[{
      id:"vigilia-santo-andre",
      t:"Vigília de Santo André",
      rito:null, prec:PREC.VIGILIA_COMUM,
      s:"Mt 4. Dominus secus mare Galilææ... Rm 10,10-18 • Jo 1,35-51",
      l:"/2026/11/29-nov-vigilia-de-s-andre.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }, {
      id: "s-saturnino-martir",
      t: "S. Saturnino, mártir",
      rito: RITO.SIMPLEX, prec: PREC.FESTA_SIMPLEX,
      s: "Sl 63. Lætábitur justus in Dómino... 2 Tm 2,8-10; 3,10-12 • Mt 10,26-32",
      l:"/2026/11/s-saturnino-martir-29-nov.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.MART_1_2, orProprias: true }
  }],
  "11-30":[{
      id:"santo-andre-apostolo",
      t:"Santo André, apóstolo",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Mt 4. Dominus secus mare Galilææ... Rm 10,10-18 • Mt 4,18-22",
      l:"/2026/11/30-nov-s-andre-apostolo.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],

  // =========================================================
  // MÊS DE DEZEMBRO
  // =========================================================
  "12-2": [{
      id:"santa-bibiana",
      t:"Santa Bibiana, virgem e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Sl 118. Me exspectaverunt peccatores... Eclo 51,13-17 • Mt 13,44-52",
      l:"/2026/12/02-dez-s-bibiana-virgem-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "12-3": [{
      id:"s-francisco-xavier",
      t:"S. Francisco Xavier, confessor",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Sl 118. Loquebar de testimoniis tuis... Rm 10,10-18 • Mc 16,15-18",
      l:"/2026/12/03-dez-s-francisco-xavier-confessor.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "12-4": [{
      id:"s-pedro-crisologo",
      t:"S. Pedro Crisólogo, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2024/12/liturgia-diaria-04-dez-s-pedro.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT }
  }, {
      id:"santa-barbara",
      t:"Santa Bárbara, virgem e mártir",
      prec:PREC.COMEMORACAO_FIXA,
      s:"Sl 118. Loquébar de testimóniis tuis... Eclo 51,1-8; 12 • Mt 25,1-13",
      l:"/2026/12/4-de-dezembro-santa-barbara-virgem-e.html",
      p: { cor: COR.VERMELHA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.VIRG_MART_1 }
  }],
  "12-5": [{
      id:"s-sabas-abade",
      t:"S. Sabas, abade",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Sl 36. Os justi meditabitur sapientiam... Eclo 45,1-6 • Mt 11,25-30",
      l:"/2025/12/05-dez-s-sabas-abade.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.ABBATIS }
  }],
  "12-6": [{
      id:"s-nicolau-bispo",
      t:"S. Nicolau, bispo e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 45. Statuit ei Dominus testamentum pacis... Hb 13,7-17 • Mt 25,14-23",
      l:"/2024/12/liturgia-diaria-06-dez-s-nicolau-bispo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
 "12-7": [{
      id:"santo-ambrosio",
      t:"Santo Ambrósio, bispo, confessor e doutor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... 2 Tm 4,1-8 • Mt 5,13-19",
      l:"/2024/12/liturgia-diaria-07-dez-s-ambrosio-bispo.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.COMUM, comum: COMUM.DOCT }
  }, {
      id:"vigilia-imaculada-conceicao",
      t:"Vigília da Imaculada Conceição",
      prec:PREC.VIGILIA_COMUM,
      s:"Sl 65. Veníte, audíte, et narrábo... Eclo 24,23-31 • Mt 1,1-16",
      l:"/2025/12/vigilia-da-imaculada-conceicao-7-dez.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "12-8": [{
      id:"imaculada-conceicao",
      t:"Imaculada Conceição da B.A. Virgem Maria (com Oitava)",
      rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE,
      s:"Is 61. Gaudens gaudebo in Domino... Pr 8,22-35 • Lc 1,26-28",
      l:"/2024/12/liturgia-diaria-08122024-imaculada.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "12-9": [{
      id:"imaculada-conceicao",
      t:"Na Oitava da Imaculada Conceição",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Is 61. Gaudens gaudebo in Domino... Pr 8,22-35 • Lc 1,26-28",
      l:"/2024/12/liturgia-diaria-08122024-imaculada.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: "da Festa" }
  }],
  "12-10":[{
      id:"imaculada-conceicao",
      t:"Na Oitava da Imaculada Conceição",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Is 61. Gaudens gaudebo in Domino... Pr 8,22-35 • Lc 1,26-28",
      l:"/2024/12/liturgia-diaria-08122024-imaculada.html", 
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: "da Festa" }
  }, {
      id:"s-melquiades",
      t:"S. Melquíades, papa e mártir",
      rito:RITO.SIMPLEX, prec:PREC.FESTA_SIMPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2024/12/liturgia-diaria-10-dez-s-melquiades.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.SUM_PONT }
  }],
  "12-11":[{
      id:"s-damaso-i",
      t:"S. Dâmaso I, papa e confessor",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Jo 21. Si díligis me... 1 Pd 5,1-4; 5,10-11 • Mt 16,13-19",
      l:"/2024/12/liturgia-diaria-11-dez-s-damaso-i-papa.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.SUM_PONT }
  }],
  "12-12":[{
      id:"imaculada-conceicao",
      t:"Na Oitava da Imaculada Conceição",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Is 61. Gaudens gaudebo in Domino... Pr 8,22-35 • Lc 1,26-28",
      l:"/2024/12/liturgia-diaria-08122024-imaculada.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: "da Festa" }
  }, {
      id:"n-sra-guadalupe",
      t:"Nossa Senhora de Guadalupe",
      rito:RITO.LOCAL, prec:PREC.PRO_ALIQUIBUS_LOCIS,
      s:"Ap 12. Signum magnum apparuit in cælo... Eclo 24,23-31 • Lc 1,39-47",
      l:"/2024/12/liturgia-diaria-12122024-festa-de-nossa.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "12-13":[{
      id:"santa-luzia",
      t:"Santa Luzia, virgem e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Sl 44. Dilexisti justitiam... 2 Co 10,17-18; 11,1-2 • Mt 13,44-52",
      l:"/2024/12/liturgia-diaria-13-dezembro-santa-luzia.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "12-14":[{
      id:"imaculada-conceicao",
      t:"Na Oitava da Imaculada Conceição",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM,
      s:"Is 61. Gaudens gaudebo in Domino... Pr 8,22-35 • Lc 1,26-28",
      l:"/2024/12/liturgia-diaria-08122024-imaculada.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: "da Festa" }
  }],
  "12-15":[{
      id:"imaculada-conceicao",
      t:"Oitava da Imaculada Conceição",
      isOitava:true,
      rito:RITO.DUPLEX_MAJ, prec:PREC.DIA_OITAVA_COMUM,
      s:"Is 61. Gaudens gaudebo in Domino... Pr 8,22-35 • Lc 1,26-28",
      l:"/2024/12/liturgia-diaria-08122024-imaculada.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: "da Festa" }
  }],
  "12-16":[{
      id:"s-eusebio-bispo-martir",
      t:"S. Eusébio, bispo e mártir",
      rito:RITO.SEMIDUPLEX, prec:PREC.FESTA_SEMIDUPLEX,
      s:"Dn 3. Sacerdotes Dei benedicite Dominum... 2 Co 1,3-7 • Mt 16,24-27",
      l:"/2024/12/liturgia-diaria-16122024-comemoracao-de.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: false, prefacio: PREF.COMUM, comum: COMUM.PROPRIA }
  }],
  "12-18":[{
      id:"expectacao-parto-nossa-senhora",
      t:"Expectação do Parto de Nossa Senhora",
      rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ,
      s:"Is 45. Rorate cæli desuper... Is 7,10-15 • Lc 1,26-38",
      l:"/2025/12/18-dez-expectacao-do-parto-de-nossa.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.BVM, comum: COMUM.PROPRIA }
  }],
  "12-20":[{
      id:"vigilia-s-tome",
      t:"Vigília de S. Tomé, apóstolo",
      rito:null, prec:PREC.VIGILIA_COMUM,
      s:"Sl 51. Ego autem sicut oliva... Ef 2,19-22 • Jo 14,1-7",
      l:"/2025/12/20-dez-vigilia-de-sao-tome.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, _gradual: "gradual", prefacio: PREF.COMUM, comum: "Missa da Vigília" }
  }],
  "12-21":[{
      id:"s-tome-apostolo",
      t:"S. Tomé, apóstolo",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 138. Mihi autem nimis honorati sunt amici tui Deus... Ef 2,19-22 • Jo 20,24-29",
      l:"/2024/12/liturgia-diaria-21-dez-sao-tome-apostolo.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.APOSTOLOS, comum: COMUM.PROPRIA }
  }],
  "12-24":[{
      id:"vigilia-natal",
      t:"Vigília do Natal",
      rito:RITO.SEMIDUPLEX, prec:PREC.VIGILIA_MAIOR,
      s:"Ex 16. Hodie scietis quia veniet Dominus... Rm 1,1-6 • Mt 1,18-21",
      l:"/2024/12/liturgia-diaria-24-dez-vigilia-do-natal.html",
      p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.NATAL, comum: COMUM.PROPRIA }
  }],
  "12-25":[{
      id:"natal-do-senhor",
      t:"Natal de Nosso Senhor Jesus Cristo (com Oitava)",
      rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE,
      s:"Is 9. Puer natus est nobis... Hb 1,1-12 • Jo 1,1-14",
      l:"/2025/12/25-dez-natividade-de-nosso-senhor-jesus.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal", comum: COMUM.PROPRIA, observacao: "Genuflexão no Et incarnatus est; 3 Missas permitidas" }
  }],
  "12-26":[{
      id:"santo-estevao-protomartir",
      t:"Santo Estêvão, protomártir",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 118. Sederunt principes... At 6,8-10; 7,54-59 • Mt 23,34-39",
      l:"/2025/12/26-dez-s-estevao-protomartir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal", comum: COMUM.PROPRIA }
  }, {
      id:"na-oitava-natal-1",
      t:"Na Oitava do Natal",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_3_ORDEM,
      s:"Is 9. Puer natus est nobis... Hb 1,1-12 • Jo 1,1-14",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal" }
  }],
  "12-27":[{
      id:"s-joao-apostolo-evangelista",
      t:"S. João, apóstolo e evangelista",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Eclo 15. In medio Ecclesiæ aperuit os ejus... Eclo 15,1-6 • Jo 21,19-24",
      l:"/2024/12/liturgia-diaria-27-dez-sao-joao.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal", comum: COMUM.PROPRIA }
  }, {
      id:"na-oitava-natal-2",
      t:"Na Oitava do Natal",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_3_ORDEM,
      s:"Is 9. Puer natus est nobis... Hb 1,1-12 • Jo 1,1-14",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal" }
  }],
"12-28":[{
      // [LOCKED-RITO] Cor base Roxa (na semana). Fica Vermelho e com Glória só se cair no domingo (via script dinâmico).
      id:"santos-inocentes",
      t:"Santos Inocentes, mártires",
      rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE,
      s:"Sl 8. Ex ore infantium Deus... Ap 14,1-5 • Mt 2,13-18",
      l:"/2024/12/liturgia-diaria-28-dez-os-S.s.html",
      p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.NATAL, communicantes: "natal", comum: COMUM.PROPRIA }
  }, {
      id:"na-oitava-natal-3",
      t:"Na Oitava do Natal",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_3_ORDEM,
      s:"Is 9. Puer natus est nobis... Hb 1,1-12 • Jo 1,1-14",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal" }
  }],
  "12-29":[{
      id:"s-tomas-becket",
      t:"S. Tomás Becket, bispo e mártir",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Liturgia. Gaudeamus omnes in Domino... Hb 5,1-6 • Jo 10,11-16",
      l:"/2025/12/29-dez-s-tomas-becket-bispo-e-martir.html",
      p: { cor: COR.VERMELHA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal", comum: COMUM.PROPRIA }
  }, {
      id:"na-oitava-natal-4",
      t:"Na Oitava do Natal",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_3_ORDEM,
      s:"Is 9. Puer natus est nobis... Hb 1,1-12 • Jo 1,1-14",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal" }
  }],
  "12-30":[{
      id:"oitava-natal-sexto-dia",
      t:"Na Oitava do Natal",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_3_ORDEM,
      s:"Is 9. Puer natus est nobis... Tt 3,4-7 • Lc 2,15-20",
      l:"/2025/12/30-dez-sexto-dia-da-oitava-de-natal.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal", comum: "da Oitava" }
  }],
  "12-31":[{
      id:"s-silvestre-i-papa",
      t:"S. Silvestre I, papa e confessor",
      rito:RITO.DUPLEX, prec:PREC.FESTA_DUPLEX,
      s:"Jo 21. Si díligis me... 2 Tm 4,1-8 • Lc 12,35-40",
      l:"/2024/12/liturgia-diaria-31-dez-vii-dia-da.html",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal", comum: COMUM.PROPRIA }
  }, {
      id:"na-oitava-natal-5",
      t:"Na Oitava do Natal",
      rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_3_ORDEM,
      s:"Is 9. Puer natus est nobis... Hb 1,1-12 • Jo 1,1-14",
      l:"",
      p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal" }
  }],
};


// fim const SANTOS_FIXOS = {





const SANTOS_FIXOS_ORIGINAL = JSON.parse(JSON.stringify(SANTOS_FIXOS));

let cacheDias = new Map();
let cacheDominante = new Map();
let filaTransferencia = [];
let moveis = {};

function prepararMotorLiturgico(anoParaCalcular) {
    anoState.ano = anoParaCalcular;
    Object.keys(SANTOS_FIXOS).forEach(k => { delete SANTOS_FIXOS[k]; });
    Object.keys(SANTOS_FIXOS_ORIGINAL).forEach(k => { SANTOS_FIXOS[k] = structuredClone(SANTOS_FIXOS_ORIGINAL[k]); });
    inicializarEpocas();
    cacheDias.clear(); cacheDominante.clear(); filaTransferencia = []; moveis = {};

    const dataInocentes = new Date(anoState.ano, 11, 28);
    if (SANTOS_FIXOS["12-28"]) {
        const inocentes = SANTOS_FIXOS["12-28"].find(i => i.t.includes("Inocentes"));
        if (inocentes) {
            if (dataInocentes.getDay() === 0) { inocentes.p.gloria = true; inocentes.p.cor = COR.VERMELHA; inocentes.p.credo = true; }
            else { inocentes.p.gloria = false; inocentes.p.cor = COR.ROXA; inocentes.p.credo = false; }
        }
    }

    const chavesFx = Object.keys(SANTOS_FIXOS).sort((a, b) => { const [am, ad] = a.split('-').map(Number); const [bm, bd] = b.split('-').map(Number); return am !== bm ? am - bm : ad - bd; });
    for (const key of chavesFx) {
        const itens = SANTOS_FIXOS[key], [mStr, dStr] = key.split('-');
        const mesNum = parseInt(mStr) - 1, dia = parseInt(dStr), dataObj = new Date(anoState.ano, mesNum, dia);
        if (dataObj.getDay() === 0) {
            const vigilias = itens.filter(i => i.prec === PREC.VIGILIA_COMUM);
            if (vigilias.length > 0) {
                SANTOS_FIXOS[key] = itens.filter(i => i.prec !== PREC.VIGILIA_COMUM);
                const dataSabado = new Date(anoState.ano, mesNum, dia - 1), tSabado = dataSabado.getTime();
                if (tSabado !== anoState.epochSabadoSanto && tSabado !== anoState.epochCinzas) {
                    const keySabado = `${dataSabado.getMonth() + 1}-${dataSabado.getDate()}`;
                    if (!SANTOS_FIXOS[keySabado]) SANTOS_FIXOS[keySabado] = [];
                    const vigilias_antecipadas = vigilias.map(v => ({ ...v, p: { ...v.p, observacao_antecipacao: `Antecipada do domingo ${dia}/${String(mesNum + 1).padStart(2,'0')}` } }));
                    SANTOS_FIXOS[keySabado].push(...vigilias_antecipadas);
                }
            }
        }
    }

    if (new Date(anoState.ano, 1, 29).getDate() === 29) {
        if (SANTOS_FIXOS["2-23"]) {
            const vigilias = SANTOS_FIXOS["2-23"].filter(i => i.prec === PREC.VIGILIA_COMUM);
            SANTOS_FIXOS["2-23"] = SANTOS_FIXOS["2-23"].filter(i => i.prec !== PREC.VIGILIA_COMUM);
            if (vigilias.length > 0) SANTOS_FIXOS["2-24"] = [...vigilias, ...(SANTOS_FIXOS["2-24"] || [])];
        }
        if (SANTOS_FIXOS["2-24"]) {
            const matias = SANTOS_FIXOS["2-24"].filter(i => !i.t.includes("Vigília"));
            SANTOS_FIXOS["2-24"] = SANTOS_FIXOS["2-24"].filter(i => i.t.includes("Vigília"));
            if (matias.length > 0) SANTOS_FIXOS["2-25"] = [...(SANTOS_FIXOS["2-25"] || []), ...matias];
        }
        if (SANTOS_FIXOS["2-27"]) { SANTOS_FIXOS["2-28"] = [...(SANTOS_FIXOS["2-28"] || []), ...SANTOS_FIXOS["2-27"]]; delete SANTOS_FIXOS["2-27"]; }
    }

    const dataFinados = new Date(anoState.ano, 10, 2);
    if (SANTOS_FIXOS["11-2"]) {
        const itensNov2 = SANTOS_FIXOS["11-2"], isFinados = i => i.t.includes("Defuntos") || i.t.includes("Finados");
        if (dataFinados.getDay() === 0 || itensNov2.some(i => i.prec >= PREC.FESTA_I_CLASSE)) {
            const itensFinados = itensNov2.filter(isFinados);
            SANTOS_FIXOS["11-2"] = itensNov2.filter(i => !isFinados(i));
            if (itensFinados.length > 0) {
                let diaAlvo = 3; if (new Date(anoState.ano, 10, diaAlvo).getDay() === 0) diaAlvo = 4;
                SANTOS_FIXOS[`11-${diaAlvo}`] = [...itensFinados, ...(SANTOS_FIXOS[`11-${diaAlvo}`] || [])];
            }
        }
    }

    function addM(d, obj) { const k = `${d.getMonth() + 1}-${d.getDate()}`; if (!moveis[k]) moveis[k] = []; if (!obj.tipo) obj.tipo = inferirTipo(obj); moveis[k].push(obj); }
    
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
// TODAS AS DATAS MÓVEIS
    // [LINKS PAIS] - Tabela centralizada para herança dupla (atualizar aqui ao limpar o links.js)
    const LINKS_PAIS = {
        "dom-quinquagesima": "/2025/03/liturgia-diaria-02-mar-domingo-da.html",
        "patrocinio-jose": "/2026/04/patrocinio-de-s-jose-protecao-universal.html",
        "rogacoes-seg": "/2026/05/litanias-menores-dias-de-rogacoes.html",
        "oitava-ascensao-40": "/2026/05/oitava-da-ascensao-gloria-celeste-e.html",
        "corpus-christi": "/2025/06/19-junho-festa-de-corpus-christi.html",
        "sagrado-coracao": "/2025/06/27-junho-festa-do-sagrado-coracao-de.html",
        "dom-advento-1": "/2026/11/i-domingo-do-advento.html",
        "dom-advento-2": "/2025/12/07-dez-ii-domingo-do-advento.html",
        "dom-advento-3": "/2024/12/liturgia-diaria-iii-domingo-do-advento.html",
        "dom-advento-4": "/2024/12/liturgia-diaria-22-dez.html"
    };

    addM(dP(-63),{id:"dom-septuagesima", t:"Domingo da Septuagésima", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_II_CLASSE, s:"Sl 17. Circumdederunt me gemitus mortis... 1 Co 9,24-27; 10,1-5 • Mt 20,1-16", l:"/2025/02/liturgia-diaria-16-fev-domingo-da.html", dom:true, p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.TRINDADE }});
    addM(dP(-56),{id:"dom-sexagesima", t:"Domingo da Sexagésima", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_II_CLASSE, s:"Sl 43. Exsúrge, quare obdórmis, Dómine?... 2 Co 11,19-33; 12,1-9 • Lc 8,4-15", l:"/2025/02/liturgia-diaria-23-fev-domingo-da.html", dom:true, p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.TRINDADE }});
    addM(dP(-49),{id:"dom-quinquagesima", t:"Domingo da Quinquagésima", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_II_CLASSE, s:"Sl 30. Esto mihi in Deum protectórem... 1 Co 13,1-13 • Lc 18,31-43", l:LINKS_PAIS["dom-quinquagesima"], dom:true, p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.TRINDADE }});
    addM(dP(-48),{id:"feria-seg-quinquagesima", linkPai:"dom-quinquagesima", t:"Segunda-feira da Quinquagésima", prec:PREC.FERIA_COMUM, s:"Sl 30. Esto mihi in Deum protectórem... 1 Co 13,1-13 • Lc 18,31-43", l:LINKS_PAIS["dom-quinquagesima"], p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.COMUM }});
    addM(dP(-47),{id:"feria-ter-quinquagesima", linkPai:"dom-quinquagesima", t:"Terça-feira da Quinquagésima", prec:PREC.FERIA_COMUM, s:"Sl 30. Esto mihi in Deum protectórem... 1 Co 13,1-13 • Lc 18,31-43", l:LINKS_PAIS["dom-quinquagesima"], p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.COMUM }});
    addM(dP(-46),{id:"quarta-cinzas", t:"Quarta-feira de Cinzas", prec:PREC.FERIA_PRIVILEGIADA, s:"Sb 11. Miseréris ómnium, Dómine... Jl 2,12-19 • Mt 6,16-21", l:"/2025/03/liturgia-diaria-05-mar-quarta-feira-de.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA, observacao: "Imposição das Cinzas" }});
    addM(dP(-45),{id:"quinta-pos-cinzas", t:"Quinta-feira depois das Cinzas", prec:PREC.FERIA_MAIOR, s:"Sl 54. Dum clamárem ad Dóminum... Is 38,1-6 • Mt 8,5-13", l:"/2025/03/liturgia-diaria-06-mar-quinta-feira.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-44),{id:"sexta-pos-cinzas", t:"Sexta-feira depois das Cinzas", prec:PREC.FERIA_MAIOR, s:"Sl 29. Audívit Dóminus, et misértus est mihi... Is 58,1-9 • Mt 5,43-48; 6,1-6",l:"/2025/03/liturgia-diaria-07-mar-sexta-feira-da-3.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-43),{id:"sabado-pos-cinzas", t:"Sábado depois das Cinzas", prec:PREC.FERIA_MAIOR, s:"Sl 26. Exáudi, Dómine, vocem meam... Is 58,9-14 • Mc 6,47-56", l:"/2025/03/liturgia-diaria-08-mar-sabado-depois.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-42),{id:"dom-quaresma-1", t:"I Domingo da Quaresma", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_I_CLASSE, s:"Sl 90. Invocábit me, et ego exáudiam eum... 2 Co 6,1-10 • Mt 4,1-11", l:"/2025/03/liturgia-diaria-09032025-i-domingo-da.html", dom:true, p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.QUARESMA }});
    addM(dP(-41),{id:"feria-quaresma-1-seg", t:"Segunda-feira da 1ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 122. Sicut óculi servórum... Ez 34,11-16 • Mt 25,31-46", l:"", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-40),{id:"feria-quaresma-1-ter", t:"Terça-feira da 1ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 89. Dómine, refúgium factus es nobis... Is 55,6-11 • Mt 21,10-17", l:"", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-39),{id:"temporas-quaresma-qua", t:"Quarta-feira das Têmporas da Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 24. Reminíscere miseratiónum tuárum... Ex 24,12-18 | 3 Rs 19,3-8 • Mt 12,38-50", l:"/2025/03/liturgia-diaria-12-mar-quarta-feira-das.html", p: { cor: COR.ROXA, gloria: false, credo: false, flectamus: true, prefacio: PREF.QUARESMA, observacao: "Têmporas" }});
    addM(dP(-38),{id:"feria-quaresma-1-qui", t:"Quinta-feira da 1ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 95. Conféssio et pulchritúdo... Ez 18,1-9 • Mt 15,21-28", l:"/2025/03/liturgia-diaria-13-mar-quinta-feira-da.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-37),{id:"temporas-quaresma-sex", t:"Sexta-feira das Têmporas da Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 24. De necessitátibus meis éripe me... Ez 18,20-28 • Jo 5,1-15", l:"/2025/03/liturgia-diaria-14-mar-sexta-feira-das.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA, observacao: "Têmporas" }});
    addM(dP(-36),{id:"temporas-quaresma-sab", t:"Sábado das Têmporas da Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 87. Intret orátio mea... Dt 26,12-19 | Dt 11,22-25 | 2 Mac 1,23-27 | Eclo 36,1-10 | Dn 3,47-51 | 1 Ts 5,14-23 • Mt 17,1-9", l:"/2025/03/liturgia-diaria-15-mar-sabado-das.html", p: { cor: COR.ROXA, gloria: false, credo: false, flectamus: true, prefacio: PREF.QUARESMA, observacao: "Têmporas · 6 Lições" }});
    addM(dP(-35),{id:"dom-quaresma-2", t:"II Domingo da Quaresma", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_I_CLASSE, s:"Sl 24. Reminíscere miseratiónum tuárum... 1 Ts 4,1-7 • Mt 17,1-9", l:"/2025/03/liturgia-diaria-16-ii-domingo-da.html", dom:true, p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.QUARESMA }});
    addM(dP(-34),{id:"feria-quaresma-2-seg", t:"Segunda-feira da 2ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 25. Rédime me, Dómine... Dn 9,15-19 • Jo 8,21-29", l:"/2025/03/liturgia-diaria-17-mar-segunda-feira-da.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-33),{id:"feria-quaresma-2-ter", t:"Terça-feira da 2ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 26. Tibi dixit cor meum... 3 Rs 17,8-16 • Mt 23,1-12", l:"/2025/03/liturgia-diaria-18-mar-terca-feira-da-2.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-32),{id:"feria-quaresma-2-qua", t:"Quarta-feira da 2ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 37. Ne derelínquas me, Dómine... Est 13,8-11; 13,15-17 • Mt 20,17-28", l:"/2026/03/quarta-feira-da-2-semana-da-quaresma.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-31),{id:"feria-quaresma-2-qui", t:"Quinta-feira da 2ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 69. Deus, in adjutórium meum inténde... Jr 17,5-10 • Lc 16,19-31", l:"/2025/03/20-mar-quinta-feira-da-2-semana-da.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-30),{id:"feria-quaresma-2-sex", t:"Sexta-feira da 2ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 16. Ego autem cum justítia apparébo... Gn 37,6-22 • Mt 21,33-46", l:"/2025/03/21-mar-sexta-feira-da-2-semana-da.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-29),{id:"feria-quaresma-2-sab", t:"Sábado da 2ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 18. Lex Dómini irreprehensíbilis... Gn 27,6-40 • Lc 15,11-32", l:"/2025/03/22-mar-sabado-da-2-semana-da-quaresma.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-28),{id:"dom-quaresma-3", t:"III Domingo da Quaresma", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_I_CLASSE, s:"Sl 24. Oculi mei semper ad Dóminum... Ef 5,1-9 • Lc 11,14-28", l:"/2025/03/23-mar-ii-domingo-da-quaresma.html", dom:true, p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.QUARESMA }});
    addM(dP(-27),{id:"feria-quaresma-3-seg", t:"Segunda-feira da 3ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 55. In Deo laudábo verbum... 4 Rs 5,1-15 • Lc 4,23-30", l:"/2025/03/24-mar-segunda-feira-da-3-semana-da.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-26),{id:"feria-quaresma-3-ter", t:"Terça-feira da 3ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 16. Ego clamávi... 4 Rs 4,1-7 • Mt 18,15-22", l:"", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-25),{id:"feria-quaresma-3-qua", t:"Quarta-feira da 3ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 30. Ego autem in Dómino sperávi... Ex 20,12-24 • Mt 15,1-20", l:"/2025/03/26-mar-quarta-feira-da-3-semana-da.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-24),{id:"feria-quaresma-3-qui", t:"Quinta-feira da 3ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 77. Salus pópuli ego sum... Jr 7,1-7 • Lc 4,38-44", l:"/2025/03/27-mar-quinta-feira-da-3-semana-da.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-23),{id:"feria-quaresma-3-sex", t:"Sexta-feira da 3ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 85. Fac mecum, Dómine, signum in bonum... Nm 20,1-3; 20,6-13 • Jo 4,5-42", l:"/2025/03/28-mar-sexta-feira-da-3-semana-da.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-22),{id:"feria-quaresma-3-sab", t:"Sábado da 3ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 5. Verba mea áuribus pércipe, Dómine... Dn 13,1-9; 15-17; 19-30; 33-62 • Jo 8,1-11", l:"/2025/03/29-sabado-da-3-semana-da-quaresma.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-21),{id:"dom-quaresma-4", t:"IV Domingo da Quaresma (Lætare)", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_I_CLASSE, s:"Is 66. Lætáre, Ierúsalem... Gl 4,22-31 • Jo 6,1-15", l:"/2025/03/30-mar-iv-domingo-da-quaresma.html", dom:true, p: { cor: COR.ROSA, gloria: false, credo: true, prefacio: PREF.QUARESMA }});
    addM(dP(-20),{id:"feria-quaresma-4-seg", t:"Segunda-feira da 4ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 53. Deus, in nómine tuo salvum me fac... 3 Rs 3,16-28 • Jo 2,13-25", l:"/2025/03/31-segunda-feira-da-4-semana-da-quaresma.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-19),{id:"feria-quaresma-4-ter", t:"Terça-feira da 4ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 54. Exáudi, Deus, oratiónem meam... Ex 32,7-14 • Jo 7,14-31", l:"/2025/04/terca-feira-da-4-semana-da-quaresma.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-18),{id:"feria-quaresma-4-qua", t:"Quarta-feira da 4ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Ez 36. Cum sanctificátus fúero in vobis... Is 1,16-19 • Jo 9,1-38", l:"/2025/04/quarta-feira-da-4-semana-da-quaresma.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-17),{id:"feria-quaresma-4-qui", t:"Quinta-feira da 4ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 104. Lætétur cor quæréntium Dóminum... 4 Rs 4,25-38 • Lc 7,11-16", l:"/2025/04/quinta-feira-da-4-semana-da-quaresma.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-16),{id:"feria-quaresma-4-sex", t:"Sexta-feira da 4ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Sl 18. Meditátio cordis mei in conspéctu tuo... 3 Rs 17,17-24 • Jo 11,1-45", l:"/2025/04/sexta-feira-da-4-semana-da-quaresma.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-15),{id:"feria-quaresma-4-sab", t:"Sábado da 4ª sem. Quaresma", prec:PREC.FERIA_MAIOR, s:"Is 55. Sitiéntes, veníte ad aquas... Is 49,8-15 • Jo 8,12-20", l:"/2025/04/sabado-da-4-semana-da-quaresma.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.QUARESMA }});
    addM(dP(-14),{id:"dom-paixao", t:"I Domingo da Paixão", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_I_CLASSE, s:"Sl 42. Iúdica me, Deus... Hb 9,11-15 • Jo 8,46-59", l:"/2025/04/i-domingo-da-paixao.html", dom:true, p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.CRUZ }});
    addM(dP(-13),{id:"feria-paixao-seg", t:"Segunda-feira da sem. da Paixão", prec:PREC.FERIA_MAIOR, s:"Sl 55. Miserére mihi, Dómine... Jn 3,1-10 • Jo 7,32-39", l:"/2025/04/segunda-feira-da-semana-da-paixao.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.CRUZ }});
    addM(dP(-12),{id:"feria-paixao-ter", t:"Terça-feira da sem. da Paixão", prec:PREC.FERIA_MAIOR, s:"Sl 26. Exspécta Dóminum, viríliter age... Dn 14,27-42 • Jo 7,1-13", l:"/2025/04/terca-feira-da-semana-da-paixao.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.CRUZ }});
    addM(dP(-11),{id:"feria-paixao-qua", t:"Quarta-feira da sem. da Paixão", prec:PREC.FERIA_MAIOR, s:"Sl 17. Liberátor meus de géntibus iracúndis... Lv 19,1-2; 19,11-19; 19,25 • Jo 10,22-38", l:"/2025/04/quarta-feira-da-semana-da-paixao.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.CRUZ }});
    addM(dP(-10),{id:"feria-paixao-qui", t:"Quinta-feira da sem. da Paixão", prec:PREC.FERIA_MAIOR, s:"Dn 3. Omnia quæ fecísti nobis, Dómine... Dn 3,25; 34-45 • Lc 7,36-50", l:"/2025/04/quinta-feira-da-semana-da-paixao.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.CRUZ }});
    addM(dP(-9), {id:"feria-paixao-sex", t:"Sexta-feira da sem. da Paixão", prec:PREC.FERIA_MAIOR, s:"Sl 30. Miserére mihi, Dómine, quóniam tríbulor... Jr 17,13-18 • Jo 11,47-54", l:"/2025/04/sexta-feira-da-semana-da-paixao.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.CRUZ }});
    addM(dP(-9), {id:"dores-maria", t:"As Sete Dores de Nossa Senhora", rito:RITO.DUPLEX_MAJ, prec:PREC.FESTA_DUPLEX_MAJ, s:"Jo 19. Stabant juxta crucem Jesu... Jt 13,22-25 • Jo 19,25-27", l:"/2025/09/15-set-as-sete-dores-de-nossa-senhora.html", p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.STABAT, prefacio: PREF.BVM, observacao: "BVM na Transfixão" }});
    addM(dP(-8), {id:"feria-paixao-sab", t:"Sábado da sem. da Paixão", prec:PREC.FERIA_MAIOR, s:"Sl 30. Miserére mihi, Dómine, quóniam tríbulor... Jr 18,18-23 • Jo 12,10-36", l:"/2025/04/sabado-da-semana-da-paixao.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.CRUZ }});
    addM(dP(-7), {id:"dom-ramos", t:"Domingo de Ramos e II da Paixão", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_I_CLASSE, s:"Sl 21. Dómine, ne longe fácias auxílium tuum... Fl 2,5-11 • Mt 26,36-75; 27,1-60", l:"/2025/04/ii-domingo-da-paixao-domingo-de-ramos.html", dom:true, p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.CRUZ, observacao: "Bênção dos Ramos e Procissão" }});
    addM(dP(-6), {id:"semana-santa-seg", t:"Segunda-feira Santa", prec:PREC.FERIA_PRIVILEGIADA, s:"Sl 34. Iúdica, Dómine, nocéntes me... Is 50,5-10 • Jo 12,1-9", l:"/2025/04/segunda-feira-santa.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.CRUZ }});
    addM(dP(-5), {id:"semana-santa-ter", t:"Terça-feira Santa", prec:PREC.FERIA_PRIVILEGIADA, s:"Gl 6. Nos autem gloriári opórtet... Jr 11,18-20 • Mc 14,1-72; 15,1-46", l:"/2025/04/terca-feira-santa.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.CRUZ, observacao: "Paixão (S. Marcos)" }});
    addM(dP(-4), {id:"semana-santa-qua", t:"Quarta-feira Santa", prec:PREC.FERIA_PRIVILEGIADA, s:"Fp 2. In nómine Dómini omne genu flectátur... Is 62,11; 63,1-7 | Is 53,1-12 • Lc 22,39-71; 23,1-53", l:"/2025/04/quarta-feira-santa.html", p: { cor: COR.ROXA, gloria: false, credo: false, flectamus: true, prefacio: PREF.CRUZ, observacao: "Paixão (S. Lucas)" }});
    addM(dP(-3), {id:"ceia-senhor", t:"Quinta-feira Santa — In Coena Domini", rito:RITO.DUPLEX_I, prec:PREC.FERIA_PRIVILEGIADA, s:"Gl 6. Nos autem gloriári opórtet... 1 Co 11,20-32 • Jo 13,1-15", l:"/2025/04/quinta-feira-santa-na-ceia-do-senhor.html", p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.CRUZ, communicantes: "quintafeira", hancIgitur: true, observacao: "Gl. c/ sinos · Trato · Ite sem bênção" }});
    addM(dP(-2), {id:"sexta-santa", t:"Sexta-feira Santa", rito:RITO.DUPLEX_I, prec:PREC.FERIA_PRIVILEGIADA, s:"[Ação Litúrgica]... Os 6,1-6 | Ex 12,1-11 • Jo 18,1-40; 19,1-42", l:"/2025/04/sexta-feira-da-paixao-e-morte-do-senhor.html", p: { cor: COR.PRETA, gloria: false, credo: false, prefacio: PREF.CRUZ, observacao: "Missa dos Pré-Santificados · Paixão (S. João) · Adoração da Cruz" }});
    addM(dP(-1), {id:"vigilia-pascal", t:"Sábado Santo — Vigília Pascal", rito:RITO.SEMIDUPLEX, prec:PREC.FERIA_PRIVILEGIADA, s:"[Fogo Novo, Profecias e Litanias]... Cl 3,1-4 • Mt 28,1-7", l:"/2025/04/sabado-santo-vigilia-pascal.html", p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.PASCAL, communicantes: "pascal", hancIgitur: true, observacao: "Fogo Novo · 12 Profecias · Bênção da Pia · Litanias · Gl. c/ sinos · Ite c/ duplo Aleluia" }});
    addM(dP(0),  {id:"dom-pascoa", t:"Domingo da Ressurreição (com Oitava)", rito:RITO.DUPLEX_I, prec:PREC.DOMINGO_I_CLASSE, s:"Sl 138. Resurrexi et adhuc tecum sum... 1 Co 5,7-8 • Mc 16,1-7", l:"/2025/04/domingo-de-pascoa.html", dom:true, p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.VICTIMAE, prefacio: PREF.PASCAL, hancIgitur: true, communicantes: "pascal", observacao: "Ite com duplo Aleluia" }});
    addM(dP(1),  {id:"oitava-pascoa-seg", t:"Segunda-feira da Oitava da Páscoa", rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE, s:"Ex 13. Introduxit vos Dominus in terram... At 10,37-43 • Lc 24,13-35", l:"/2025/04/segunda-feira-de-pascoa.html", p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.VICTIMAE, prefacio: PREF.PASCAL, hancIgitur: true, communicantes: "pascal", observacao: "Ite com duplo Aleluia" }});
    addM(dP(2),  {id:"oitava-pascoa-ter", t:"Terça-feira da Oitava da Páscoa", rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE, s:"Eclo 15. Aqua sapientiæ potavit eos... At 13,16; 26-33 • Lc 24,36-47", l:"/2025/04/3a-feira-de-pascoa.html", p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.VICTIMAE, prefacio: PREF.PASCAL, hancIgitur: true, communicantes: "pascal", observacao: "Ite com duplo Aleluia" }});
    addM(dP(3),  {id:"oitava-pascoa-qua", t:"Quarta-feira da Oitava da Páscoa", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_1_ORDEM, s:"Mt 25. Venite benedicti Patris mei... At 3,13-15; 17-19 • Jo 21,1-14", l:"/2025/04/4a-feira-de-pascoa.html", p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.VICTIMAE, prefacio: PREF.PASCAL, hancIgitur: true, communicantes: "pascal", observacao: "Ite com duplo Aleluia" }});
    addM(dP(4),  {id:"oitava-pascoa-qui", t:"Quinta-feira da Oitava da Páscoa", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_1_ORDEM, s:"Sb 10. Victricem manum tuam... At 8,26-40 • Jo 20,11-18", l:"/2025/04/5a-feira-de-pascoa.html", p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.VICTIMAE, prefacio: PREF.PASCAL, hancIgitur: true, communicantes: "pascal", observacao: "Ite com duplo Aleluia" }});
    addM(dP(5),  {id:"oitava-pascoa-sex", t:"Sexta-feira da Oitava da Páscoa", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_1_ORDEM, s:"Sl 77. Eduxit eos Dominus in spe... 1 Pd 3,18-22 • Mt 28,16-20", l:"/2025/04/6a-feira-de-pascoa.html", p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.VICTIMAE, prefacio: PREF.PASCAL, hancIgitur: true, communicantes: "pascal", observacao: "Ite com duplo Aleluia" }});
    addM(dP(6),  {id:"sabado-in-albis", t:"Sábado in Albis", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_1_ORDEM, s:"Sl 104. Eduxit Dominus populum suum... 1 Pd 2,1-10 • Jo 20,1-9", l:"/2025/04/sabado-in-albis.html", p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.VICTIMAE, prefacio: PREF.PASCAL, hancIgitur: true, communicantes: "pascal", observacao: "Ite com duplo Aleluia" }});
    addM(dP(7),  {id:"dom-in-albis", t:"Domingo in Albis (I depois da Páscoa)", rito:RITO.DUPLEX_MAJ, prec:PREC.DOMINGO_I_CLASSE, s:"1 Pd 2. Quasi modo geniti infantes... 1 Jo 5,4-10 • Jo 20,19-31", l:"/2025/04/domingo-in-albis.html", dom:true, p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.PASCAL }});
    const nomesDP = {2:"II", 3:"III", 4:"IV", 5:"V"};
    const linksDP = {2:"/2025/05/ii-domingo-depois-da-pascoa.html", 3:"/2025/05/iii-domingo-depois-da-pascoa.html", 4:"/2025/05/iv-domingo-depois-da-pascoa.html", 5:"/2025/05/v-domindo-depois-da-pascoa.html"};
    const introitDP = {2:"Sl 32. Misericordia Domini plena est terra", 3:"Sl 65. Jubilate Deo omnis terra", 4:"Sl 97. Cantate Domino canticum novum", 5:"Is 48. Vocem jucunditatis annuntiate"};
    const leiturasDP = {2:"1 Pd 2,21-25 • Jo 10,11-16", 3:"1 Pd 2,11-19 • Jo 16,16-22", 4:"Tg 1,17-21 • Jo 16,5-14", 5:"Tg 1,22-27 • Jo 16,23-30"};
    for (let i = 2; i <= 5; i++) addM(dP(i * 7), {id:`dom-pos-pascoa-${i}`, t:`${nomesDP[i]} Domingo depois da Páscoa`, rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_COMUM, s:introitDP[i] + "... " + leiturasDP[i], l:linksDP[i], dom:true, p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.PASCAL }});
    addM(dP(17), {id:"patrocinio-jose", t:"Patrocínio de S. José (com Oitava)", rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE, dom:true, s:"Sl 32. Adjutor, et protector noster est Dominus... Gn 49,22-26 • Lc 3,21-23", l:LINKS_PAIS["patrocinio-jose"], p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.SAO_JOSE }});
    [18,19,20,21,22,23].forEach(n => addM(dP(n), {id:`oitava-jose-${n}`, linkPai:"patrocinio-jose", t:"Na Oitava do Patrocínio de S. José", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM, s:"Sl 32. Adjutor, et protector noster est Dominus... Gn 49,22-26 • Lc 3,21-23", l:LINKS_PAIS["patrocinio-jose"], p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.SAO_JOSE }}));
    addM(dP(24), {id:"oitava-jose-dia-8", linkPai:"patrocinio-jose", t:"Dia Oitavo do Patrocínio de S. José", isOitava:true, rito:RITO.DUPLEX_MAJ, prec:PREC.DIA_OITAVA_COMUM, s:"Sl 32. Adjutor, et protector noster est Dominus... Gn 49,22-26 • Lc 3,21-23", l:LINKS_PAIS["patrocinio-jose"], p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.SAO_JOSE }});
    addM(dP(36), {id:"rogacoes-seg", t:"Litanias Menores (Rogações)", isLitania: true, prec:PREC.FERIA_MAIOR, s:"Sl 17. Exaudivit de templo sancto suo... Tg 5,16-20 • Lc 11,5-13", l:LINKS_PAIS["rogacoes-seg"], p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.PASCAL, communicantes: "pascal", observacao: "Litanias na Procissão" }});
    addM(dP(37), {id:"rogacoes-ter", linkPai:"rogacoes-seg", t:"Litanias Menores (Rogações)", isLitania: true, prec:PREC.FERIA_MAIOR, semUltEvang: true, s:"Sl 17. Exaudivit de templo sancto suo... Tg 5,16-20 • Lc 11,5-13", l:LINKS_PAIS["rogacoes-seg"], p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.PASCAL, communicantes: "pascal", observacao: "Litanias na Procissão" }});
    addM(dP(38), {id:"vigilia-ascensao", t:"Vigília da Ascensão", isVigAscensao: true, rito:RITO.SEMIDUPLEX, prec:PREC.VIGILIA_COMUM, s:"Is 48. Vocem jucunditatis annuntiate... Ef 4,7-13 • Jo 17,1-11", l:"/2025/05/28-maio-vigilia-da-ascensao-de-nosso.html", p: { cor: COR.BRANCA, gloria: false, credo: false, prefacio: PREF.PASCAL, communicantes: "pascal" }});
    addM(dP(38), {id:"rogacoes-qua", linkPai:"rogacoes-seg", t:"Litanias Menores (Rogações)", isLitania: true, prec:PREC.FERIA_MAIOR, semUltEvang: true, s:"Sl 17. Exaudivit de templo sancto suo... Tg 5,16-20 • Lc 11,5-13", l:LINKS_PAIS["rogacoes-seg"], p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.PASCAL, communicantes: "pascal", observacao: "Litanias na Procissão" }});
    addM(dP(39), {id:"ascensao", t:"Ascensão de Nosso Senhor Jesus Cristo (com Oitava)", rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE, s:"At 1. Viri Galilæi quid admiramini... At 1,1-11 • Mc 16,14-20", l:"/2025/05/29-maio-ascensao-de-nosso-senhor-jesus.html", p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.ASCENSAO, communicantes: "ascensao" }});
    [40, 41, 43, 44, 45].forEach(n => addM(dP(n), {id:`oitava-ascensao-${n}`, ...(n !== 40 ? {linkPai:"oitava-ascensao-40"} : {}), t:"Na Oitava da Ascensão", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_3_ORDEM, s:"At 1. Viri Galilæi quid admiramini... At 1,1-11 • Mc 16,14-20", l:LINKS_PAIS["oitava-ascensao-40"], p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.ASCENSAO, communicantes: "ascensao" }}));
    addM(dP(42), {id:"dom-oitava-ascensao", t:"Domingo dentro da Oitava da Ascensão", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_COMUM, s:"Sl 26. Exaudi Domine vocem meam... 1 Pd 4,7-11 • Jo 15,26-27; 16,1-4", l:"/2025/06/01-junho-domingo-depois-da-ascensao.html", dom:true, p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.ASCENSAO, communicantes: "ascensao" }});
    addM(dP(46), {id:"oitava-ascensao-dia-8", linkPai:"oitava-ascensao-40", t:"Dia da Oitava da Ascensão", isOitava:true, rito:RITO.DUPLEX_MAJ, prec:PREC.DIA_OITAVA_COMUM, s:"At 1. Viri Galilæi quid admiramini... At 1,1-11 • Mc 16,14-20", l:LINKS_PAIS["oitava-ascensao-40"], p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.ASCENSAO, communicantes: "ascensao" }});
    addM(dP(48), {id:"vigilia-pentecostes", t:"Vigília de Pentecostes", rito:RITO.SEMIDUPLEX, prec:PREC.VIGILIA_MAIOR, s:"[Missa sem Intróito]... At 19,1-8 • Jo 14,15-21", l:"/2025/06/07-junho-vigilia-de-pentecostes.html", p: { cor: COR.ROXA, gloria: true, credo: false, prefacio: PREF.PENTECOSTES, communicantes: "pentecostes", hancIgitur: true, observacao: "6 Profecias · Bênção da Pia · Litanias · Glória (após Litanias)" }});
    addM(dP(49), {id:"pentecostes", t:"Domingo de Pentecostes (com Oitava)", rito:RITO.DUPLEX_I, prec:PREC.DOMINGO_I_CLASSE, s:"Sb 1. Spiritus Domini replevit orbem terrarum... At 2,1-11 • Jo 14,23-31", l:"/2025/06/08-junho-domingo-de-pentecostes.html", dom:true, p: { cor: COR.VERMELHA, gloria: true, credo: true, sequencia: SEQ.VENI, prefacio: PREF.PENTECOSTES, communicantes: "pentecostes", hancIgitur: true }});
    addM(dP(50), {id:"oitava-pentecostes-seg", t:"Segunda-feira da Oitava de Pentecostes", rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE, s:"Sl 80. Cibavit eos ex adipe frumenti... At 10,42-48 • Jo 3,16-21", l:"/2025/06/09-junho-2a-feira-de-pentecostes.html", p: { cor: COR.VERMELHA, gloria: true, credo: true, sequencia: SEQ.VENI, prefacio: PREF.PENTECOSTES, communicantes: "pentecostes", hancIgitur: true }});
    addM(dP(51), {id:"oitava-pentecostes-ter", t:"Terça-feira da Oitava de Pentecostes", rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE, s:"4 Esd 2. Accipite jucunditatem gloriæ vestræ... At 8,14-17 • Jo 10,1-10", l:"/2025/06/10-junho-3a-feira-de-pentecostes.html", p: { cor: COR.VERMELHA, gloria: true, credo: true, sequencia: SEQ.VENI, prefacio: PREF.PENTECOSTES, communicantes: "pentecostes", hancIgitur: true }});
    addM(dP(52), {id:"temporas-pentecostes-qua", t:"Quarta-feira das Têmporas de Pentecostes", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_1_ORDEM, s:"Sl 67. Deus dum egredereris coram populo tuo... At 2,14-21 | At 5,12-16 • Jo 6,44-52", l:"/2025/06/11-junho-4a-feira-das-temporas-de.html", p: { cor: COR.VERMELHA, gloria: true, credo: true, sequencia: SEQ.VENI, prefacio: PREF.PENTECOSTES, communicantes: "pentecostes", hancIgitur: true, observacao: "Têmporas" }});
    addM(dP(53), {id:"oitava-pentecostes-qui", t:"Quinta-feira da Oitava de Pentecostes", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_1_ORDEM, s:"Sb 1. Spiritus Domini replevit orbem terrarum... At 8,5-8; 8,14-17 • Lc 9,1-6", l:"/2025/06/12-junho-5a-feira-de-pentecostes.html", p: { cor: COR.VERMELHA, gloria: true, credo: true, sequencia: SEQ.VENI, prefacio: PREF.PENTECOSTES, communicantes: "pentecostes", hancIgitur: true }});
    addM(dP(54), {id:"temporas-pentecostes-sex", t:"Sexta-feira das Têmporas de Pentecostes", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_1_ORDEM, s:"Sl 70. Repleatur os meum laude tua... Jl 2,23-24; 2,26-27 • Lc 5,17-26", l:"/2025/06/13junho-6a-feira-das-temporas-de.html", p: { cor: COR.VERMELHA, gloria: true, credo: true, sequencia: SEQ.VENI, prefacio: PREF.PENTECOSTES, communicantes: "pentecostes", hancIgitur: true, observacao: "Têmporas" }});
    addM(dP(55), {id:"temporas-pentecostes-sab", t:"Sábado das Têmporas de Pentecostes", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_1_ORDEM, s:"Rm 5. Caritas Dei diffusa est in cordibus nostris... Jl 2,28-32 | Lv 23,9-11; 15-17; 21 | Dt 26,1-11 | Lv 26,3-12 | Dn 3,47-51 | Rm 5,1-5 • Lc 4,38-44", l:"/2025/06/14-junho-sabado-das-temporas-de.html", p: { cor: COR.VERMELHA, gloria: true, credo: true, sequencia: SEQ.VENI, prefacio: PREF.PENTECOSTES, communicantes: "pentecostes", hancIgitur: true, observacao: "Têmporas · 6 Lições" }});
    addM(dP(56), {id:"santissima-trindade", t:"Festa da Santíssima Trindade", rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE, dom:true, s:"Tb 12. Benedicta sit sancta Trinitas... Rm 11,33-36 • Mt 28,18-20", l:"/2025/06/15-junho-festa-da-santissima-trindade.html", p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.TRINDADE }});
    addM(dP(56), {id:"dom-pentecostes-1", t:"I Domingo depois de Pentecostes", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_COMUM, s:"Sl 12. Dómine, in tua misericórdia sperávi... 1 Jo 4,8-21 • Lc 6,36-42", l:"/2025/06/15-junho-i-domingo-depois-de-pentecostes.html", dom:true, p: { cor: COR.VERDE, gloria: true, credo: true, prefacio: PREF.TRINDADE }});
    addM(dP(60), {id:"corpus-christi", t:"Festa de Corpus Christi (com Oitava)", rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE, s:"Sl 80. Cibavit eos ex adipe frumenti... 1 Co 11,23-29 • Jo 6,55-58", l:LINKS_PAIS["corpus-christi"], p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.LAUDA, prefacio: PREF.NATAL }});
    [61, 62, 64, 65, 66].forEach(n => addM(dP(n), {id:`oitava-corpus-${n}`, linkPai:"corpus-christi", t:"Na Oitava de Corpus Christi", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_2_ORDEM, s:"Sl 80. Cibavit eos ex adipe frumenti... 1 Co 11,23-29 • Jo 6,55-58", l:LINKS_PAIS["corpus-christi"], p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.LAUDA, prefacio: PREF.NATAL }}));
    addM(dP(63), {id:"dom-oitava-corpus", t:"2º Domingo depois de Pentecostes (na Oitava de Corpus Christi)", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_COMUM, s:"Sl 17. Factus est Dominus protector meus... 1 Jo 3,13-18 • Lc 14,16-24", l:"/2025/06/22-junho-ii-domingo-de-pentecostes.html", dom:true, p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL }});
    addM(dP(67), {id:"oitava-corpus-dia-8", linkPai:"corpus-christi", t:"Dia da Oitava de Corpus Christi", isOitava:true, rito:RITO.DUPLEX_MAJ, prec:PREC.DIA_OITAVA_COMUM, s:"Sl 80. Cibavit eos ex adipe frumenti... 1 Co 11,23-29 • Jo 6,55-58", l:LINKS_PAIS["corpus-christi"], p: { cor: COR.BRANCA, gloria: true, credo: true, sequencia: SEQ.LAUDA, prefacio: PREF.NATAL }});
    addM(dP(68), {id:"sagrado-coracao", t:"Festa do Sagrado Coração de Jesus (com Oitava)", rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE, s:"Sl 32. Cogitationes Cordis ejus... Ef 3,8-12; 14-19 • Jo 19,31-37", l:LINKS_PAIS["sagrado-coracao"], p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.CORACAO }});
    [69, 71, 72, 73, 74].forEach(n => addM(dP(n), {id:`oitava-coracao-${n}`, linkPai:"sagrado-coracao", t:"Na Oitava do Sagrado Coração", rito:RITO.SEMIDUPLEX, prec:PREC.INFRA_OCTAVAM_PRIV_3_ORDEM, s:"Sl 32. Cogitationes Cordis ejus... Ef 3,8-12; 14-19 • Jo 19,31-37", l:LINKS_PAIS["sagrado-coracao"], p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.CORACAO }}));
    addM(dP(70), {id:"dom-oitava-coracao", t:"3º Domingo depois de Pentecostes (na Oitava do S. Coração)", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_COMUM, s:"Sl 24. Réspice in me et miserére mei... 1 Pd 5,6-11 • Lc 15,1-10", l:"/2026/06/terceiro-domingo-depois-de-pentecostes.html", dom:true, p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.CORACAO }});
    addM(dP(75), {id:"oitava-coracao-dia-8", linkPai:"sagrado-coracao", t:"Dia da Oitava do Sagrado Coração", isOitava:true, rito:RITO.DUPLEX_MAJ, prec:PREC.DIA_OITAVA_COMUM, s:"Sl 32. Cogitationes Cordis ejus... Ef 3,8-12; 14-19 • Jo 19,31-37", l:LINKS_PAIS["sagrado-coracao"], p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.CORACAO }});

    // =========================================================
    // [PENTECOSTES LINKS] - LINKS DOS DOMINGOS PÓS-PENTECOSTES
    // =========================================================
	
    const linksP = {"IV":"/2025/07/06-julho-iv-domingo-depois-de.html", "V":"/2025/07/13-julho-v-domingo-depois-de-pentecostes.html", "VI":"/2025/07/20-julho-vi-domingo-depois-de.html", "VII":"/2025/07/27-julho-vii-domingo-depois-de.html",
    "VIII":"/2025/08/03-ago-viii-domingo-depoiis-de.html",
    "IX":"/2026/07/ix-domingo-depois-de-pentecostes.html",
    "X":"/2025/08/17-ago-x-domingo-de-pentecostes.html",
	"XI":"/2025/08/24-ago-xi-domingo-depois-de-pentecostes.html", "XII":"/2025/08/31-ago-xii-domingo-depois-de-pentecostes.html", "XIII":"/2025/09/07-set-xiii-domingo-depois-de.html", "XIV":"/2025/08/xiv-domingo-depois-de-pentecostes.html", "XV":"/2025/09/21-set-xv-domingo-depois-de-pentecostes.html", "XVI":"/2025/09/28-set-xvi-domingo-depois-de-pentecostes.html", "XVII":"/2025/10/05-out-xvii-domingo-depois-de.html",
    "XVIII":"/2026/09/27-de-setembro-xviii-domingo-depois-de.html",
	"XIX":"/2026/10/xix-domingo-depois-de-pentecostes.html",
	"XX":"/2026/10/xx-domingo-depois-de-pentecostes.html", 
    "XXI":"/2026/11/xxi-domingo-depois-de-pentecostes.html",
    "XXII":"/2026/10/xxii-domingo-depois-de-pentecostes.html",
    "XXIII":"/2026/11/xxiii-domingo-depois-de-pentecostes.html",
    "XXIV":"/2026/11/xxiv-domingo-depois-de-pentecostes.html",
    "XXV":"/2026/11/dominica-sexta-qu-superfuit-post-epiph.html",
    "XXVI":"/2026/11/vigesimo-quarto-domingo-depois-de.html",
    "XXVII":"",
    "XXVIII":""
    };
	
	
    const leiturasP = {"IV": "Rm 8,18-23 • Lc 5,1-11", "V": "1 Pd 3,8-15 • Mt 5,20-24", "VI": "Rm 6,3-11 • Mc 8,1-9", "VII": "Rm 6,19-23 • Mt 7,15-21", "VIII": "Rm 8,12-17 • Lc 16,1-9", "IX": "1 Co 10,6-13 • Lc 19,41-47", "X": "1 Co 12,2-11 • Lc 18,9-14", "XI": "1 Co 15,1-10 • Mc 7,31-37", "XII": "2 Co 3,4-9 • Lc 10,23-37", "XIII": "Gl 3,16-22 • Lc 17,11-19", "XIV": "Gl 5,16-24 • Mt 6,24-33", "XV": "Gl 5,25-26; 6,1-10 • Lc 7,11-16", "XVI": "Ef 3,13-21 • Lc 14,1-11", "XVII": "Ef 4,1-6 • Mt 22,34-46", "XVIII": "1 Co 1,4-8 • Mt 9,1-8", "XIX": "Ef 4,23-28 • Mt 22,1-14", "XX": "Ef 5,15-21 • Jo 4,46-53", "XXI": "Ef 6,10-17 • Mt 18,23-35", "XXII": "Fp 1,6-11 • Mt 22,15-21", "XXIII": "Fp 3,17-21; 4,1-3 • Mt 9,18-26"};
    const nomesEpiRetomada = ["III", "IV", "V", "VI"];
    const leiturasRetomadasEpi = ["Rm 12,16-21 • Mt 8,1-13", "Rm 13,8-10 • Mt 8,23-27", "Cl 3,12-17 • Mt 13,24-30", "1 Ts 1,2-10 • Mt 13,31-35"];
    const dom23Time = dP(56 + 22 * 7).getTime();
    // Math.round protege contra variações de fuso horário / horário de verão
    const qtdDomingosRetomados = Math.max(0, Math.round((anoState.ultimDom.getTime() - dom23Time) / (7 * 86400000)) - 1);
    let indiceRetomada = 4 - qtdDomingosRetomados;

    const domingosPentecostes = [{n: "IV", d: 3}, {n: "V", d: 4}, {n: "VI", d: 5}, {n: "VII", d: 6}, {n: "VIII", d: 7}, {n: "IX", d: 8}, {n: "X", d: 9}, {n: "XI", d: 10}, {n: "XII", d: 11}, {n: "XIII", d: 12}, {n: "XIV", d: 13}, {n: "XV", d: 14}, {n: "XVI", d: 15}, {n: "XVII", d: 16}, {n: "XVIII", d: 17}, {n: "XIX", d: 18}, {n: "XX", d: 19}, {n: "XXI", d: 20}, {n: "XXII", d: 21}, {n: "XXIII", d: 22}, {n: "XXIV", d: 23}, {n: "XXV", d: 24}, {n: "XXVI", d: 25}, {n: "XXVII", d: 26}, {n: "XXVIII", d: 27}];
    for (const dom of domingosPentecostes) {
        const domP = dP(56 + dom.d * 7);
        const tDom = domP.getTime();
        if (tDom > anoState.ultimDom.getTime()) break;

        const ehUltimoDom = (tDom === anoState.ultimDom.getTime());
        let tituloDom = `${dom.n} Domingo depois de Pentecostes`;
        let leituraDia = leiturasP[dom.n];
        let introitDia = introitosPentecostesMap[dom.n] || "Jr 29. Dicit Dóminus: Ego cógito cogitatiónes pacis";
        let numEpiAtual = null;

        if (ehUltimoDom) {
            tituloDom = `${dom.n} e Último Domingo depois de Pentecostes (Missa do XXIV)`;
            leituraDia = "Cl 1,9-14 • Mt 24,15-35";
            introitDia = "Jr 29. Dicit Dóminus: Ego cógito cogitatiónes pacis";
        } else if (dom.d > 22 && indiceRetomada < 4) {
            numEpiAtual = indiceRetomada + 3; // Mapeia para III, IV, V ou VI
            tituloDom = `${dom.n} Domingo depois de Pentecostes (${nomesEpiRetomada[indiceRetomada]} da Epifania)`;
            leituraDia = leiturasRetomadasEpi[indiceRetomada];
            introitDia = "Jr 29. Dicit Dóminus: Ego cógito cogitatiónes pacis";
            indiceRetomada++;
        } else if (!leituraDia) {
            leituraDia = "Cl 1,9-14 • Mt 24,15-35";
        }

        // HERANÇA INTELIGENTE DE LINKS
        let linkPaiDom = null;
        if (ehUltimoDom && dom.n !== "XXIV") {
            linkPaiDom = "dom-pentecostes-XXIV";
        } else if (numEpiAtual) {
            linkPaiDom = `dom-epifania-${numEpiAtual}`;
        }

        let linkFinalDom = linksP[dom.n];
        if (!linkFinalDom || linkFinalDom === "/") {
            if (ehUltimoDom) {
                linkFinalDom = linksP["XXIV"] || "/"; // Último domingo herda o post do XXIV
            } else if (numEpiAtual && typeof linksEpi !== "undefined") {
                linkFinalDom = linksEpi[numEpiAtual] || "/"; // Herda o post da Epifania correspondente
            }
        }

        addM(domP, {
            id: `dom-pentecostes-${dom.n}`, 
            ...(linkPaiDom ? { linkPai: linkPaiDom } : {}),
            t: tituloDom, 
            rito: RITO.SEMIDUPLEX, 
            prec: PREC.DOMINGO_COMUM, 
            s: introitDia + "... " + leituraDia, 
            l: linkFinalDom || "/", 
            dom: true, 
            p: { cor: COR.VERDE, gloria: true, credo: true, prefacio: PREF.TRINDADE }
        });
    }

    addM(anoState.cristoRei, {id:"cristo-rei", t:"Festa do Cristo Rei", rito:RITO.DUPLEX_I, prec:PREC.FESTA_I_CLASSE, dom:true, s:"Ap 5. Dignus est Agnus qui occisus est... Cl 1,12-20 • Jo 18,33-37", l:"/2025/10/26-out-festa-de-cristo-rei.html", p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.CRISTO_REI }});

    let domIIEpifania = new Date(anoState.ano, 0, 14);
    while (domIIEpifania.getDay() !== 0) domIIEpifania.setDate(domIIEpifania.getDate() + 1);
    let domAtualEpi = new Date(domIIEpifania), numDomEpi = 2;
    const numRomanoEpi = {2:"II", 3:"III", 4:"IV", 5:"V", 6:"VI"};
    const introitosEpi = {2: "Sl 65. Omnis terra adoret te, Deus", 3: "Sl 96. Adorate Deum, omnes Angeli ejus", 4: "Sl 96. Adorate Deum, omnes Angeli ejus", 5: "Sl 96. Adorate Deum, omnes Angeli ejus", 6: "Sl 96. Adorate Deum, omnes Angeli ejus"};
    const leiturasEpi = {2: "Rm 12,6-16 • Jo 2,1-11", 3: "Rm 12,16-21 • Mt 8,1-13", 4: "Rm 13,8-10 • Mt 8,23-27", 5: "Cl 3,12-17 • Mt 13,24-30", 6: "1 Ts 1,2-10 • Mt 13,31-35"};
    // linksEpi duplicado foi removido daqui; ele agora lê do objeto único acima
    while (domAtualEpi < anoState.epochSeptuagesima && numDomEpi <= 6) {
        addM(new Date(domAtualEpi), {id:`dom-epifania-${numDomEpi}`, t: `${numRomanoEpi[numDomEpi]} Domingo depois da Epifania`, rito: RITO.SEMIDUPLEX, prec: PREC.DOMINGO_COMUM, s: introitosEpi[numDomEpi] + "... " + leiturasEpi[numDomEpi], l: linksEpi[numDomEpi] || "/", dom: true, p: { cor: COR.VERDE, gloria: true, credo: true, prefacio: PREF.TRINDADE }});
        domAtualEpi.setDate(domAtualEpi.getDate() + 7); numDomEpi++;
    }

    addM(anoState.iAdv, {id:"dom-advento-1", t:"I Domingo do Advento", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_I_CLASSE, s:"Sl 24. Ad te levavi animam meam... Rm 13,11-14 • Lc 21,25-33", l:LINKS_PAIS["dom-advento-1"], dom:true, p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.TRINDADE }});
    addM(anoState.iiAdv, {id:"dom-advento-2", t:"II Domingo do Advento", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_II_CLASSE, s:"Is 30. Populus Sion... Rm 15,4-13 • Mt 11,2-10", l:LINKS_PAIS["dom-advento-2"], dom:true, p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.TRINDADE }});
    addM(anoState.iiiAdv, {id:"dom-advento-3", t:"III Domingo do Advento (Gaudete)", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_II_CLASSE, s:"Fl 4. Gaudete in Domino semper... Fl 4,4-7 • Jo 1,19-28", l:LINKS_PAIS["dom-advento-3"], dom:true, p: { cor: COR.ROSA, gloria: false, credo: true, prefacio: PREF.TRINDADE }});
    addM(anoState.ivAdv, {id:"dom-advento-4", t:"IV Domingo do Advento", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_II_CLASSE, s:"Is 45. Rorate cæli desuper... 1 Co 4,1-5 • Lc 3,1-6", l:LINKS_PAIS["dom-advento-4"], dom:true, p: { cor: COR.ROXA, gloria: false, credo: true, prefacio: PREF.TRINDADE }});
	
	// ==========================================
    // GERADOR DE FÉRIAS MAIORES DO ADVENTO
    // ==========================================
    let cursorAdv = new Date(anoState.iAdv.getTime());
    cursorAdv.setDate(cursorAdv.getDate() + 1);
    const limiteAdv = new Date(anoState.ano, 11, 23).getTime(); // Limite: 23 de Dez (24 é Vigília)

    while (cursorAdv.getTime() <= limiteAdv) {
        const t = cursorAdv.getTime();
        const ds = cursorAdv.getDay();
        
        // Pula Domingos e Têmporas (que têm missas próprias e já foram ou serão adicionadas)
        if (ds !== 0 && t !== anoState.epochQuaAdv && t !== anoState.epochSexAdv && t !== anoState.epochSabAdv) {
            let numSemana = 1;
            if (t > anoState.ivAdv.getTime()) numSemana = 4;
            else if (t > anoState.iiiAdv.getTime()) numSemana = 3;
            else if (t > anoState.iiAdv.getTime()) numSemana = 2;
            
            const nomesDias = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
            const missasAdvento = {
                1: { s: "Sl 24. Ad te levavi animam meam... Rm 13,11-14 • Lc 21,25-33", l: LINKS_PAIS["dom-advento-1"] },
                2: { s: "Is 30. Populus Sion... Rm 15,4-13 • Mt 11,2-10", l: LINKS_PAIS["dom-advento-2"] },
                3: { s: "Fl 4. Gaudete in Domino semper... Fl 4,4-7 • Jo 1,19-28", l: LINKS_PAIS["dom-advento-3"] },
                4: { s: "Is 45. Rorate cæli desuper... 1 Co 4,1-5 • Lc 3,1-6", l: LINKS_PAIS["dom-advento-4"] }
            };

            addM(new Date(t), {
                id: `feria-advento-sem${numSemana}-dia${ds}`,
                linkPai: `dom-advento-${numSemana}`,
                t: `${nomesDias[ds]} da ${numSemana}ª semana do Advento`,
                prec: PREC.FERIA_MAIOR,
                tipo: TIPO.FERIA,
                semUltEvang: true,
                s: missasAdvento[numSemana].s,
                l: missasAdvento[numSemana].l,
                p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.COMUM }
            });
        }
        cursorAdv.setDate(cursorAdv.getDate() + 1);
    }
	

    if (anoState.epochQuaSet) {
        addM(new Date(anoState.epochQuaSet), {id:"temporas-setembro-qua", t:"Quarta-feira das Têmporas de Setembro", prec:PREC.FERIA_MAIOR, s:"Sl 80. Exsultate Deo, adjutori nostro... Am 9,13-15; Ed 8,1-10 • Mc 9,16-28", l:"", p: { cor: COR.ROXA, gloria: false, credo: false, flectamus: true, prefacio: PREF.COMUM, observacao: "Têmporas" }});
        addM(new Date(anoState.epochSexSet), {id:"temporas-setembro-sex", t:"Sexta-feira das Têmporas de Setembro", prec:PREC.FERIA_MAIOR, s:"Sl 104. Lætetur cor quærentium Dominum... Os 14,2-10 • Lc 7,36-50", l:"", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.COMUM, observacao: "Têmporas" }});
        addM(new Date(anoState.epochSabSet), {id:"temporas-setembro-sab", t:"Sábado das Têmporas de Setembro", prec:PREC.FERIA_MAIOR, s:"Sl 94. Venite, adoremus Deum... Lv 23,26-32; Hb 9,2-12 • Lc 13,6-17", l:"", p: { cor: COR.ROXA, gloria: false, credo: false, flectamus: true, prefacio: PREF.COMUM, observacao: "Têmporas · 6 Lições" }});
    }
    addM(new Date(anoState.epochQuaAdv), {id:"temporas-advento-qua", t:"Quarta-feira das Têmporas do Advento", prec:PREC.FERIA_MAIOR, s:"Is 45. Rorate cæli desuper... Is 7,10-15 • Lc 1,26-38", l:"/2025/12/17-dez-quarta-feira-das-temporas-do.html", p: { cor: COR.ROXA, gloria: false, credo: false, flectamus: true, prefacio: PREF.COMUM, observacao: "Têmporas" }});
    addM(new Date(anoState.epochSexAdv), {id:"temporas-advento-sex", t:"Sexta-feira das Têmporas do Advento", prec:PREC.FERIA_MAIOR, s:"Sl 118. Prope es tu, Domine... Is 11,1-5 • Lc 1,39-47", l:"/2025/12/19-dez-sexta-feira-das-temporas-do.html", p: { cor: COR.ROXA, gloria: false, credo: false, prefacio: PREF.COMUM, observacao: "Têmporas" }});
    addM(new Date(anoState.epochSabAdv), {id:"temporas-advento-sab", t:"Sábado das Têmporas do Advento", prec:PREC.FERIA_MAIOR, s:"Sl 79. Veni, et ostende nobis faciem tuam... Is 19,20-22; 2Ts 2,1-8 • Lc 3,1-6", l:"/2025/12/20-dez-sabado-das-temporas-do-advento.html", p: { cor: COR.ROXA, gloria: false, credo: false, flectamus: true, prefacio: PREF.COMUM, observacao: "Têmporas · 7 Lições" }});

    let achouNome = false;
    for (let d = 2; d <= 5; d++) {
        if (new Date(anoState.ano, 0, d).getDay() === 0) {
            addM(new Date(anoState.ano, 0, d), {id:"nome-jesus", t:"Festa do Santíssimo Nome de Jesus", rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE, dom:true, s:"Fl 2. In nomine Jesu omne genu flectatur... At 4,8-12 • Lc 2,21", l:"/2025/01/liturgia-diaria-05-jan-santissimo-nome.html", p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL }});
            achouNome = true; break;
        }
    }
    if (!achouNome) addM(new Date(anoState.ano, 0, 2), {id:"nome-jesus", t:"Festa do Santíssimo Nome de Jesus", rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE, s:"Fl 2. In nomine Jesu omne genu flectatur... At 4,8-12 • Lc 2,21", l:"/2025/01/liturgia-diaria-05-jan-santissimo-nome.html", p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL }});

    let achouDomEpi = false;
    for (let d = 7; d <= 12; d++) {
        if (new Date(anoState.ano, 0, d).getDay() === 0) {
            addM(new Date(anoState.ano, 0, d), {id:"sagrada-familia", t:"Festa da Sagrada Família", rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE, dom:true, s:"Pr 23. Exsultat gaudio pater justi... Cl 3,12-17 • Lc 2,42-52", l:"/2025/01/liturgia-diaria-12-jan-festa-da-sagrada.html", p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.EPIFANIA, communicantes: "epifania" }});
            achouDomEpi = true; break;
        }
    }
    if (!achouDomEpi) addM(new Date(anoState.ano, 0, 12), {id:"sagrada-familia", t:"Festa da Sagrada Família", rito:RITO.DUPLEX_II, prec:PREC.FESTA_II_CLASSE, s:"Pr 23. Exsultat gaudio pater justi... Cl 3,12-17 • Lc 2,42-52", l:"/2025/01/liturgia-diaria-12-jan-festa-da-sagrada.html", p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.EPIFANIA, communicantes: "epifania" }});

    let achouDomNatal = false;
    for (let d = 26; d <= 31; d++) {
        if (new Date(anoState.ano, 11, d).getDay() === 0) {
            addM(new Date(anoState.ano, 11, d), {id:"dom-oitava-natal", t:"Domingo na Oitava do Natal", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_COMUM, s:"Sb 18. Dum medium silentium tenerent omnia... Gl 4,1-7 • Lc 2,33-40", l:"/2024/12/liturgia-diaria-domingo-dentro-da.html", dom:true, p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal" }});
            achouDomNatal = true; break;
        }
    }
    if (!achouDomNatal) addM(new Date(anoState.ano, 11, 30), {id:"dom-oitava-natal", t:"Missa do Domingo na Oitava do Natal", rito:RITO.SEMIDUPLEX, prec:PREC.DOMINGO_COMUM, s:"Sb 18. Dum medium silentium tenerent omnia... Gl 4,1-7 • Lc 2,33-40", l:"/2024/12/liturgia-diaria-domingo-dentro-da.html", dom:true, p: { cor: COR.BRANCA, gloria: true, credo: true, prefacio: PREF.NATAL, communicantes: "natal" }});
	
	
	
	
	
	
	
	
	
	
	

    Object.values(SANTOS_FIXOS).forEach(lista => lista.forEach(item => { if (!item.tipo) item.tipo = inferirTipo(item); }));

    // Executa o pré-cálculo de Translatio Accidentalis obrigatório
    const diasPorMes = [31, (new Date(anoState.ano, 1, 29).getDate() === 29 ? 29 : 28), 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    for (let m = 0; m < 12; m++) {
        for (let d = 1; d <= diasPorMes[m]; d++) {
            getDiaLiturgicoCache(anoState.ano, m, d);
        }
    }
}

function inferirTipo(item) {
    if (item.tipo) return item.tipo;
    if (item.prec === PREC.DOMINGO_I_CLASSE || item.prec === PREC.DOMINGO_II_CLASSE || item.prec === PREC.DOMINGO_COMUM) return TIPO.DOMINGO;
    if (item.isOitava) return TIPO.OITAVA;
    if (item.prec === PREC.SABADO_BVM) return TIPO.SABADO_BVM;
    if (item.prec === PREC.COMEMORACAO_FIXA) return TIPO.COMEMORACAO;
    if (item.prec === PREC.PRO_ALIQUIBUS_LOCIS) return TIPO.LOCAL;
    if (item.prec === PREC.VIGILIA_COMUM || item.prec === PREC.VIGILIA_MAIOR) return TIPO.VIGILIA;
    if (item.prec === PREC.FERIA_COMUM || item.prec === PREC.FERIA_MAIOR || item.prec === PREC.FERIA_PRIVILEGIADA) return TIPO.FERIA;
    if (item.prec === PREC.INFRA_OCTAVAM_PRIV_1_ORDEM || item.prec === PREC.INFRA_OCTAVAM || item.prec === PREC.INFRA_OCTAVAM_PRIV_2_ORDEM || item.prec === PREC.INFRA_OCTAVAM_PRIV_3_ORDEM) return TIPO.OITAVA;
    if (item.prec >= PREC.FESTA_SIMPLEX) return TIPO.FESTA;
    return TIPO.FERIA;
}

function calcularDiaLiturgico(itens) {
    if (!itens.length) return { principal: null, perdedores: [] };
    const ordenados = [...itens].sort((a, b) => {
        if (a.isVigAscensao && b.isLitania) return -1;
        if (b.isVigAscensao && a.isLitania) return 1;
        const aO1 = a.prec === PREC.INFRA_OCTAVAM_PRIV_1_ORDEM, bO1 = b.prec === PREC.INFRA_OCTAVAM_PRIV_1_ORDEM;
        const aI = (a.prec || 0) >= PREC.FESTA_II_CLASSE, bI = (b.prec || 0) >= PREC.FESTA_II_CLASSE;
        if (aO1 && bI) return -1; if (bO1 && aI) return 1;
        if (b.prec !== a.prec) return (b.prec || 0) - (a.prec || 0);
        if ((a.primaria ? 1 : 0) !== (b.primaria ? 1 : 0)) return (b.primaria ? 1 : 0) - (a.primaria ? 1 : 0);
        if ((a.dignitas || 0) !== (b.dignitas || 0)) return (b.dignitas || 0) - (a.dignitas || 0);
        if ((a.isOitava ? 1 : 0) !== (b.isOitava ? 1 : 0)) return (b.isOitava ? 1 : 0) - (a.isOitava ? 1 : 0);
        if (a.tipo === TIPO.DOMINGO && b.tipo !== TIPO.DOMINGO) return -1;
        if (b.tipo === TIPO.DOMINGO && a.tipo !== TIPO.DOMINGO) return 1;
        if (a.isTransferred && !b.isTransferred) return 1;
        if (!a.isTransferred && b.isTransferred) return -1;
        return 0;
    });

    let principal = ordenados[0];
    const perdedores = [];
    ordenados.slice(1).forEach(item => {
        let omitido = false, transferido = false;
        const iPrec = item.prec || 0;
        const pPrec = principal.prec || 0;
        const iTipo = item.tipo, isFeriaMaior = (iTipo === TIPO.FERIA && iPrec >= PREC.FERIA_MAIOR);
        
        if (iTipo === TIPO.FESTA && iPrec >= PREC.FESTA_II_CLASSE) {
            transferido = true;
        } else {
            if (pPrec >= PREC.FESTA_I_CLASSE) {
                if (!isFeriaMaior && iPrec < PREC.FESTA_II_CLASSE && iTipo !== TIPO.DOMINGO) omitido = true;
                if (iTipo === TIPO.OITAVA && iPrec <= PREC.INFRA_OCTAVAM) omitido = true;
            } else if (pPrec === PREC.INFRA_OCTAVAM_PRIV_1_ORDEM) {
                if (!isFeriaMaior && iTipo !== TIPO.DOMINGO) { if (iTipo === TIPO.OITAVA || iPrec === PREC.SABADO_BVM) omitido = true; }
            } else if (pPrec === PREC.FESTA_II_CLASSE) {
                if (iTipo === TIPO.OITAVA && iPrec <= PREC.INFRA_OCTAVAM) omitido = true;
                if (iPrec === PREC.SABADO_BVM) omitido = true;
            } else if (pPrec === PREC.DOMINGO_II_CLASSE) {
                if (!isFeriaMaior && iPrec <= PREC.INFRA_OCTAVAM && iTipo !== TIPO.DOMINGO) omitido = true;
                if (iPrec === PREC.SABADO_BVM) omitido = true;
            } else if (pPrec === PREC.INFRA_OCTAVAM_PRIV_2_ORDEM) {
                if (!isFeriaMaior && iPrec === PREC.INFRA_OCTAVAM && iTipo !== TIPO.DOMINGO) omitido = true;
                if (iPrec === PREC.SABADO_BVM) omitido = true;
            } else if (pPrec === PREC.INFRA_OCTAVAM_PRIV_3_ORDEM) {
                if (iPrec === PREC.FESTA_SEMIDUPLEX && iTipo !== TIPO.DOMINGO) omitido = true;
                if (iPrec === PREC.INFRA_OCTAVAM && iTipo !== TIPO.DOMINGO) omitido = true;
                if (iPrec === PREC.SABADO_BVM) omitido = true;
            } else if (pPrec >= PREC.FESTA_SEMIDUPLEX) {
                if (iPrec === PREC.SABADO_BVM) omitido = true;
            }
            if (pPrec >= PREC.VIGILIA_COMUM && iPrec === PREC.SABADO_BVM) omitido = true;
            if (iPrec === PREC.FERIA_COMUM) omitido = true;
            if (iPrec === PREC.VIGILIA_COMUM) {
                if (principal.tipo === TIPO.DOMINGO || pPrec >= PREC.FESTA_I_CLASSE || pPrec === PREC.FERIA_PRIVILEGIADA || (principal.tipo === TIPO.OITAVA && pPrec >= PREC.INFRA_OCTAVAM_PRIV_3_ORDEM)) omitido = true;
            }
            if (ordenados.some(i => i.isPedroPaulo) && item.isPedroPaulo && pPrec < PREC.FESTA_I_CLASSE) omitido = false;
        }
        if (transferido) { item.isTransferred = true; filaTransferencia.push(item); }
        else { perdedores.push({ item, omitido }); }
    });

    if (principal && (principal.prec || 0) < PREC.FERIA_COMUM) { perdedores.push({ item: principal, omitido: false }); principal = null; }

    perdedores.sort((a, b) => {
        if (a.item.isVigAscensao && b.item.isLitania) return -1;
        if (b.item.isVigAscensao && a.item.isLitania) return 1;
        const aFeria = a.item.tipo === TIPO.FERIA && (a.item.prec || 0) >= PREC.FERIA_MAIOR;
        const bFeria = b.item.tipo === TIPO.FERIA && (b.item.prec || 0) >= PREC.FERIA_MAIOR;
        if (aFeria && !bFeria) return -1; if (!aFeria && bFeria) return 1;
        return (b.item.isPedroPaulo ? 1 : 0) - (a.item.isPedroPaulo ? 1 : 0) || (b.item.prec || 0) - (a.item.prec || 0);
    });

    let numCom = 1, ultimoEvangelho = null;
    perdedores.forEach(p => {
        if (!p.omitido) {
            p.numCom = numCom++;
            if (!ultimoEvangelho && !p.item.semUltEvang) {
                const isDomVigFeria = (p.item.tipo === TIPO.DOMINGO) || (p.item.tipo === TIPO.FERIA && (p.item.prec || 0) >= PREC.FERIA_MAIOR) || (p.item.tipo === TIPO.VIGILIA);
                const isFestaPropria = (p.item.tipo === TIPO.FESTA && p.item.p && (p.item.p.comum === COMUM.PROPRIA || p.item.p.evangelhoProprio === true));
                if (isDomVigFeria || isFestaPropria) { ultimoEvangelho = p.item.t; }
            }
        }
    });
    if (principal) principal.ultimoEvangelho = ultimoEvangelho;
    return { principal, perdedores };
}

function obterSabadoBVM(t, mesNum, dia) {
    if (t >= anoState.iAdv.getTime() && t < anoState.epochNatal) return { s: "Is 45. Rorate, cæli, desuper... Is 7,10-15 • Lc 1,26-38", l: "/2025/06/missa-rorate-miss-de-sancta-maria-in.html" };
    if ((mesNum === 11 && dia >= 25) || mesNum === 0 || (mesNum === 1 && dia <= 2)) return { s: "Sl 44. Vultum tuum deprecabuntur... Tt 3,4-7 • Lc 2,15-20", l: "/2025/01/liturgia-diaria-11-jan-sancta-maria-in.html" };
    if (t >= new Date(anoState.ano, 1, 3).getTime() && t < anoState.epochQuaSanta) return { s: "Sedul. Salve, sancta parens... Eclo 24,14-16 • Lc 11,27-28", l: "/2026/04/sabado-de-nossa-senhora-iii.html" };
    if (t >= anoState.epochPascoa && t < anoState.epochPentecostes) return { s: "Sedul. Salve, sancta parens... Eclo 24,14-16 • Jo 19,25-27", l: "/2025/07/missa-comum-das-festas-da-bem.html" };
    return { s: "Sedul. Salve, sancta parens... Eclo 24,14-16 • Lc 11,27-28", l: "/2024/09/missa-salve-commune-festorum-b-mari.html" };
}

function getDiaLiturgicoCache(ano, mesNum, dia) {
    const keyCache = `${ano}-${mesNum + 1}-${dia}`;
    if (cacheDias.has(keyCache)) return cacheDias.get(keyCache);
    const key = `${mesNum + 1}-${dia}`, dataObj = new Date(ano, mesNum, dia), t = dataObj.getTime(), ds = dataObj.getDay();
    const mv = moveis[key] || [], fx = SANTOS_FIXOS[key] || [];
    const itens = [...filaTransferencia, ...mv, ...fx]; filaTransferencia = [];
    const emTempoEspecial = t >= anoState.epochCinzas && t <= dP(6).getTime();
    const emPentec = t >= anoState.epochPentecostes && t <= anoState.epochFimOitPent;
    const emAscensao = t >= anoState.epochAscensao && t <= anoState.epochFimAscensao;
    const emCorpus = t >= anoState.epochCorpus && t <= anoState.epochFimCorpus;
    const emCoracao = t >= anoState.epochCoracao && t <= anoState.epochFimCoracao;
    if (ds === 6 && !emTempoEspecial && !emPentec && !emAscensao && !emCorpus && !emCoracao) {
		if (!itens.some(i => i.prec >= PREC.VIGILIA_COMUM)) {
            const bvmInfo = obterSabadoBVM(t, mesNum, dia);
            itens.unshift({ t: "Sábado de Nossa Senhora", rito: RITO.SIMPLEX, prec: PREC.SABADO_BVM, tipo: TIPO.SABADO_BVM, s: bvmInfo.s, l: bvmInfo.l, p: { cor: COR.BRANCA, gloria: true, credo: false, prefacio: PREF.BVM, comum: COMUM.BVM } });
        }
    }
    const result = calcularDiaLiturgico(itens);
    result._cor = (result.principal && result.principal.p && result.principal.p.cor) ? result.principal.p.cor : obterCorTempo(t, mesNum, dia);
    result._t = t;
    
    // PREVENÇÃO DE LOOP: Salvar no cache ANTES de procurar o passado
    cacheDias.set(keyCache, result); 

    // MÁQUINA DE ESTADO: INJEÇÃO DE MISSA RESUMPTA (Opção para dias livres)
    if (ds > 0 && (dia - ds) > 0 && result.principal && result.principal.prec <= PREC.SABADO_BVM) {
        let isFirstFree = true;
        const prevSunday = getDiaLiturgicoCache(ano, mesNum, dia - ds);
        if (prevSunday.principal && prevSunday.principal.tipo !== TIPO.DOMINGO) {
            const domingoImpedido = [...prevSunday.perdedores.map(p => p.item), prevSunday.principal].find(i => i && i.tipo === TIPO.DOMINGO);
            if (domingoImpedido) {
                // Checa se algum dia anterior nesta mesma semana já roubou a Resumpta
                for (let i = 1; i < ds; i++) {
                    const checkDay = getDiaLiturgicoCache(ano, mesNum, dia - ds + i);
                    if (checkDay.principal && checkDay.principal.prec <= PREC.SABADO_BVM) {
                        isFirstFree = false; break;
                    }
                }
                if (isFirstFree) {
                    const rubResumpta = calcularRubricas(domingoImpedido.p, t, ano, domingoImpedido.prec);
                    rubResumpta.gloria = false; rubResumpta.credo = false; // Resumpta de meio de semana perde Glória e Credo
                    result.missaResumpta = { item: domingoImpedido, rubricas: rubResumpta };
                }
            }
        }
    }

	if (ds === 0 && result.principal && result.principal.p) result.principal.p.credo = true; return result;
}

function obterCorTempo(t, mes, dia) {
    if (t === anoState.epochLaetare || t === anoState.iiiAdv.getTime()) return COR.ROSA;
    if (t === anoState.epochSextaSanta) return COR.PRETA;
    if (t === anoState.epochQuintaSanta || t === anoState.epochSabadoSanto) return COR.BRANCA;
    if (t === anoState.epochRamosEntrada) return COR.VERMELHA;
    if (t >= anoState.epochSegSanta && t <= anoState.epochQuaSanta) return COR.ROXA;
    if (t >= anoState.epochPentecostes && t <= anoState.epochFimOitPent) return COR.VERMELHA;
    if (t >= anoState.epochPascoa && t < anoState.epochPentecostes) return COR.BRANCA;
    if ((mes === 11 && dia >= 25) || (mes === 0 && dia <= 13)) return COR.BRANCA;
    if (t >= anoState.epochSeptuagesima && t < anoState.epochPascoa) return COR.ROXA;
    if (t >= anoState.iAdv.getTime() && t < anoState.epochNatal) return COR.ROXA;
    if (anoState.epochQuaSet && (t === anoState.epochQuaSet || t === anoState.epochSexSet || t === anoState.epochSabSet)) return COR.ROXA;
    if (t === anoState.epochQuaAdv || t === anoState.epochSexAdv || t === anoState.epochSabAdv) return COR.ROXA;
    return COR.VERDE;
}

function aplicarHerancaOitava(r, t, ano) {
    const isWithin = (inicioT, dias) => t >= inicioT && t <= inicioT + dias * 86400000;
    const injetar = (pref) => { r.credo = true; if (!PREFACIOS_PROPRIOS.has(r.prefacio)) r.prefacio = pref; };
    if (isWithin(anoState.epochNatal, 7)) injetar(PREF.NATAL);
    if (isWithin(new Date(ano, 0, 6).getTime(), 7)) injetar(PREF.EPIFANIA);
    if (isWithin(anoState.epochPascoa, 7)) injetar(PREF.PASCAL);
    if (isWithin(anoState.epochAscensao, 7)) injetar(PREF.ASCENSAO);
    if (isWithin(anoState.epochPentecostes, 7)) injetar(PREF.PENTECOSTES);
    if (isWithin(anoState.epochCorpus, 7)) injetar(PREF.COMUM);
    if (isWithin(anoState.epochCoracao, 7)) injetar(PREF.CORACAO);
    if (isWithin(new Date(ano, 7, 15).getTime(), 7)) injetar(PREF.BVM);
    if (isWithin(new Date(ano, 10, 1).getTime(), 7)) injetar(PREF.COMUM);
    if (isWithin(new Date(ano, 11, 8).getTime(), 7)) injetar(PREF.BVM);
    return r;
}

function obterJejumAbstinencia(t, ano, mes, dia) {
    const dow = new Date(ano, mes, dia).getDay(); if (dow === 0) return null;
    if (t === anoState.epochCinzas) return { texto: "Jej. + Abst.", classe: "jej-abst-total" };
    if (t > anoState.epochCinzas && t < anoState.epochRamosEntrada) return { texto: (dow === 5 || dow === 6) ? "Jej. + Abst." : "Jej.", classe: (dow === 5 || dow === 6) ? "jej-abst-total" : "jej-abst-jej" };
    if (t >= anoState.epochSegSanta && t <= anoState.epochSabadoSanto) return { texto: (t === anoState.epochSextaSanta || t === anoState.epochSabadoSanto) ? "Jej. + Abst." : "Jej.", classe: (t === anoState.epochSextaSanta || t === anoState.epochSabadoSanto) ? "jej-abst-total" : "jej-abst-jej" };
    if (t === dP(48).getTime() || t === dP(52).getTime() || t === dP(54).getTime() || t === dP(55).getTime()) return { texto: "Jej. + Abst.", classe: "jej-abst-total" };
    if (anoState.epochQuaSet && (t === anoState.epochQuaSet || t === anoState.epochSexSet || t === anoState.epochSabSet)) return { texto: "Jej. + Abst.", classe: "jej-abst-total" };
    if (t === anoState.epochQuaAdv || t === anoState.epochSexAdv || t === anoState.epochSabAdv) return { texto: "Jej. + Abst.", classe: "jej-abst-total" };
    if ((mes === 9 && dia === 31) || (mes === 11 && dia === 7) || (mes === 11 && dia === 24)) return { texto: "Jej. + Abst.", classe: "jej-abst-total" };
    if (dow === 5) return { texto: "Abst.", classe: "jej-abst-abst" }; return null;
}

function ehPreceito(t, ano, mes, dia) {
    if ((mes === 11 && dia === 25) || (mes === 0 && dia === 1) || (mes === 0 && dia === 6) || (mes === 7 && dia === 15) || (mes === 11 && dia === 8) || (mes === 5 && dia === 29) || (mes === 2 && dia === 19) || (mes === 10 && dia === 1)) return true;
    if (t === anoState.epochAscensao || t === anoState.epochCorpus) return true; return false;
}

// =========================================================
// TABELA ÚNICA DE LINKS DA EPIFANIA (1 a 6)
// =========================================================
const linksEpi = {
    1: "/2025/01/liturgia-diaria-10-jan-quinto-dia-na.html",
    2: "/2025/01/liturgia-diaria-19-jan-ii-domingo.html",
    3: "/2025/01/liturgia-diaria-26-jan-iii-domingo.html",
    4: "/2026/01/iv-domingo-depois-da-epifania.html",
    5: "/2025/02/liturgia-diaria-09-fev-v-domingo-depois.html",
    6: "/"
};

const missaIDomEpifania = {
    id: "dom-epifania-1",
    t: "I Domingo depois da Epifania",
    tipo: TIPO.DOMINGO,
    s: "Sl 99. In excélso throno vidi sedére virum... Rm 12,1-5 • Lc 2,42-52",
    l: linksEpi[1] || "/",
    p: { cor: COR.VERDE, gloria: false, credo: false, prefacio: PREF.COMUM }
};

function buscarDominanteDaSemana(ano, mesNum, dia) {
    const keyCache = `${ano}-${mesNum + 1}-${dia}`;
    if (cacheDominante.has(keyCache)) return cacheDominante.get(keyCache);

    // REGRA LITÚRGICA: Férias entre o fim da Oitava (14/jan) e o II Domingo retomam o I Domingo (In excelso throno)
    if (mesNum === 0 && dia >= 14) {
        let dII = new Date(ano, 0, 14);
        while (dII.getDay() !== 0) dII.setDate(dII.getDate() + 1);
        if (dia < dII.getDate()) {
            const res = { item: missaIDomEpifania };
            cacheDominante.set(keyCache, res);
            return res;
        }
    }

    const keyProprio = `${mesNum + 1}-${dia}`, oitavaLocal = [...(moveis[keyProprio] || []), ...(SANTOS_FIXOS[keyProprio] || [])].find(i => i.prec === PREC.INFRA_OCTAVAM_PRIV_2_ORDEM || i.prec === PREC.INFRA_OCTAVAM_PRIV_3_ORDEM);
    if (oitavaLocal) { const res = { item: oitavaLocal }; cacheDominante.set(keyCache, res); return res; }
    let result = null;
    for (let back = 1; back <= 7; back++) {
        const cursor = new Date(ano, mesNum, dia - back);
        if (cursor.getFullYear() !== ano) break; if (cursor.getDay() !== 0) continue;
        // Agora busca estritamente TIPO.DOMINGO, ignorando Festas (que usam dom:true apenas para cor)
        const dom = [...(moveis[`${cursor.getMonth() + 1}-${cursor.getDate()}`] || []), ...(SANTOS_FIXOS[`${cursor.getMonth() + 1}-${cursor.getDate()}`] || [])].find(i => i.tipo === TIPO.DOMINGO);
        if (dom) { result = { item: dom, chaveData: `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}` }; break; }
    }
    cacheDominante.set(keyCache, result); return result;
}

function badgeFeria(prec) {
    if (prec === PREC.FERIA_PRIVILEGIADA) return "Fér. priv."; if (prec === PREC.FERIA_MAIOR) return "Fér. maior"; if (prec === PREC.VIGILIA_MAIOR) return "Vig. maior"; if (prec === PREC.VIGILIA_COMUM) return "Vigília";
    if (prec === PREC.INFRA_OCTAVAM || prec === PREC.INFRA_OCTAVAM_PRIV_2_ORDEM || prec === PREC.INFRA_OCTAVAM_PRIV_3_ORDEM) return "Infra oct."; return "Féria";
}

function badgeFeriaAnonima(t) {
    if (t >= anoState.epochSegSanta && t <= anoState.epochSabadoSanto) return "Fér. priv.";
    if ((t > anoState.epochCinzas && t < anoState.epochSegSanta) || (t >= anoState.iAdv.getTime() && t < anoState.epochNatal)) return "Fér. maior";
    if ((t > anoState.epochAscensao && t <= anoState.epochFimAscensao) || (t > anoState.epochCorpus && t <= anoState.epochFimCorpus) || (t > anoState.epochCoracao && t <= anoState.epochFimCoracao)) return "Infra oct.";
    return "Féria";
}

function calcularRubricas(base, t, ano, prec) {
    if (!base || typeof base === "string") return base;
    const prefacioBase = base.prefacio;
    let r = aplicarHerancaOitava(Object.assign({}, base), t, ano);
    const emSeptuagesima = t >= anoState.epochSeptuagesima && t < anoState.epochSabadoSanto, emCinzas = t >= anoState.epochCinzas && t < anoState.epochSabadoSanto, emPascoa = t >= anoState.epochPascoa && t < anoState.epochFimOitPent, emAdvento = t >= anoState.iAdv.getTime() && t < anoState.epochNatal;
    const isFeriaOuVigilia = prec === PREC.FERIA_MAIOR || prec === PREC.FERIA_COMUM || prec === PREC.VIGILIA_COMUM || prec === PREC.VIGILIA_MAIOR || prec === PREC.FERIA_PRIVILEGIADA;
    r._gradual = r._gradual || (emSeptuagesima ? (r.tratoproprio ? "trato_proprio" : "trato") : (emAdvento ? (isFeriaOuVigilia ? "gradual" : "aleluia") : (t === dP(48).getTime() ? "trato" : (emPascoa ? "duplo" : "gradual"))));
    if (!PREFACIOS_PROPRIOS.has(r.prefacio) && prefacioBase === PREF.COMUM) {
        if (emCinzas) r.prefacio = PREF.QUARESMA; if (emPascoa) r.prefacio = PREF.PASCAL; if (t === anoState.epochAscensao || (t > anoState.epochAscensao && t < dP(48).getTime())) r.prefacio = PREF.ASCENSAO; if (t >= anoState.epochPentecostes && t < anoState.epochFimOitPent) r.prefacio = PREF.PENTECOSTES;
    }
    if ((t >= anoState.epochNatal && t <= new Date(ano, 11, 31).getTime()) || t === new Date(ano, 0, 1).getTime()) r.communicantes = "natal";
    if (t >= new Date(ano, 0, 6).getTime() && t <= new Date(ano, 0, 13).getTime()) r.communicantes = "epifania";
    if (t === anoState.epochQuintaSanta) r.communicantes = "quintafeira";
    if (t >= anoState.epochSabadoSanto && t <= dP(6).getTime()) r.communicantes = "pascal";
    if (t >= anoState.epochAscensao && t <= anoState.epochFimAscensao) r.communicantes = "ascensao";
    if (t >= dP(48).getTime() && t <= dP(55).getTime()) r.communicantes = "pentecostes";
    r._conclusao = r.prefacio === PREF.DEFUNTOS ? "requiem" : (!r.gloria ? "benedicamus" : "ite");
    return r;
}

// =========================================================
// RODAR O MOTOR IMEDIATAMENTE (Expor Cor de Hoje)
// =========================================================
(function() {
    try {
        const _hoje = new Date();
        prepararMotorLiturgico(_hoje.getFullYear());
        const infoHoje = getDiaLiturgicoCache(_hoje.getFullYear(), _hoje.getMonth(), _hoje.getDate());
        window.corLiturgicaHoje = infoHoje._cor;
    } catch(e) {
        window.corLiturgicaHoje = "vm"; // fallback
    }
})();

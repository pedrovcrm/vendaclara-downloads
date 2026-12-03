/* VendaClara Check · motor do navegador.
 *
 * Porte FIEL de vendaclara/intel/auditor.py (num, data, ler_csv, juntar_liberacoes) e de
 * vendaclara/intel/diagnostico_rel.py (validar, categoria, resumir). O motor Python é a referência:
 * tests/test_check_equivalencia.py roda os dois nos mesmos arquivos e exige o mesmo resultado.
 * Qualquer mudança aqui precisa da mesma mudança lá (e vice-versa).
 *
 * Processamento 100% local: este arquivo não faz nenhuma requisição de rede e não guarda nada.
 */
(function (raiz) {
  "use strict";

  // ------------------------------------------------------------ arredondamento e formato iguais ao Python
  function arred(x, casas) {
    // round(x, casas) do Python: meio-a-par sobre o valor binário exato
    if (!isFinite(x)) return x;
    var s = x.toFixed(casas);
    var exato = Math.abs(x).toFixed(Math.min(100, casas + 60));
    var resto = exato.slice(exato.indexOf(".") + 1 + casas);
    if (/^50*$/.test(resto)) { // empate exato: escolhe o dígito par
      var p = Math.pow(10, casas);
      var t = Math.trunc(Math.abs(x) * p);
      var r = (t % 2 === 0 ? t : t + 1) / p;
      s = r.toFixed(casas);
      if (x < 0) s = "-" + s;
    }
    return Number(s);
  }

  function fixo(x, casas) { // f"{x:.Nf}" do Python
    var v = arred(x, casas);
    return (x < 0 && (v < 0 || Object.is(v, -0)) ? "-" : "") + Math.abs(v).toFixed(casas);
  }

  function brl(v) {
    if (v === null || v === undefined) return "—";
    var s = fixo(Math.abs(v), 2);
    var partes = s.split(".");
    var int = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    var t = "R$ " + int + "," + partes[1];
    return v < -0.004 ? "− " + t : t;
  }

  function pct1(x) { return fixo(x * 100, 1).replace(".", ",") + "%"; } // f"{x:.1%}" com vírgula

  // ------------------------------------------------------------ leitura
  var NUMERO = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;

  function num(v) {
    if (v === null || v === undefined) return 0.0;
    var s = strip(String(v)).split("R$").join("").split(" ").join("").split(" ").join("");
    if (!s || ["nan", "none", "null", "-"].indexOf(s.toLowerCase()) >= 0) return 0.0;
    var neg = s.charAt(0) === "(" && s.charAt(s.length - 1) === ")";
    s = s.replace(/^[()]+|[()]+$/g, "");
    if (s.indexOf(",") >= 0 && s.indexOf(".") >= 0) {
      s = s.lastIndexOf(",") > s.lastIndexOf(".") ? s.split(".").join("").split(",").join(".") : s.split(",").join("");
    } else if (s.indexOf(",") >= 0) {
      s = s.split(",").join(".");
    } else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) {
      s = s.split(".").join("");
    }
    if (!NUMERO.test(s)) throw new Error("valor numérico inválido");
    var x = parseFloat(s);
    return neg ? -x : x;
  }

  function dataISO(v) {
    if (!v) return null;
    var s = strip(String(v)).slice(0, 10), m, a, me, d;
    if ((m = /^(\d{4})-(1[0-2]|0[1-9]|[1-9])-(3[01]|[12]\d|0[1-9]|[1-9])$/.exec(s))) { a = +m[1]; me = +m[2]; d = +m[3]; }
    else if ((m = /^(3[01]|[12]\d|0[1-9]|[1-9])\/(1[0-2]|0[1-9]|[1-9])\/(\d{4})$/.exec(s))) { d = +m[1]; me = +m[2]; a = +m[3]; }
    else return null;
    var dt = new Date(Date.UTC(a, me - 1, d));
    if (a < 1 || dt.getUTCFullYear() !== a || dt.getUTCMonth() !== me - 1 || dt.getUTCDate() !== d) return null;
    return String(a).padStart(4, "0") + "-" + String(me).padStart(2, "0") + "-" + String(d).padStart(2, "0");
  }

  function decodificar(bytes) {
    // bytes: Uint8Array. Igual ao Python: UTF-8 (sem BOM) ou, se inválido, latin-1 (ISO-8859-1, não windows-1252)
    try {
      var t = new TextDecoder("utf-8", { fatal: true, ignoreBOM: false }).decode(bytes);
      return t;
    } catch (e) {
      var out = [], i, pedaco = 8192;
      for (i = 0; i < bytes.length; i += pedaco) out.push(String.fromCharCode.apply(null, bytes.subarray(i, i + pedaco)));
      return out.join("");
    }
  }

  var LIMITE_CAMPO = 131072; // csv.field_size_limit() padrão do Python

  function registrosCSV(texto, sep) {
    // máquina de estados equivalente ao csv do Python (dialeto excel, não estrito, leitura por linhas terminadas em \n)
    var regs = [], campos = [], campo = "", est = 0, tem = false, i, c, n = texto.length;
    // est: 0 início de campo, 1 campo, 2 entre aspas, 3 aspas fechadas dentro de campo entre aspas
    function fimCampo() {
      if (campo.length > LIMITE_CAMPO) throw new Error("campo maior que o limite");
      campos.push(campo); campo = "";
    }
    function fimReg() { if (tem) { fimCampo(); regs.push(campos); } campos = []; campo = ""; tem = false; }
    function quebra(i) { // \n, \r\n ou \r no fim do texto encerram o registro; \r solto no meio é erro (como no Python)
      if (texto.charAt(i) === "\r") {
        if (i + 1 < n && texto.charAt(i + 1) !== "\n") throw new Error("quebra de linha inválida (\\r) fora de aspas");
        fimReg(); est = 0; return i + 1 < n ? i + 1 : i;
      }
      fimReg(); est = 0; return i;
    }
    for (i = 0; i < n; i++) {
      c = texto.charAt(i);
      if (est === 0) {
        if (c === "\n" || c === "\r") i = quebra(i);
        else if (c === '"') { est = 2; tem = true; }
        else if (c === sep) { fimCampo(); tem = true; }
        else { campo += c; est = 1; tem = true; }
      } else if (est === 1) {
        if (c === sep) { fimCampo(); est = 0; }
        else if (c === "\n" || c === "\r") i = quebra(i);
        else campo += c;
      } else if (est === 2) {
        if (c === '"') est = 3; else campo += c;
      } else {
        if (c === '"') { campo += '"'; est = 2; }
        else if (c === sep) { fimCampo(); est = 0; }
        else if (c === "\n" || c === "\r") i = quebra(i);
        else { campo += c; est = 1; }
      }
    }
    fimReg();
    return regs;
  }

  // str.strip() do Python: mesmos caracteres de espaço (o \s do JavaScript inclui \ufeff e não inclui \x1c-\x1f nem \x85)
  var PYWS = "[\\t\\n\\v\\f\\r \\u001c-\\u001f\\u0085\\u00a0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000]";
  var RE_STRIP = new RegExp("^" + PYWS + "+|" + PYWS + "+$", "g");
  function strip(s) { return s.replace(RE_STRIP, ""); }

  function lerCSV(entrada) {
    var texto = typeof entrada === "string" ? entrada : decodificar(entrada);
    if (texto.charCodeAt(0) === 0xfeff) texto = texto.slice(1);
    var amostra = texto.slice(0, 3000);
    var sep = (amostra.split(";").length - 1) > (amostra.split(",").length - 1) ? ";" : ",";
    var regs = registrosCSV(texto.replace(/^﻿+/, ""), sep);
    if (!regs.length) return [];
    var cab = regs[0].map(function (k) { return strip(k).toUpperCase(); });
    var out = [];
    for (var r = 1; r < regs.length; r++) {
      var o = {}, linha = regs[r];
      for (var j = 0; j < cab.length; j++) o[cab[j]] = j < linha.length ? strip(linha[j]) : "";
      out.push(o);
    }
    return out;
  }

  function g(l, k) { var v = l[k]; return v === undefined || v === null ? "" : v; }
  function gn(l, k) { return Object.prototype.hasOwnProperty.call(l, k) ? l[k] : null; } // l.get(k) do Python: None se a coluna não existe

  function juntarLiberacoes(arquivos) {
    var vistas = new Set(), linhas = [], dup = 0, datas = [];
    arquivos.forEach(function (arq) {
      var ocorr = new Map();
      arq.forEach(function (l) {
        var base = JSON.stringify([gn(l, "SOURCE_ID"), gn(l, "RECORD_TYPE"), gn(l, "DESCRIPTION"), gn(l, "DATE"), gn(l, "ORDER_ID"), gn(l, "PACK_ID"),
          gn(l, "EXTERNAL_REFERENCE"), arred(num(l.NET_CREDIT_AMOUNT), 2), arred(num(l.NET_DEBIT_AMOUNT), 2)]);
        var n = (ocorr.get(base) || 0) + 1;
        ocorr.set(base, n);
        var chave = base + "#" + n;
        if (vistas.has(chave)) { dup += 1; return; }
        vistas.add(chave);
        linhas.push(l);
        var d = dataISO(l.DATE);
        if (d) datas.push(d);
      });
    });
    datas.sort();
    return [linhas, { inicio: datas.length ? datas[0] : null, fim: datas.length ? datas[datas.length - 1] : null,
      linhas: linhas.length, duplicadas_ignoradas: dup, arquivos: arquivos.length }];
  }

  // ------------------------------------------------------------ resumo (diagnostico_rel.resumir)
  var NUM_CAMPOS = ["NET_CREDIT_AMOUNT", "NET_DEBIT_AMOUNT", "GROSS_AMOUNT", "MP_FEE_AMOUNT", "FINANCING_FEE_AMOUNT", "SHIPPING_FEE_AMOUNT",
    "COUPON_AMOUNT", "TAXES_AMOUNT"];
  var COLUNAS_MINIMAS = ["DATE", "RECORD_TYPE", "DESCRIPTION", "NET_CREDIT_AMOUNT", "NET_DEBIT_AMOUNT", "GROSS_AMOUNT"];
  var COLUNAS_VENDA = ["ORDER_ID", "PACK_ID", "EXTERNAL_REFERENCE"];
  var COLUNAS_CUSTO = ["MP_FEE_AMOUNT", "SHIPPING_FEE_AMOUNT", "FINANCING_FEE_AMOUNT"];
  var CAMPOS_VENDA = ["bruto", "tarifa", "envio", "parcelamento", "cupom", "impostos_ml", "reembolsos", "retido", "posteriores", "liquido"];
  var TETO_ENVIO_10KG = [38.25, 45.05, 51.95, 58.75, 65.85]; // tabela oficial (art. 40538), 10 kg, colunas a partir de R$ 79
  var FAIXA_MAX = 0.19;
  var RECUPERAVEL = "Nenhum valor é apresentado como recuperável: o relatório de Liberações sozinho não comprova cobrança indevida. " +
    "Os valores a investigar precisam ser conferidos no detalhe de cada venda e, se for o caso, com o Mercado Livre.";
  var LIMITACOES = [
    "O relatório de Liberações mostra o dinheiro liberado; não traz o produto vendido, o peso do pacote nem a categoria. Por isso a " +
    "conferência de tarifa e de envio aqui é por faixas oficiais, não por anúncio.",
    "Margem e produtos deficitários só aparecem quando você informa o custo de cada venda (planilha opcional).",
    "Publicidade (Product Ads) não aparece no relatório de Liberações: só entra se você informar o gasto do período, e o resultado é " +
    "uma proporção sobre as vendas, não o retorno de cada campanha.",
    "Divergências são pontos a conferir, não cobranças indevidas: podem ter explicação legítima (custo fixo, campanha, medidas do pacote).",
    "Datas previstas de liberação não estão no relatório; o diagnóstico não afirma atraso de pagamento."
  ];

  function validar(linhas) {
    var cols = new Set();
    linhas.forEach(function (l) { Object.keys(l).forEach(function (k) { cols.add(k); }); });
    return { linhas: linhas.length, faltando: COLUNAS_MINIMAS.filter(function (c) { return !cols.has(c); }),
      sem_identificador: !COLUNAS_VENDA.some(function (c) { return cols.has(c); }),
      sem_detalhe_de_custos: COLUNAS_CUSTO.filter(function (c) { return !cols.has(c); }) };
  }

  function valida(l) {
    try { NUM_CAMPOS.forEach(function (c) { num(l[c]); }); return true; } catch (e) { return false; }
  }

  function desc(l) { return strip(g(l, "DESCRIPTION")).toLowerCase(); }
  function liq(l) { return arred(num(l.NET_CREDIT_AMOUNT) - num(l.NET_DEBIT_AMOUNT), 2); }

  function categoria(d) {
    if (d === "payment") return "venda";
    if (d === "refund" || d === "shipping_refund") return "reembolso";
    if (d === "dispute" || d === "chargeback" || d.indexOf("reserve") === 0) return "retido";
    if (d === "shipping" || d === "shipping_cancel") return "envio";
    if (d.indexOf("tax") === 0) return "imposto";
    if (d === "payout" || d.indexOf("pre_payout") === 0 || d.indexOf("pos_payout") === 0) return "saque";
    return "outro";
  }

  function tetoEnvio(bruto) {
    var p = Math.max(bruto, 79.0);
    return TETO_ENVIO_10KG[p < 100 ? 0 : p < 120 ? 1 : p < 150 ? 2 : p < 200 ? 3 : 4];
  }

  function vazio() { var o = {}; CAMPOS_VENDA.forEach(function (c) { o[c] = 0.0; }); return o; }

  function soma(arr) { var s = 0; for (var i = 0; i < arr.length; i++) s += arr[i]; return s; }

  async function codigo(k, anonimizar) {
    if (!anonimizar || !k) return String(k || "—");
    var h = await raiz.crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(k)));
    var hex = Array.prototype.map.call(new Uint8Array(h), function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    return "V-" + hex.slice(0, 6).toUpperCase();
  }


  /* Possíveis lançamentos repetidos dentro de uma mesma venda (ou entre linhas sem número de venda).
     Só débitos (valor líquido negativo) fora a linha da venda. Agrupa por descrição e valor; não remove nada e não muda totais.
     Duplicidade de importação (mesma linha em mais de um arquivo) já é tratada em juntarLiberacoes e não entra aqui.
     Classes: possivel_repeticao (mesma data), semelhantes_datas_diferentes, possivel_compensacao (créditos de mesmo valor
     na mesma venda deixariam no máximo um débito sem par; o vínculo não é confirmado pelo relatório).
     Linhas sem número de venda só se agrupam quando têm o mesmo identificador (SOURCE_ID). */
  async function repetidos(lanc, anonimizar) {
    var out = [];
    var chaves = Array.from(lanc.keys());
    for (var i = 0; i < chaves.length; i++) {
      var k = chaves[i], ls = lanc.get(k), grupos = new Map(), usados = new Set();
      ls.forEach(function (x) {
        if (x.valor >= -0.004) return;
        if (!k && !x.id) return; // sem número de venda e sem identificador: não há referência confiável para agrupar
        var gk = x.desc.toLowerCase() + "|" + fixo(-x.valor, 2) + (k ? "" : "|" + x.id); // sem venda: só o mesmo identificador agrupa
        if (!grupos.has(gk)) grupos.set(gk, []);
        grupos.get(gk).push(x);
      });
      var gks = Array.from(grupos.keys());
      for (var j = 0; j < gks.length; j++) {
        var gr = grupos.get(gks[j]);
        if (gr.length < 2) continue;
        var v = gr[0].valor, estornos = 0;
        ls.forEach(function (x, n) {
          if (estornos < gr.length && x.valor > 0 && !usados.has(n) && Math.abs(x.valor + v) <= 0.005) { usados.add(n); estornos += 1; }
        });
        var semPar = gr.length - estornos, datas = new Set(gr.map(function (x) { return x.data || "?"; }));
        var ids = gr.map(function (x) { return x.id; }).filter(Boolean);
        var classe = semPar <= 1 ? "possivel_compensacao" : (datas.size === 1 && !datas.has("?") ? "possivel_repeticao" : "semelhantes_datas_diferentes");
        out.push({ venda: k ? await codigo(k, anonimizar) : "sem número de venda", classe: classe, descricao: gr[0].desc, valor: arred(v, 2),
          estornos: estornos, mesmoId: ids.length > 1 && new Set(ids).size < ids.length,
          ocorrencias: gr.map(function (x) { return { data: x.data, descricao: x.desc, valor: arred(x.valor, 2), id: anonimizar ? null : (x.id || null) }; }) });
      }
    }
    return out;
  }

  async function resumir(arquivos, anonimizar) {
    var arqsInfo = [], validos = [], invalidas = 0;
    arquivos.forEach(function (arq) {
      var ok = arq.filter(valida), info = validar(arq);
      info.invalidas = arq.length - ok.length;
      invalidas += info.invalidas;
      arqsInfo.push(info);
      validos.push(ok);
    });
    var j = juntarLiberacoes(validos), linhas = j[0], cob = j[1];
    var rel = linhas.filter(function (l) { return (g(l, "RECORD_TYPE") || "release").toLowerCase() === "release"; });
    var grupos = new Map(), semId = vazio(), nSemId = 0, nSaque = 0, lanc = new Map();
    rel.forEach(function (l) {
      var cat = categoria(desc(l));
      if (cat === "saque") { nSaque += 1; return; }
      var k = g(l, "ORDER_ID") || g(l, "PACK_ID") || g(l, "EXTERNAL_REFERENCE"), v;
      if (k) {
        if (!grupos.has(k)) { var n = vazio(); n.linhas = 0; n.data = null; grupos.set(k, n); }
        v = grupos.get(k);
        v.linhas += 1;
      } else { v = semId; nSemId += 1; }
      var lq = liq(l);
      v.liquido += lq;
      if (cat !== "venda") {
        var ck = v === semId ? "" : k;
        if (!lanc.has(ck)) lanc.set(ck, []);
        lanc.get(ck).push({ desc: strip(g(l, "DESCRIPTION")) || "(sem descrição)", natureza: cat, valor: lq, data: dataISO(l.DATE), id: strip(g(l, "SOURCE_ID")) });
      }
      if (cat === "venda") {
        v.bruto += num(l.GROSS_AMOUNT);
        v.tarifa += Math.abs(num(l.MP_FEE_AMOUNT));
        v.envio += Math.abs(num(l.SHIPPING_FEE_AMOUNT));
        v.parcelamento += Math.abs(num(l.FINANCING_FEE_AMOUNT));
        v.cupom += Math.abs(num(l.COUPON_AMOUNT));
        v.impostos_ml += Math.abs(num(l.TAXES_AMOUNT));
        if (v !== semId) v.data = v.data || g(l, "DATE").slice(0, 10);
      } else if (cat === "reembolso") v.reembolsos += -lq;
      else if (cat === "retido") v.retido += -lq;
      else if (cat === "envio") v.envio += -lq;
      else if (cat === "imposto") v.impostos_ml += -lq;
      else v.posteriores += -lq;
    });
    var todos = Array.from(grupos.entries());
    var comVenda = todos.filter(function (e) { return e[1].bruto > 0; });
    var fora = todos.filter(function (e) { return e[1].bruto <= 0; });
    var bruto = soma(comVenda.map(function (e) { return e[1].bruto; }));
    var tot = {};
    CAMPOS_VENDA.forEach(function (c) { tot[c] = arred(soma(todos.map(function (e) { return e[1][c]; })) + semId[c], 2); });
    function pct(x) { return bruto ? arred(x / bruto, 4) : null; }
    var divergencias = [], logisticos = [];
    for (var i = 0; i < todos.length; i++) {
      var k = todos[i][0], v = todos[i][1], cod = await codigo(k, anonimizar);
      if (v.bruto > 0) {
        var tp = v.tarifa / v.bruto;
        if (tp > FAIXA_MAX + 0.005)
          divergencias.push({ venda: cod, o_que: "tarifa de " + pct1(tp) + " do valor, acima da faixa percentual oficial (10% a 19%)",
            explicacoes: "custo fixo por unidade, parcelamento ou venda com várias unidades; confira no detalhe da venda",
            valor: arred(v.tarifa - FAIXA_MAX * v.bruto, 2) });
        var teto = tetoEnvio(v.bruto);
        if (v.envio > teto + 0.01)
          divergencias.push({ venda: cod, o_que: "envio de " + brl(v.envio) + ", acima do maior valor da tabela oficial até 10 kg para esse preço (" + brl(teto) + ")",
            explicacoes: "pacote acima de 10 kg, reputação diferente de verde, produto usado ou medidas corrigidas; confira as medidas do pacote",
            valor: arred(v.envio - teto, 2) });
        if (v.reembolsos > 0 && v.reembolsos > v.bruto - v.tarifa - v.envio + 0.05)
          divergencias.push({ venda: cod, o_que: "reembolsos de " + brl(v.reembolsos) + ", maiores que o líquido recebido na venda",
            explicacoes: "reembolso lançado mais de uma vez ou frete de devolução; confira o detalhe da venda", valor: null });
        if (v.envio / v.bruto >= 0.2)
          logisticos.push({ venda: cod, bruto: arred(v.bruto, 2), envio: arred(v.envio, 2), pct: arred(v.envio / v.bruto, 4) });
      }
      if (v.posteriores > 0.05)
        divergencias.push({ venda: cod, o_que: "cobrança posterior de " + brl(v.posteriores) + (v.bruto > 0 ? "" : " (a venda não está no período do relatório)"),
          explicacoes: "frete de devolução, ajuste de envio ou outra cobrança; confira o motivo no detalhe", valor: arred(v.posteriores, 2) });
    }
    if (semId.posteriores > 0.05)
      divergencias.push({ venda: "sem número de venda", o_que: "cobranças sem número de venda: " + brl(semId.posteriores),
        explicacoes: "tarifa avulsa, ajuste ou cobrança sem vínculo com uma venda; confira no extrato do Mercado Pago",
        valor: arred(semId.posteriores, 2) });
    var repeticoes = await repetidos(lanc, anonimizar);
    repeticoes.forEach(function (x) {
      if (x.classe === "possivel_compensacao") return;
      var base = x.ocorrencias.length + " lançamentos de \"" + x.descricao + "\" de " + brl(-x.valor);
      divergencias.push({ venda: x.venda, tipo: "repetido", classe: x.classe, evidencias: x.ocorrencias,
        o_que: x.classe === "possivel_repeticao" ? "possível lançamento repetido: " + base + " na mesma data" + (x.mesmoId ? ", com o mesmo identificador" : "")
          : "lançamentos semelhantes em datas diferentes: " + base,
        explicacoes: x.classe === "possivel_repeticao" ? "pode ser mais de um item, pacote ou ajuste legítimo; confira se cada lançamento corresponde a um fato diferente"
          : "pode ser ajuste posterior, nova devolução ou cobrança legítima repetida; confira o motivo de cada lançamento",
        valor: null });
    });
    var conciliadas = comVenda.filter(function (e) { return e[1].reembolsos === 0 && e[1].retido === 0 && e[1].posteriores === 0; }).length;
    var investigar = arred(soma(divergencias.filter(function (d) { return d.valor && d.valor > 0; }).map(function (d) { return d.valor; })), 2);
    var orient = [];
    if (divergencias.length)
      orient.push("Abra o detalhe das " + new Set(divergencias.map(function (d) { return d.venda; })).size +
        " venda(s) listadas em divergências e confira tarifa, envio e reembolsos.");
    if (logisticos.length)
      orient.push(logisticos.length + " venda(s) gastaram 20% ou mais do valor com envio: confira peso e medidas do pacote e se o preço está perto de uma faixa (R$ 19, R$ 49, R$ 79).");
    var comp = repeticoes.filter(function (x) { return x.classe === "possivel_compensacao"; }).length;
    if (comp) orient.push(comp + " caso(s) de lançamentos iguais com crédito de mesmo valor na mesma venda: possível compensação, sem vínculo confirmado no relatório; confira no detalhe se o crédito se refere a esse lançamento.");
    if (cob.duplicadas_ignoradas) orient.push(cob.duplicadas_ignoradas + " linha(s) apareceram em mais de um arquivo e foram contadas uma vez só (duplicidade de importação, não de cobrança).");
    if (tot.retido > 0.004) orient.push(brl(tot.retido) + " estão retidos em reclamações ou reservas: acompanhe o encerramento de cada uma.");
    var insuf = [];
    if (!rel.length) insuf.push("Nenhuma linha de liberação (RECORD_TYPE = release) foi encontrada.");
    if (!comVenda.length) insuf.push("Nenhuma venda com valor bruto no período: não há base para percentuais.");
    if (nSemId) insuf.push(nSemId + " linha(s) sem número de venda: entram nos totais, mas não na conferência por venda.");
    if (fora.length) insuf.push(fora.length + " venda(s) só com movimentações posteriores (reembolso, retenção ou cobrança) neste período: a venda original não está no relatório.");
    if (invalidas) insuf.push(invalidas + " linha(s) com valor numérico inválido foram descartadas.");
    arqsInfo.forEach(function (x, n) {
      if (x.faltando.length) insuf.push("Arquivo " + (n + 1) + ": faltam as colunas " + x.faltando.join(", ") + "; confira se é o relatório de Liberações.");
      if (x.sem_detalhe_de_custos.length) insuf.push("Arquivo " + (n + 1) + ": sem as colunas " + x.sem_detalhe_de_custos.join(", ") + "; tarifa, envio e parcelamento ficam incompletos.");
    });
    var vendas = [];
    for (var m = 0; m < comVenda.length; m++) {
      var e = comVenda[m], o = { venda: await codigo(e[0], anonimizar), data: e[1].data };
      CAMPOS_VENDA.forEach(function (c) { o[c] = arred(e[1][c], 2); });
      vendas.push(o);
    }
    logisticos.sort(function (a, b) { return b.pct - a.pct; }); // sort estável, igual ao sorted() do Python
    var percentuais = {};
    ["tarifa", "envio", "parcelamento", "impostos_ml", "reembolsos", "retido", "posteriores", "liquido"].forEach(function (c) { percentuais[c] = pct(tot[c]); });
    return {
      periodo: { inicio: cob.inicio, fim: cob.fim },
      cobertura: Object.assign({}, cob, { vendas: comVenda.length, linhas_sem_venda: nSemId, vendas_fora_do_periodo: fora.length,
        linhas_invalidas: invalidas, saques_ignorados: nSaque, arquivos_info: arqsInfo }),
      totais: tot, percentuais: percentuais, conciliadas: conciliadas, divergencias: divergencias, repeticoes: repeticoes, logisticos: logisticos.slice(0, 15),
      a_investigar: investigar, recuperavel: { valor: null, nota: RECUPERAVEL }, vendas: vendas,
      dados_insuficientes: insuf, orientacoes: orient, limitacoes: LIMITACOES, anonimizado: !!anonimizar
    };
  }

  // proteção ao exportar para planilha: célula que começa com = + - @ tab ou CR vira texto
  function celulaSegura(v) {
    var s = v === null || v === undefined ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }


  /* Resumo neutro para o atendimento do Mercado Livre, de UMA venda marcada para conferir. Usa só o que está no relatório:
     lançamentos da venda e os pontos que o Check marcou. Não calcula valor "esperado", não chama nada de indevido
     e não promete recuperação. Texto gerado no navegador, para o vendedor revisar e copiar; nada é enviado. */
  function resumoSuporte(r, venda) {
    if (!r || r.anonimizado) return null;
    var pontos = r.divergencias.filter(function (d) { return d.venda === venda; });
    if (!pontos.length || venda === "sem número de venda") return null;
    var v = r.vendas.filter(function (x) { return x.venda === venda; })[0], t = [];
    var data = v && v.data && /^\d{4}-\d{2}-\d{2}$/.test(v.data) ? v.data.split("-").reverse().join("/") : null;
    t.push("Olá. Gostaria de entender os lançamentos da venda nº " + venda + (data ? ", de " + data : "") + ".");
    t.push("");
    if (v) {
      t.push("Lançamentos que constam no meu relatório de Liberações do Mercado Pago:");
      [["bruto", "Valor bruto da venda", true], ["tarifa", "Tarifa de venda", true], ["envio", "Custo de envio", true],
       ["parcelamento", "Custo de parcelamento", false], ["cupom", "Cupom", false], ["impostos_ml", "Impostos", false],
       ["reembolsos", "Reembolsos", false], ["retido", "Valor retido", false], ["posteriores", "Cobranças posteriores", false],
       ["liquido", "Líquido", true]].forEach(function (c) {
        if (c[2] || Math.abs(v[c[0]]) > 0.004) t.push("- " + c[1] + ": " + brl(v[c[0]]));
      });
    } else {
      t.push("A venda original não está no período do relatório que analisei; constam apenas lançamentos posteriores.");
    }
    t.push("");
    t.push("O que gostaria de esclarecer:");
    pontos.forEach(function (d) { t.push("- " + d.o_que.charAt(0).toUpperCase() + d.o_que.slice(1) + "."); });
    pontos.filter(function (d) { return d.tipo === "repetido"; }).forEach(function (d) {
      t.push("");
      t.push("Lançamentos que gostaria de confirmar se correspondem a fatos diferentes:");
      d.evidencias.forEach(function (o) {
        var dt = o.data && /^\d{4}-\d{2}-\d{2}$/.test(o.data) ? o.data.split("-").reverse().join("/") : "data não informada";
        t.push("- " + dt + ", \"" + o.descricao + "\", " + brl(o.valor) + (o.id ? ", identificador " + o.id : ", sem identificador no relatório"));
      });
    });
    t.push("");
    t.push("Peço, por favor, o detalhamento desses lançamentos e o motivo de cada um. Se algum deles precisar de revisão, gostaria de saber como solicitar.");
    t.push("");
    t.push("Obrigado.");
    return t.join("\n");
  }

  raiz.VendaClaraCheck = { num: num, dataISO: dataISO, lerCSV: lerCSV, juntarLiberacoes: juntarLiberacoes, validar: validar,
    categoria: categoria, resumir: resumir, brl: brl, arred: arred, celulaSegura: celulaSegura, resumoSuporte: resumoSuporte };
})(typeof globalThis !== "undefined" ? globalThis : this);

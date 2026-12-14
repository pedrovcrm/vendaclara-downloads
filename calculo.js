/* VendaClara: cálculo de quanto sobra de uma venda.
   Arquivo único usado pela calculadora do site e pela extensão do Chrome (copiado para extensao-chrome/ por
   scripts/montar_extensao.py). Mesma lógica de vendaclara/lucro.py (preco_minimo): custos em reais divididos
   por 1 menos a soma dos percentuais. Não altere a fórmula só em um dos lugares. */
(function (raiz) {
  "use strict";

  function n(v) { v = Number(v); return isFinite(v) ? v : 0; }

  /* Entrada: valores em reais (preco, custo, fixa, frete, outros) e em % (tarifa, imposto, ads, meta, tarifa2).
     meta e tarifa2 são opcionais (null/undefined = não calcular). */
  function calcular(e) {
    var p = n(e.preco), c = n(e.custo), t = n(e.tarifa) / 100, f = n(e.fixa), fr = n(e.frete),
        im = n(e.imposto) / 100, o = n(e.outros), a = n(e.ads) / 100;
    var tarifaValor = p * t + f, impostoValor = p * im, outrosValor = o + p * a;
    var sobra = p - tarifaValor - fr - impostoValor - c - outrosValor;
    var absolutos = c + f + fr + o, den = 1 - t - im - a;
    var r = {
      preco: p, tarifaValor: tarifaValor, frete: fr, impostoValor: impostoValor, custo: c, outrosValor: outrosValor,
      sobra: sobra, margem: p > 0 ? sobra / p : null,
      minimo: den > 0 ? absolutos / den : null,
      precoMeta: null, sobraTarifa2: null
    };
    if (e.meta !== null && e.meta !== undefined && e.meta !== "") {
      var dm = den - n(e.meta) / 100;
      r.precoMeta = dm > 0 ? absolutos / dm : null;
    }
    if (e.tarifa2 !== null && e.tarifa2 !== undefined && e.tarifa2 !== "") {
      r.sobraTarifa2 = p - (p * n(e.tarifa2) / 100 + f) - fr - impostoValor - c - outrosValor;
    }
    return r;
  }

  /* Simulador de promoção. desconto = % do preço; parteML = % do desconto bancada pelo Mercado Livre (0 = você banca tudo).
     Simplificação explícita: o que fica com você é o preço menos a SUA parte do desconto; tarifa, imposto e publicidade
     são calculados sobre esse valor. Confira no simulador da sua conta como a campanha cobra a tarifa. */
  function promocao(e, desconto, parteML) {
    var p0 = n(e.preco), d = n(desconto) / 100, s = Math.min(Math.max(n(parteML) / 100, 0), 1);
    var base = calcular(Object.assign({}, e, { meta: null, tarifa2: null }));
    var dVendedor = d * (1 - s), pv = p0 * (1 - dVendedor);
    var comDesc = calcular(Object.assign({}, e, { preco: pv, meta: null, tarifa2: null }));
    var comMeta = (e.meta !== null && e.meta !== undefined && e.meta !== "") ? calcular(Object.assign({}, e, { tarifa2: null })) : null;
    function maxDesconto(precoMin) {  // desconto total máximo (com a parte do ML) para o que fica com você não cair abaixo de precoMin
      if (precoMin === null || p0 <= 0) return null;
      var dv = 1 - precoMin / p0;
      if (dv <= 0) return 0;
      return s >= 1 ? null : Math.min(dv / (1 - s), 1);  // null: o ML banca tudo, o desconto não afeta você
    }
    return {
      precoComprador: p0 * (1 - d), precoVendedor: pv, descontoVendedor: p0 * dVendedor, descontoML: p0 * d * s,
      sobraAntes: base.sobra, sobraDepois: comDesc.sobra, margemDepois: comDesc.margem,
      descontoMaxSemPrejuizo: maxDesconto(base.minimo),
      descontoMaxMeta: comMeta ? maxDesconto(comMeta.precoMeta) : null,
      // quantas vendas a mais para manter a mesma sobra total (null se a promoção dá prejuízo ou não reduz a sobra)
      volumeExtra: (comDesc.sobra > 0 && base.sobra > 0 && comDesc.sobra < base.sobra) ? base.sobra / comDesc.sobra - 1 : (comDesc.sobra >= base.sobra ? 0 : null),
      cruzaFaixa: [79, 49, 19].some(function (f) { return p0 >= f && p0 * (1 - d) < f; })
    };
  }

  /* Calculadora de publicidade (Mercado Ads). Usa a sobra ANTES da publicidade (campo "Publicidade" ignorado).
     ACOS = gasto ÷ receita das vendas atribuídas ao anúncio; ROAS = receita ÷ gasto. É uma conta por venda atribuída:
     não considera vendas orgânicas que o anúncio possa trazer indiretamente (TACOS). */
  function publicidade(e, acosAtual, metaMargem, receitaPrevista) {
    var r = calcular(Object.assign({}, e, { ads: 0, meta: null, tarifa2: null }));
    var p = r.preco, mAntes = p > 0 ? r.sobra / p : null;
    var acosEq = mAntes !== null && mAntes > 0 ? mAntes : 0;
    var m = (metaMargem === null || metaMargem === undefined || metaMargem === "") ? null : n(metaMargem) / 100;
    var acosMeta = m !== null && mAntes !== null ? mAntes - m : null;
    var rec = (receitaPrevista === null || receitaPrevista === undefined || receitaPrevista === "") ? null : n(receitaPrevista);
    var a = (acosAtual === null || acosAtual === undefined || acosAtual === "") ? null : n(acosAtual) / 100;
    return {
      margemAntes: mAntes, sobraAntes: r.sobra,
      acosEquilibrio: acosEq > 0 ? acosEq : null, roasEquilibrio: acosEq > 0 ? 1 / acosEq : null,
      acosMeta: acosMeta !== null && acosMeta > 0 ? acosMeta : null, roasMeta: acosMeta !== null && acosMeta > 0 ? 1 / acosMeta : null,
      limiteInvestimento: rec !== null && acosEq > 0 ? acosEq * rec : null,
      limiteInvestimentoMeta: rec !== null && acosMeta !== null && acosMeta > 0 ? acosMeta * rec : null,
      sobraDepois: a !== null ? r.sobra - a * p : null, margemDepois: a !== null && p > 0 ? (r.sobra - a * p) / p : null
    };
  }

  /* Conferidor de uma venda. Cada campo pode ser null (não informado): nunca é tratado como zero.
     Entrada em reais: venda, fixa, envio, outros, recebido; em %: tarifa.
     Saída: status "insuficiente" (com a lista do que falta), "conciliado" (diferença até R$ 0,05) ou "diferenca".
     "conciliado" só quer dizer que a conta fecha com os valores informados; não confirma que a tarifa ou o envio estão corretos. */
  function vazio(x) { return x === null || x === undefined || x === "" || !isFinite(Number(x)); }
  function faltando(e, nomes) { return Object.keys(nomes).filter(function (k) { return vazio(e[k]); }).map(function (k) { return nomes[k]; }); }
  function r2(x) { return Math.round(x * 100) / 100; }

  function conferir(e) {
    var nomes = { venda: "valor da venda", tarifa: "tarifa (%)", fixa: "tarifa fixa por unidade", envio: "custo de envio", outros: "outros descontos", recebido: "valor recebido" };
    var falta = faltando(e, nomes);
    if (falta.length) return { status: "insuficiente", falta: falta };
    if (!(Number(e.venda) > 0)) return { status: "insuficiente", falta: ["valor da venda (maior que zero)"] };
    var v = Number(e.venda), tv = v * Number(e.tarifa) / 100 + Number(e.fixa);
    var esperado = v - tv - Number(e.envio) - Number(e.outros), dif = Number(e.recebido) - esperado;
    dif = r2(dif);
    return { status: Math.abs(dif) <= 0.05 ? "conciliado" : "diferenca", tarifaValor: tv, esperado: esperado, diferenca: dif };
  }

  /* Conferidor de venda devolvida. Só organiza os lançamentos que o vendedor informa; nunca presume estorno,
     responsabilidade pelo frete ou regra do Mercado Livre. Valores em reais, todos positivos, exceto "pendente" (com sinal).
     Obrigatórios: repasse (o que a venda liberou originalmente), debito (valor debitado pela devolução/reembolso),
     restituicao (estornos lançados: tarifa, envio etc.; 0 se nenhum), freteDevolucao (frete de volta cobrado de você; 0 se nenhum).
     Opcionais (null = não informado, nunca zero): venda (valor da venda), pendente (+ a receber / − a debitar, ainda não lançado),
     custoProduto (custo do produto que não voltou ou não pode ser revendido: perda econômica, fora do efeito financeiro).
     efeitoDireto = repasse − debito + restituicao − freteDevolucao (o que essa venda deixou na conta, com o que já foi lançado). */
  function conferirDevolucao(e) {
    var nomes = { repasse: "repasse original", debito: "valor debitado na devolução", restituicao: "restituições lançadas", freteDevolucao: "frete de devolução cobrado" };
    var falta = faltando(e, nomes);
    if (falta.length) return { status: "insuficiente", falta: falta };
    var neg = Object.keys(nomes).filter(function (k) { return Number(e[k]) < 0; });
    if (neg.length) return { status: "insuficiente", falta: neg.map(function (k) { return nomes[k] + " (sem sinal de menos)"; }) };
    var R = Number(e.repasse), D = Number(e.debito), S = Number(e.restituicao), F = Number(e.freteDevolucao);
    var direto = r2(R - D + S - F), pontos = [];
    var temVenda = !vazio(e.venda), temPend = !vazio(e.pendente) && Number(e.pendente) !== 0, temCusto = !vazio(e.custoProduto);
    if (temVenda && D > Number(e.venda) + 0.05) pontos.push("debito-maior-que-venda");
    if (D === 0) pontos.push("sem-debito");
    if (D > 0 && S === 0) pontos.push("sem-restituicao");
    if (F > 0) pontos.push("frete-devolucao");
    if (temPend) pontos.push("pendente");
    if (direto < 0) pontos.push("saida-de-dinheiro");
    return {
      status: "ok", repasse: R, debito: D, restituicao: S, freteDevolucao: F, efeitoDireto: direto,
      pendente: temPend ? Number(e.pendente) : null,
      efeitoComPendentes: temPend ? r2(direto + Number(e.pendente)) : null,
      custoProduto: temCusto ? Number(e.custoProduto) : null,
      perdaEconomica: temCusto ? r2(direto - Number(e.custoProduto)) : null,
      pontos: pontos
    };
  }

  /* "1.234,56", "1234.56", "R$ 99,90" -> número */
  function numero(texto) {
    var v = String(texto == null ? "" : texto).trim().replace(/[R$\s]/g, "");
    if (v.indexOf(",") >= 0) v = v.replace(/\./g, "").replace(",", ".");
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(v)) v = v.replace(/\./g, "");  // "5.000" = cinco mil
    var x = parseFloat(v);
    return isFinite(x) ? x : 0;
  }

  function brl(v) {
    return (v < 0 ? "− " : "") + "R$ " + Math.abs(v).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function pct(v) { return v.toFixed(1).replace(".", ",") + "%"; }

  var api = { calcular: calcular, conferir: conferir, conferirDevolucao: conferirDevolucao, promocao: promocao, publicidade: publicidade, numero: numero, brl: brl, pct: pct };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.VendaClaraCalculo = api;
})(typeof window !== "undefined" ? window : globalThis);

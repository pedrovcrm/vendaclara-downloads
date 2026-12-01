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

  var api = { calcular: calcular, promocao: promocao, publicidade: publicidade, numero: numero, brl: brl, pct: pct };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.VendaClaraCalculo = api;
})(typeof window !== "undefined" ? window : globalThis);

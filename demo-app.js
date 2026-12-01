/* Demonstração da Central de Ações Financeiras com dados SINTÉTICOS (demo-dados.js, exportados dos motores da Alpha).
 * Só exibe: nenhuma regra é recalculada aqui. Textos são inseridos com textContent. Nada é salvo. */
(function () {
  "use strict";
  var D = globalThis.VendaClaraDemo, C = globalThis.VendaClaraCalculo;
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, txt, cls) { var e = document.createElement(tag); if (txt !== undefined && txt !== null) e.textContent = String(txt); if (cls) e.className = cls; return e; }
  function brl(v) { return v === null || v === undefined ? "—" : C.brl(v); }
  function pct(v) { return v === null || v === undefined ? "—" : C.pct(v * 100); }
  var ROTULO_STATUS = { IDENTIFICADO: "Identificado", EM_CONFERENCIA: "Em conferência", AGUARDANDO_DOCUMENTACAO: "Aguardando documentação",
    CONFIRMADO_PELO_VENDEDOR: "Confirmado pelo vendedor", CONTESTACAO_APRESENTADA: "Contestação apresentada", RESOLVIDO: "Resolvido",
    DESCARTADO: "Descartado", VALOR_RECUPERADO: "Valor recuperado (crédito comprovado)", REGULARIZADO_ESPONTANEAMENTE: "Regularizado sem contestação" };
  var VEREDITO = { participar: "Pode participar", participar_com_cautela: "Com cautela", nao_participar: "Não participar", indeterminado: "Faltam dados" };

  // totais por grupo
  ["a_investigar", "potencial", "perda_futura", "perda_historica"].forEach(function (g) {
    if (D.totais[g] === undefined) return;
    var d = el("div"); d.appendChild(el("span", D.grupos[g])); d.appendChild(el("b", brl(D.totais[g])));
    $("totais").appendChild(d);
  });

  // abas
  var abas = document.querySelectorAll("#abas button");
  Array.prototype.forEach.call(abas, function (b) {
    b.addEventListener("click", function () {
      Array.prototype.forEach.call(abas, function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      Array.prototype.forEach.call(document.querySelectorAll("[data-painel]"), function (p) { p.hidden = p.getAttribute("data-painel") !== b.getAttribute("data-aba"); });
    });
  });

  // ações
  var filtro = $("filtro");
  filtro.appendChild(new Option("Todas (" + D.acoes.length + ")", ""));
  Object.keys(D.grupos).forEach(function (g) {
    var n = D.acoes.filter(function (a) { return a.grupo === g; }).length;
    if (n) filtro.appendChild(new Option(D.grupos[g] + " (" + n + ")", g));
  });
  function detalhe(a) {
    var d = el("div", null, "det");
    d.appendChild(el("p", a.modulo + " · " + (a.operacao || "") + " · valor " + brl(a.valor) + (a.valor_tipo ? " (" + a.valor_tipo + ")" : ""), "aj"));
    function bloco(titulo, linhas) {
      if (!linhas || !linhas.length) return;
      d.appendChild(el("b", titulo));
      var ul = el("ul"); linhas.forEach(function (x) { ul.appendChild(el("li", typeof x === "string" ? x : JSON.stringify(x))); }); d.appendChild(ul);
    }
    bloco("Como foi calculado", a.calculo);
    bloco("Evidência (linhas do relatório)", (a.evidencia || []).map(function (e) {
      return typeof e === "object" ? [e.data, e.descricao, e.source_id ? "id " + e.source_id : "", e.credito ? "crédito " + brl(e.credito) : "", e.debito ? "débito " + brl(e.debito) : "", e.origem || ""].filter(Boolean).join(" · ") : e;
    }));
    if (a.regra) bloco("Regra usada", [typeof a.regra === "object" ? (a.regra.regra || "") + (a.regra.fonte ? " Fonte: " + a.regra.fonte : "") : a.regra]);
    bloco("O que falta saber", a.faltando);
    if (a.proximo) bloco("Próximo passo", [a.proximo]);
    if (a.texto) { d.appendChild(el("b", "Mensagem sugerida (o vendedor decide se envia)")); d.appendChild(el("pre", a.texto)); }
    if (a.experimental) d.appendChild(el("p", "Módulo experimental: regra brasileira ainda não verificada.", "aj"));
    return d;
  }
  function lista() {
    var alvo = $("lista"); while (alvo.firstChild) alvo.removeChild(alvo.firstChild);
    D.acoes.filter(function (a) { return !filtro.value || a.grupo === filtro.value; }).forEach(function (a) {
      var c = el("div", null, "acao"); c.tabIndex = 0;
      var tags = el("div"); tags.appendChild(el("span", D.grupos[a.grupo] || a.grupo, "tag")); tags.appendChild(el("span", a.modulo, "tag"));
      if (a.experimental) tags.appendChild(el("span", "experimental", "tag exp"));
      c.appendChild(tags); c.appendChild(el("div", a.titulo, "t")); c.appendChild(el("div", (a.operacao || "") + " · " + brl(a.valor), "m"));
      var aberto = null;
      function alternar() { if (aberto) { aberto.remove(); aberto = null; } else { aberto = detalhe(a); c.appendChild(aberto); } }
      c.addEventListener("click", function (ev) { if (!aberto || !aberto.contains(ev.target)) alternar(); });
      c.addEventListener("keydown", function (ev) { if (ev.key === "Enter") alternar(); });
      alvo.appendChild(c);
    });
  }
  filtro.addEventListener("change", lista); lista();

  // casos: fluxo de status do motor (recuperacao.TRANSICOES), só em memória
  D.acoes.filter(function (a) { return a.caso; }).forEach(function (a) {
    var c = el("div", null, "acao"), atual = "IDENTIFICADO", hist = el("ul");
    c.appendChild(el("div", a.titulo, "t")); c.appendChild(el("div", a.operacao + " · " + brl(a.valor), "m"));
    var linha = el("p", null, "aj"), sel = document.createElement("select");
    function desenhar() {
      while (sel.firstChild) sel.removeChild(sel.firstChild);
      sel.appendChild(new Option("Etapa atual: " + ROTULO_STATUS[atual], ""));
      (D.casos.transicoes[atual] || []).forEach(function (s) {
        sel.appendChild(new Option("→ " + ROTULO_STATUS[s] + (D.casos.so_vendedor.indexOf(s) >= 0 ? " (só o vendedor marca)" : ""), s));
      });
      sel.disabled = !(D.casos.transicoes[atual] || []).length;
    }
    sel.addEventListener("change", function () {
      if (!sel.value) return;
      hist.appendChild(el("li", ROTULO_STATUS[atual] + " → " + ROTULO_STATUS[sel.value] + (sel.value === "VALOR_RECUPERADO" ? " (no aplicativo, exige um crédito no relatório ligado a este caso)" : "")));
      atual = sel.value; desenhar();
    });
    desenhar(); linha.appendChild(sel); c.appendChild(linha); c.appendChild(hist);
    $("casos").appendChild(c);
  });

  // publicidade
  D.publicidade.forEach(function (x) {
    var tr = el("tr");
    [[x.titulo], [brl(x.gasto), "n"], [brl(x.receita_atribuida), "n"], [pct(x.acos_real), "n"], [pct(x.acos_equilibrio), "n"], [pct(x.margem_apos_pct), "n"],
     [(x.situacao || "").replace(/_/g, " ")]].forEach(function (c) { tr.appendChild(el("td", c[0], c[1])); });
    $("ads").appendChild(tr);
  });

  // promoções (pré-calculadas pelo motor da Alpha para cada desconto)
  var sd = $("desc");
  Object.keys(D.promocao.por_desconto).forEach(function (k) { sd.appendChild(new Option(k + "%", k)); });
  sd.value = "15";
  function promo() {
    var tb = $("promo"); while (tb.firstChild) tb.removeChild(tb.firstChild);
    D.promocao.por_desconto[sd.value].forEach(function (l) {
      var tr = el("tr");
      [[l.titulo], [brl(l.preco), "n"], [brl(l.preco_promo), "n"], [brl(l.margem_normal), "n"], [brl(l.margem_promo), "n"],
       [l.desconto_max_sem_prejuizo === null ? "—" : pct(l.desconto_max_sem_prejuizo), "n"], [(VEREDITO[l.veredito] || l.veredito) + (l.motivo ? ": " + l.motivo : "")]]
        .forEach(function (c) { tr.appendChild(el("td", c[0], c[1])); });
      tb.appendChild(tr);
    });
  }
  sd.addEventListener("change", promo); promo();

  // módulos
  D.modulos.forEach(function (m) { $("modulos").appendChild(el("li", m.nome + " (" + m.estado + "): " + (m.detalhe || ""))); });
})();

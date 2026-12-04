/* VendaClara Check · interface. Tudo em memória: nenhuma requisição de rede, nenhum armazenamento no navegador.
 * Os dados do arquivo são exibidos só com textContent (nunca como HTML), para que um CSV malicioso não execute nada. */
(function () {
  "use strict";
  var C = globalThis.VendaClaraCheck;
  var LIMITE_ARQUIVOS = 10, LIMITE_BYTES = 20 * 1024 * 1024, LIMITE_TOTAL = 60 * 1024 * 1024, LIMITE_LINHAS = 400000, LIMITE_LINHAS_TABELA = 300;
  var estado = { arquivos: null, resultado: null, sintetico: false };
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, texto, cls) {
    var e = document.createElement(tag);
    if (texto !== undefined && texto !== null) e.textContent = String(texto);
    if (cls) e.className = cls;
    return e;
  }
  function limpar(no) { while (no.firstChild) no.removeChild(no.firstChild); }
  function pct(v) { return v === null || v === undefined ? "—" : (C.arred(v * 100, 1).toFixed(1).replace(".", ",") + "%"); }
  function msg(texto, tipo) { $("mensagens").appendChild(el("div", texto, "msg " + (tipo || "aviso"))); }
  function linha(tb, celulas) {
    var tr = el("tr");
    celulas.forEach(function (c) { tr.appendChild(el("td", c[0], c[1])); });
    tb.appendChild(tr);
  }

  function lerArquivo(f) {
    return new Promise(function (ok, falha) {
      var r = new FileReader();
      r.onload = function () { ok(new Uint8Array(r.result)); };
      r.onerror = function () { falha(new Error("não foi possível ler o arquivo")); };
      r.readAsArrayBuffer(f);
    });
  }

  async function processar(entradas, sintetico) {
    apagar(true);
    estado.sintetico = sintetico;
    if (entradas.length > LIMITE_ARQUIVOS) { msg("Abra no máximo " + LIMITE_ARQUIVOS + " arquivos por vez.", "erro"); return; }
    var total = entradas.reduce(function (s, e) { return s + (e.tamanho || 0); }, 0);
    if (total > LIMITE_TOTAL) { msg("Os arquivos somam mais de 60 MB; analise um período menor de cada vez.", "erro"); return; }
    var lidos = [], nLinhas = 0;
    for (var i = 0; i < entradas.length; i++) {
      var e = entradas[i];
      if (e.tamanho > LIMITE_BYTES) { msg(e.nome + ": arquivo maior que 20 MB; divida o período em meses.", "erro"); continue; }
      try {
        var linhas = C.lerCSV(e.conteudo);
        var info = C.validar(linhas);
        if (!linhas.length) { msg(e.nome + ": o arquivo não tem linhas de dados.", "erro"); continue; }
        if (info.faltando.length >= 4) { msg(e.nome + ": não parece um relatório de Liberações (faltam " + info.faltando.join(", ") + ").", "erro"); continue; }
        nLinhas += linhas.length;
        if (nLinhas > LIMITE_LINHAS) { msg("Mais de " + LIMITE_LINHAS.toLocaleString("pt-BR") + " linhas no total; analise um período menor de cada vez.", "erro"); return; }
        lidos.push(linhas);
      } catch (err) {
        msg(e.nome + ": arquivo malformado (" + err.message + "). Baixe o relatório de novo em CSV, sem abrir e salvar no Excel.", "erro");
      }
    }
    if (!lidos.length) return;
    estado.arquivos = lidos;
    estado.resultado = await C.resumir(lidos, $("ocultar").checked);
    mostrar(estado.resultado);
  }

  function mostrar(r) {
    var t = r.totais, p = r.percentuais, c = r.cobertura;
    $("sintetico").hidden = !estado.sintetico;
    $("periodo").textContent = r.periodo.inicio ? ("Período do relatório: " + r.periodo.inicio + " a " + r.periodo.fim + ". Fonte: seu relatório de Liberações.") : "Período não identificado (sem datas válidas).";
    var k = $("kpis"); limpar(k);
    [["Valor bruto dos pagamentos liberados", t.bruto, null], ["Saldo líquido das movimentações", t.liquido, p.liquido], ["Tarifas de venda", t.tarifa, p.tarifa],
     ["Custos de envio", t.envio, p.envio], ["Parcelamento", t.parcelamento, p.parcelamento], ["Impostos retidos", t.impostos_ml, p.impostos_ml], ["Cupons e descontos", t.cupom, null],
     ["Reembolsos e devoluções", t.reembolsos, p.reembolsos], ["Retido (reclamações e reservas)", t.retido, p.retido],
     ["Cobranças posteriores", t.posteriores, p.posteriores]].forEach(function (x) {
      var d = el("div"); d.appendChild(el("span", x[0])); d.appendChild(el("b", C.brl(x[1])));
      if (x[2] !== null) d.appendChild(el("small", pct(x[2]) + " do bruto"));
      k.appendChild(d);
    });
    var cob = $("cobertura"); limpar(cob);
    var ul = el("ul");
    [c.arquivos + " arquivo(s), " + c.linhas + " linha(s) consideradas, " + c.duplicadas_ignoradas + " linha(s) repetida(s) ignorada(s).",
     c.vendas + " venda(s) com pagamento no período; " + r.conciliadas + " sem reembolso, retenção ou cobrança posterior.",
     c.vendas_fora_do_periodo + " venda(s) com movimentação posterior cuja venda original não está no relatório.",
     c.linhas_sem_venda + " linha(s) sem número de venda; " + c.saques_ignorados + " saque(s) ignorado(s); " + c.linhas_invalidas + " linha(s) inválida(s) descartada(s)."
    ].forEach(function (x) { ul.appendChild(el("li", x)); });
    cob.appendChild(ul);
    var ins = $("insuficientes"); limpar(ins);
    if (r.dados_insuficientes.length) {
      var box = el("div", null, "msg aviso"); box.appendChild(el("b", "Dados insuficientes ou incompletos"));
      var u2 = el("ul"); r.dados_insuficientes.forEach(function (x) { u2.appendChild(el("li", x)); }); box.appendChild(u2);
      ins.appendChild(box);
    }
    $("investigar").textContent = C.brl(r.a_investigar);
    $("recuperavel").textContent = r.recuperavel.nota;
    var dv = $("divergencias"); limpar(dv);
    if (!r.divergencias.length) linha(dv, [["Nenhum ponto a conferir pelos critérios usados.", ""], ["", ""], ["", ""]]);
    r.divergencias.forEach(function (d) {
      var tr = el("tr"); tr.appendChild(el("td", d.venda));
      var td = el("td", d.o_que); td.appendChild(el("div", "Possíveis explicações: " + d.explicacoes, "aj"));
      if (d.evidencias) td.appendChild(el("div", "Lançamentos: " + d.evidencias.map(function (o) {
        return (o.data ? o.data.split("-").reverse().join("/") : "sem data") + " " + C.brl(o.valor) + (o.id ? " (id " + o.id + ")" : "");
      }).join("; "), "aj"));
      if (d.venda !== "sem número de venda") {
        var b = el("button", r.anonimizado ? "Resumo para o suporte (desmarque \"Ocultar os números de venda\")" : "Resumo para o suporte", "lk");
        b.type = "button"; b.disabled = !!r.anonimizado;
        b.addEventListener("click", function () { abrirSuporte(d.venda); });
        td.appendChild(b);
      }
      tr.appendChild(td);
      tr.appendChild(el("td", d.valor === null ? "—" : C.brl(d.valor), "n")); dv.appendChild(tr);
    });
    var lg = $("logisticos"); limpar(lg);
    if (!r.logisticos.length) linha(lg, [["Nenhuma venda com envio de 20% ou mais do valor.", ""], ["", ""], ["", ""], ["", ""]]);
    r.logisticos.forEach(function (x) { linha(lg, [[x.venda], [C.brl(x.bruto), "n"], [C.brl(x.envio), "n"], [pct(x.pct), "n"]]); });
    var or = $("orientacoes"); limpar(or);
    (r.orientacoes.length ? r.orientacoes : ["Nenhuma orientação específica pelos critérios usados."]).forEach(function (x) { or.appendChild(el("li", x)); });
    var vd = $("vendas"); limpar(vd);
    r.vendas.slice(0, LIMITE_LINHAS_TABELA).forEach(function (v) {
      linha(vd, [[v.venda], [v.data || "—"], [C.brl(v.bruto), "n"], [C.brl(v.tarifa), "n"], [C.brl(v.envio), "n"], [C.brl(v.reembolsos), "n"], [C.brl(v.liquido), "n"]]);
    });
    $("vendas-nota").textContent = r.vendas.length > LIMITE_LINHAS_TABELA ? ("Mostrando " + LIMITE_LINHAS_TABELA + " de " + r.vendas.length + " vendas; o CSV do resumo traz todas.") : "";
    var lm = $("limitacoes"); limpar(lm);
    r.limitacoes.forEach(function (x) { lm.appendChild(el("li", x)); });
    $("resultado").hidden = false;
    $("resultado").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function baixar() {
    var r = estado.resultado; if (!r) return;
    var cab = ["venda", "data", "bruto", "tarifa", "envio", "parcelamento", "cupom", "impostos_ml", "reembolsos", "retido", "posteriores", "liquido"];
    var linhas = [cab.map(C.celulaSegura).join(";")];
    r.vendas.forEach(function (v) {
      linhas.push(cab.map(function (k) { var x = v[k]; return C.celulaSegura(typeof x === "number" ? String(x).replace(".", ",") : x); }).join(";"));
    });
    var blob = new Blob(["﻿" + linhas.join("\r\n")], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a"), url = URL.createObjectURL(blob);
    a.href = url; a.download = "vendaclara-check-resumo.csv"; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 0);
  }

  function abrirSuporte(venda) {
    var t = estado.resultado && C.resumoSuporte(estado.resultado, venda);
    if (!t) return;
    $("suporte-texto").value = t; $("suporte-msg").textContent = ""; $("suporte").hidden = false;
    $("suporte").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function fecharSuporte() { $("suporte-texto").value = ""; $("suporte-msg").textContent = ""; $("suporte").hidden = true; }

  function apagar(silencioso) {
    estado.arquivos = null; estado.resultado = null; estado.sintetico = false;
    $("arquivo").value = "";
    ["kpis", "cobertura", "insuficientes", "divergencias", "logisticos", "orientacoes", "vendas", "limitacoes", "mensagens"].forEach(function (id) { limpar($(id)); });
    ["periodo", "investigar", "recuperavel", "vendas-nota"].forEach(function (id) { $(id).textContent = ""; });
    fecharSuporte();
    $("resultado").hidden = true;
    if (silencioso !== true) msg("Dados apagados desta página. Nada foi enviado nem guardado.", "ok");
  }

  async function deArquivos(lista) {
    var entradas = [];
    for (var i = 0; i < lista.length; i++) {
      try { entradas.push({ nome: lista[i].name, tamanho: lista[i].size, conteudo: lista[i].size > LIMITE_BYTES ? new Uint8Array(0) : await lerArquivo(lista[i]) }); }
      catch (e) { msg(lista[i].name + ": " + e.message, "erro"); }
    }
    await processar(entradas, false);
  }

  $("arquivo").addEventListener("change", function (e) { if (e.target.files.length) deArquivos(e.target.files); });
  var drop = $("drop");
  ["dragenter", "dragover"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("sobre"); }); });
  ["dragleave", "drop"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove("sobre"); }); });
  drop.addEventListener("drop", function (e) { if (e.dataTransfer && e.dataTransfer.files.length) deArquivos(e.dataTransfer.files); });
  $("exemplo").addEventListener("click", function () {
    processar(globalThis.VendaClaraCheckExemplo.map(function (x) { return { nome: x.nome, tamanho: x.texto.length, conteudo: x.texto }; }), true);
  });
  $("ocultar").addEventListener("change", async function () {
    fecharSuporte(); if (estado.arquivos) { estado.resultado = await C.resumir(estado.arquivos, $("ocultar").checked); mostrar(estado.resultado); }
  });
  $("baixar").addEventListener("click", baixar);
  $("suporte-fechar").addEventListener("click", fecharSuporte);
  $("suporte-copiar").addEventListener("click", function () {
    var ta = $("suporte-texto"), m = $("suporte-msg");
    function feito() { m.textContent = "Copiado. Revise antes de enviar."; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(feito, function () { ta.select(); m.textContent = "Selecione e copie com Ctrl+C."; });
    else { ta.select(); m.textContent = "Selecione e copie com Ctrl+C."; }
  });
  // feedback voluntário: só o tipo de resultado e o que o vendedor quiser escrever. Nenhum dado do arquivo.
  var FEEDBACK = { "fb-ok": "Importou e os números fazem sentido", "fb-diverge": "Importou, mas algo não bateu", "fb-erro": "Não consegui importar" };
  Object.keys(FEEDBACK).forEach(function (id) {
    $(id).addEventListener("click", function (e) {
      e.preventDefault();
      var corpo = "Resultado: " + FEEDBACK[id] + "\n\nO que aconteceu (opcional, sem valores nem números de venda):\n\n";
      window.location.href = "mailto:vendaclara4@gmail.com?subject=" + encodeURIComponent("VendaClara Check: " + FEEDBACK[id]) + "&body=" + encodeURIComponent(corpo);
    });
  });
  $("apagar").addEventListener("click", function () { apagar(false); });
  window.addEventListener("pagehide", function () { apagar(true); });
})();

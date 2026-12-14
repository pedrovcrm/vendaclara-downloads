/* Contagem agregada de visitas: roda uma única vez, ao abrir a página, antes de qualquer arquivo ser escolhido.
   Envia só o nome da página e a origem do link (ex.: "instagram"). Sem cookies, sem identificador, sem dados do relatório.
   A política de segurança da página só permite esta imagem para o contador; conexões (fetch/XHR) seguem bloqueadas. */
(function () {
  try {
    var o = (new URLSearchParams(location.search).get("origem") || "").replace(/[^a-z0-9_-]/gi, "").slice(0, 40);
    var i = new Image();
    i.referrerPolicy = "no-referrer";
    i.src = "https://vendaclara-vendas.vendaclara.workers.dev/v?p=check&o=" + encodeURIComponent(o);
  } catch (e) {}
})();

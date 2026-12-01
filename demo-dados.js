/* Gerado por scripts/exportar_demo_site.py a partir dos motores da Alpha. Dados sintéticos. */
globalThis.VendaClaraDemo = {
 "aviso": "Dados SINTÉTICOS da loja de demonstração do VendaClara Intelligence (beta fechado). Nenhum número é de um vendedor real.",
 "data_referencia": "2026-11-26",
 "exportado_em": "2026-11-27",
 "grupos": {
  "potencial": "Potencialmente recuperável",
  "a_investigar": "Valores a investigar",
  "recuperado": "Efetivamente recuperado",
  "perda_historica": "Perdas já ocorridas",
  "perda_futura": "Perdas futuras estimadas",
  "economia": "Economia comprovada",
  "alteracao": "Alterações observadas"
 },
 "totais": {
  "potencial": 50.35,
  "a_investigar": 273.76,
  "perda_historica": 3.75,
  "perda_futura": 154.22,
  "recuperado": 0,
  "recuperado_estornado": 0,
  "recuperado_possivel_estorno": 0,
  "regularizado": 0,
  "economia": 0.0
 },
 "modulos": [
  {
   "nome": "Auditoria de repasse",
   "estado": "ativo",
   "detalhe": "23 pedido(s) em 22 grupo(s) (carrinhos juntos) · relatório de 2026-10-01 a 2026-11-20 · 3 arquivo(s), 21 linha(s) repetida(s) ignorada(s) · demonstração (sintético)"
  },
  {
   "nome": "Idade do estoque Full",
   "estado": "experimental",
   "detalhe": "143 unidade(s) estimadas em estoque; 0 com mais de 120 dias (método PEPS). Custo de armazenagem por idade não calculado: tarifas oficiais brasileiras não verificadas."
  },
  {
   "nome": "Auditoria do estoque Full",
   "estado": "experimental",
   "detalhe": "Regra brasileira de compensação de unidades perdidas ou danificadas não verificada: nada aqui é marcado como recuperável por perda."
  },
  {
   "nome": "Auditoria de devoluções",
   "estado": "experimental",
   "detalhe": "4 reembolso(s) cruzados com o estoque Full; nenhuma regra estrangeira aplicada."
  },
  {
   "nome": "Monitoramento de alterações",
   "estado": "ativo",
   "detalhe": "1 alteração(ões) observadas nos últimos 30 dias a partir da primeira observação. Peso/medidas usados na cobrança pelo ML: não coletados."
  },
  {
   "nome": "Radar de prejuízos e publicidade",
   "estado": "ativo",
   "detalhe": "Anúncios ativos, pedidos dos últimos 60 dias e publicidade de 2026-10. Causas não são afirmadas."
  }
 ],
 "acoes": [
  {
   "id": "RAD-MLB900100002-abaixo_da_margem_minima",
   "modulo": "Radar de prejuízos",
   "grupo": "perda_futura",
   "titulo": "Margem de 7,1%, abaixo da mínima de 20,0%.",
   "operacao": "Organizador De Cabos Mesa Kit 10 Peças",
   "valor": 83.2,
   "valor_tipo": "estimado · diferença para a meta × 26 unidade(s) dos últimos 30 dias",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Preço R$ 24,90; custos variáveis R$ 23,12 (produto R$ 4,20, embalagem R$ 1,50, comissao R$ 9,24, frete R$ 6,85, impostos R$ 1,33)"
   ],
   "evidencia": [],
   "origem": "pedidos, anúncios, custos e publicidade coletados pelo app",
   "faltando": [],
   "regra": null,
   "proximo": "Veja o preço necessário para a margem mínima na calculadora.",
   "texto": null,
   "prazo": null,
   "experimental": false,
   "caso": false
  },
  {
   "id": "REP-3000000019-retido_em_reclamacao",
   "modulo": "Auditoria de repasse",
   "grupo": "a_investigar",
   "titulo": "R$ 86,26 retidos em reclamação há 39 dias, sem desbloqueio registrado (passou do parâmetro interno de 30 dias; não é prazo oficial).",
   "operacao": "venda 3000000019",
   "valor": 86.26,
   "valor_tipo": "calculado",
   "urgencia": "alta",
   "confianca": "media",
   "calculo": [
    "Esperado = venda R$ 119,90 − tarifa de referência R$ 16,79 − envio de referência R$ 16,85 = R$ 86,26",
    "Liberado (soma das linhas associadas, todos os arquivos) = R$ 0,00",
    "Cobrado no relatório: bruto R$ 119,90, tarifa R$ 16,79, envio R$ 16,85, reclamação R$ 86,26",
    "Parâmetro interno de acompanhamento: 30 dias (configurável). Não existe prazo oficial verificado para esta situação."
   ],
   "evidencia": [
    "2026-10-15 · payment · SOURCE_ID 90022 · crédito 86.26 · débito 0.00 · importação 1 (liberacoes-2026-10.csv, 2026-11-27)",
    "2026-10-18 · dispute · SOURCE_ID 90023 · crédito 0.00 · débito 86.26 · importação 1 (liberacoes-2026-10.csv, 2026-11-27)"
   ],
   "origem": "relatório de Liberações (demonstração (sintético)) + pedidos sintéticos da demonstração",
   "faltando": [
    "prazo oficial para pedir revisão desta categoria (não verificado)"
   ],
   "regra": null,
   "proximo": "Veja se a reclamação foi encerrada. Se foi encerrada a seu favor e o valor continua retido, peça a liberação ao atendimento informando o número da venda e o SOURCE_ID.",
   "texto": null,
   "prazo": null,
   "experimental": false,
   "caso": true
  },
  {
   "id": "REP-3000000007-pagamento_nao_liberado",
   "modulo": "Auditoria de repasse",
   "grupo": "potencial",
   "titulo": "Sem liberação 16 dias depois da data prevista (10/11/2026).",
   "operacao": "venda 3000000007",
   "valor": 39.86,
   "valor_tipo": "calculado",
   "urgencia": "alta",
   "confianca": "alta",
   "calculo": [
    "Esperado = venda R$ 54,90 − tarifa de referência R$ 6,59 − envio de referência R$ 8,45 = R$ 39,86",
    "Liberado (soma das linhas associadas, todos os arquivos) = R$ 0,00"
   ],
   "evidencia": [],
   "origem": "relatório de Liberações (demonstração (sintético)) + pedidos sintéticos da demonstração",
   "faltando": [
    "prazo oficial para pedir revisão desta categoria (não verificado)"
   ],
   "regra": {
    "regra": "O dinheiro de cada venda tem data prevista de liberação informada no detalhe do pagamento.",
    "fonte": "Mercado Pago — relatório de Liberações e detalhe do pagamento (documentação para desenvolvedores)"
   },
   "proximo": "Abra a venda e veja o status do dinheiro. Se estiver retido sem reclamação aberta, pergunte ao atendimento o motivo, citando o número da venda e a data prevista.",
   "texto": "Olá. A venda 3000000007 tinha liberação prevista para 10/11/2026, e o valor ainda não aparece como liberado no relatório de Liberações (último lançamento em 2026-11-20). Podem verificar o status desse pagamento?",
   "prazo": null,
   "experimental": false,
   "caso": true
  },
  {
   "id": "FULL-INVB0002-full_recebido_a_menos-IN-002",
   "modulo": "Auditoria do estoque Full",
   "grupo": "a_investigar",
   "titulo": "Remessa IN-002: 3 unidade(s) a menos no recebimento.",
   "operacao": "produto INVB0002 · remessa IN-002",
   "valor": 55.5,
   "valor_tipo": "estimado pelo custo unitário informado",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Enviado (registro do vendedor, NF NF 1202) = 50",
    "Recebido = disponível 47 + não disponível 0 = 47"
   ],
   "evidencia": [
    "{\"tipo\": \"INBOUND_RECEPTION\", \"data\": \"2026-10-03\", \"disponivel\": 47.0, \"nao_disponivel\": 0}"
   ],
   "origem": "arquivos de demonstração do Full",
   "faltando": [
    "prazo oficial para pedir revisão (não verificado)"
   ],
   "regra": {
    "regra": "Quantidade recebida (INBOUND_RECEPTION) menor que a quantidade enviada na remessa.",
    "fonte": "Operações de estoque Fulfillment (tipo INBOUND_RECEPTION) + registro de remessa do vendedor"
   },
   "proximo": "Confira a nota fiscal da remessa e a contagem no detalhe do envio ao Full; guarde fotos e a NF.",
   "texto": null,
   "prazo": null,
   "experimental": true,
   "caso": true
  },
  {
   "id": "FULL-INVB0002-full_ajuste_negativo-5",
   "modulo": "Auditoria do estoque Full",
   "grupo": "a_investigar",
   "titulo": "Ajuste de estoque de -4 unidade(s) em 2026-10-25.",
   "operacao": "produto INVB0002",
   "valor": 74.0,
   "valor_tipo": "estimado pelo custo unitário informado",
   "urgencia": "media",
   "confianca": "media",
   "calculo": [
    "Ajuste: -4"
   ],
   "evidencia": [
    "{\"tipo\": \"ADJUSTMENT\", \"data\": \"2026-10-25\"}"
   ],
   "origem": "arquivos de demonstração do Full",
   "faltando": [
    "prazo oficial para pedir revisão (não verificado)"
   ],
   "regra": null,
   "proximo": "Ajustes negativos reduzem o estoque sem venda; veja o motivo no detalhe da operação.",
   "texto": null,
   "prazo": null,
   "experimental": true,
   "caso": true
  },
  {
   "id": "RAD-MLB900100001-abaixo_da_margem_minima",
   "modulo": "Radar de prejuízos",
   "grupo": "perda_futura",
   "titulo": "Margem de 11,5%, abaixo da mínima de 20,0%.",
   "operacao": "Vaso Decorativo Geométrico Para Plantas",
   "valor": 29.8,
   "valor_tipo": "estimado · diferença para a meta × 10 unidade(s) dos últimos 30 dias",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Preço R$ 34,90; custos variáveis R$ 30,90 (produto R$ 9,50, embalagem R$ 2,00, comissao R$ 10,69, frete R$ 6,85, impostos R$ 1,86)"
   ],
   "evidencia": [],
   "origem": "pedidos, anúncios, custos e publicidade coletados pelo app",
   "faltando": [],
   "regra": null,
   "proximo": "Veja o preço necessário para a margem mínima na calculadora.",
   "texto": null,
   "prazo": null,
   "experimental": false,
   "caso": false
  },
  {
   "id": "RAD-MLB900100000-abaixo_da_margem_minima",
   "modulo": "Radar de prejuízos",
   "grupo": "perda_futura",
   "titulo": "Margem de 16,1%, abaixo da mínima de 20,0%.",
   "operacao": "Luminária De Mesa Lua 15cm Decorativa",
   "valor": 20.94,
   "valor_tipo": "estimado · diferença para a meta × 6 unidade(s) dos últimos 30 dias",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Preço R$ 89,90; custos variáveis R$ 75,41 (produto R$ 29,33, perdas R$ 2,93, embalagem R$ 3,00, comissao R$ 10,79, frete R$ 24,57, impostos R$ 4,79)"
   ],
   "evidencia": [],
   "origem": "pedidos, anúncios, custos e publicidade coletados pelo app",
   "faltando": [],
   "regra": null,
   "proximo": "Veja o preço necessário para a margem mínima na calculadora.",
   "texto": null,
   "prazo": null,
   "experimental": false,
   "caso": false
  },
  {
   "id": "REP-3000000023-diferenca_a_investigar",
   "modulo": "Auditoria de repasse",
   "grupo": "a_investigar",
   "titulo": "Divergência: reembolso de R$ 20,00 sem cancelamento registrado no pedido.",
   "operacao": "venda 3000000023",
   "valor": 20.0,
   "valor_tipo": "calculado",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Esperado = venda R$ 99,90 − tarifa de referência R$ 13,99 − envio de referência R$ 14,45 = R$ 71,46",
    "Liberado (soma das linhas associadas, todos os arquivos) = R$ 51,46",
    "Cobrado no relatório: bruto R$ 99,90, tarifa R$ 13,99, envio R$ 14,45, reembolsos R$ 20,00 em 1 lançamento(s)"
   ],
   "evidencia": [
    "2026-10-20 · payment · SOURCE_ID 90027 · crédito 71.46 · débito 0.00 · importação 1 (liberacoes-2026-10.csv, 2026-11-27)",
    "2026-11-06 · refund · SOURCE_ID 90028 · crédito 0.00 · débito 20.00 · importação 3 (liberacoes-2026-11.csv, 2026-11-27)"
   ],
   "origem": "relatório de Liberações (demonstração (sintético)) + pedidos sintéticos da demonstração",
   "faltando": [
    "prazo oficial para pedir revisão desta categoria (não verificado)"
   ],
   "regra": null,
   "proximo": "O que conferir: confira no detalhe da venda a que se refere o reembolso. Antes de reclamar, confirme que não houve mudança de anúncio, medidas ou regra.",
   "texto": null,
   "prazo": null,
   "experimental": false,
   "caso": true
  },
  {
   "id": "FULL-INVA0001-full_danificado_no_cd-4",
   "modulo": "Auditoria do estoque Full",
   "grupo": "a_investigar",
   "titulo": "1 unidade(s) danificadas no CD ou pelo transportador sem compensação identificada.",
   "operacao": "produto INVA0001",
   "valor": 32.0,
   "valor_tipo": "estimado pelo custo unitário informado",
   "urgencia": "media",
   "confianca": "media",
   "calculo": [
    "Estoque atual: 1 unidade(s) danificadas no CD ou pelo transportador",
    "Compensações informadas pelo vendedor para este produto: 0"
   ],
   "evidencia": [
    "{\"fonte\": \"estoque Full\", \"status\": \"full_danificado_no_cd\", \"quantidade\": 1.0}"
   ],
   "origem": "arquivos de demonstração do Full",
   "faltando": [
    "regra e prazo de compensação do Full no Brasil (não verificados)",
    "nome do lançamento de compensação no relatório financeiro (não verificado)",
    "prazo oficial para pedir revisão (não verificado)"
   ],
   "regra": {
    "regra": "Unidades com condição damaged_in_full (danificadas no centro ou pelo transportador).",
    "fonte": "Documentação de Envios Fulfillment (condições arrived_damaged x damaged_in_full)"
   },
   "proximo": "Veja na gestão de estoque Full o detalhe dessas unidades e se já houve crédito; se não houve, pergunte ao atendimento.",
   "texto": null,
   "prazo": null,
   "experimental": true,
   "caso": true
  },
  {
   "id": "RAD-MLB900100006-abaixo_da_margem_minima",
   "modulo": "Radar de prejuízos",
   "grupo": "perda_futura",
   "titulo": "Margem de 9,6%, abaixo da mínima de 20,0%.",
   "operacao": "Porta Canetas Hexagonal Organizador",
   "valor": 12.44,
   "valor_tipo": "estimado · diferença para a meta × 4 unidade(s) dos últimos 30 dias",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Preço R$ 29,90; custos variáveis R$ 27,03 (produto R$ 7,00, embalagem R$ 1,50, comissao R$ 10,09, frete R$ 6,85, impostos R$ 1,59)"
   ],
   "evidencia": [],
   "origem": "pedidos, anúncios, custos e publicidade coletados pelo app",
   "faltando": [],
   "regra": null,
   "proximo": "Veja o preço necessário para a margem mínima na calculadora.",
   "texto": null,
   "prazo": null,
   "experimental": false,
   "caso": false
  },
  {
   "id": "RAD-MLB900100007-abaixo_da_margem_minima",
   "modulo": "Radar de prejuízos",
   "grupo": "perda_futura",
   "titulo": "Margem de 18,8%, abaixo da mínima de 20,0%.",
   "operacao": "Kit Dados RPG 7 Peças Com Bolsa",
   "valor": 7.84,
   "valor_tipo": "estimado · diferença para a meta × 14 unidade(s) dos últimos 30 dias",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Preço R$ 44,90; custos variáveis R$ 36,48 (produto R$ 12,00, embalagem R$ 2,00, comissao R$ 11,89, frete R$ 6,85, impostos R$ 2,39, devolucoes R$ 1,35)"
   ],
   "evidencia": [],
   "origem": "pedidos, anúncios, custos e publicidade coletados pelo app",
   "faltando": [],
   "regra": null,
   "proximo": "Veja o preço necessário para a margem mínima na calculadora.",
   "texto": null,
   "prazo": null,
   "experimental": false,
   "caso": false
  },
  {
   "id": "REP-3000000004-envio_acima_da_referencia",
   "modulo": "Auditoria de repasse",
   "grupo": "potencial",
   "titulo": "Divergência: envio cobrado R$ 14,45 é R$ 6,00 maior que a referência (tabela_oficial) R$ 8,45.",
   "operacao": "venda 3000000004",
   "valor": 6.0,
   "valor_tipo": "calculado",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Esperado = venda R$ 69,90 − tarifa de referência R$ 8,39 − envio de referência R$ 8,45 = R$ 53,06",
    "Liberado (soma das linhas associadas, todos os arquivos) = R$ 47,06",
    "Cobrado no relatório: bruto R$ 69,90, tarifa R$ 8,39, envio R$ 14,45"
   ],
   "evidencia": [
    "2026-10-23 · payment · SOURCE_ID 90005 · crédito 47.06 · débito 0.00 · importação 1 (liberacoes-2026-10.csv, 2026-11-27)"
   ],
   "origem": "relatório de Liberações (demonstração (sintético)) + pedidos sintéticos da demonstração",
   "faltando": [
    "prazo oficial para pedir revisão desta categoria (não verificado)"
   ],
   "regra": {
    "regra": "Custo de envio por faixa de peso e preço, conforme a tabela oficial do vendedor com reputação verde.",
    "fonte": "Central de Vendedores ML — Custos dos Envios (reputação verde), consultada em 25/11/2026"
   },
   "proximo": "O que conferir: veja no detalhe do envio se o ML corrigiu peso ou medidas; se as medidas estão certas, guarde foto do pacote medido. Antes de reclamar, confirme que não houve mudança de anúncio, medidas ou regra.",
   "texto": "Olá. Na venda 3000000004, o custo de envio cobrado foi R$ 14,45. Pela tabela de custos de envio, para o peso e a faixa de preço do anúncio, eu esperava R$ 8,45. Houve correção de peso ou medidas? Se houve, podem informar as medidas usadas? As medidas do meu pacote são: [preencher].",
   "prazo": null,
   "experimental": false,
   "caso": true
  },
  {
   "id": "REP-3000000015-diferenca_a_investigar",
   "modulo": "Auditoria de repasse",
   "grupo": "a_investigar",
   "titulo": "Divergência: cobrança posterior de R$ 6,00 (shipping).",
   "operacao": "venda 3000000015",
   "valor": 6.0,
   "valor_tipo": "calculado",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Esperado = venda R$ 99,90 − tarifa de referência R$ 13,99 − envio de referência R$ 14,45 = R$ 71,46",
    "Liberado (soma das linhas associadas, todos os arquivos) = R$ 65,46",
    "Cobrado no relatório: bruto R$ 99,90, tarifa R$ 13,99, envio R$ 14,45, outros lançamentos R$ 6,00"
   ],
   "evidencia": [
    "2026-10-28 · payment · SOURCE_ID 90016 · crédito 71.46 · débito 0.00 · importação 1 (liberacoes-2026-10.csv, 2026-11-27)",
    "2026-11-12 · shipping · SOURCE_ID 90017 · crédito 0.00 · débito 6.00 · importação 3 (liberacoes-2026-11.csv, 2026-11-27)"
   ],
   "origem": "relatório de Liberações (demonstração (sintético)) + pedidos sintéticos da demonstração",
   "faltando": [
    "prazo oficial para pedir revisão desta categoria (não verificado)"
   ],
   "regra": null,
   "proximo": "O que conferir: abra o detalhe financeiro da venda e veja a que se refere o lançamento. Antes de reclamar, confirme que não houve mudança de anúncio, medidas ou regra.",
   "texto": null,
   "prazo": null,
   "experimental": false,
   "caso": true
  },
  {
   "id": "RAD-MLB900100004-margem_negativa",
   "modulo": "Radar de prejuízos",
   "grupo": "perda_historica",
   "titulo": "Cada venda deste produto deixa − R$ 0,75 (margem -3,8%).",
   "operacao": "Chaveiro Personalizado Com Nome Kit 5",
   "valor": 3.75,
   "valor_tipo": "calculado · 5 unidade(s) vendidas nos últimos 30 dias",
   "urgencia": "alta",
   "confianca": "alta",
   "calculo": [
    "Preço R$ 19,90; custos variáveis R$ 20,65 (produto R$ 3,10, embalagem R$ 1,00, comissao R$ 8,64, frete R$ 6,85, impostos R$ 1,06)"
   ],
   "evidencia": [],
   "origem": "pedidos, anúncios, custos e publicidade coletados pelo app",
   "faltando": [],
   "regra": null,
   "proximo": "Revise o preço (veja o preço mínimo), o custo de envio ou o tipo de anúncio.",
   "texto": null,
   "prazo": null,
   "experimental": false,
   "caso": false
  },
  {
   "id": "REP-3000000003-tarifa_acima_da_referencia",
   "modulo": "Auditoria de repasse",
   "grupo": "potencial",
   "titulo": "Divergência: tarifa cobrada R$ 17,08 é R$ 4,49 maior que a referência (listing_prices) R$ 12,59.",
   "operacao": "venda 3000000003",
   "valor": 4.49,
   "valor_tipo": "calculado",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Esperado = venda R$ 89,90 − tarifa de referência R$ 12,59 − envio de referência R$ 14,45 = R$ 62,86",
    "Liberado (soma das linhas associadas, todos os arquivos) = R$ 58,37",
    "Cobrado no relatório: bruto R$ 89,90, tarifa R$ 17,08, envio R$ 14,45"
   ],
   "evidencia": [
    "2026-10-22 · payment · SOURCE_ID 90004 · crédito 58.37 · débito 0.00 · importação 1 (liberacoes-2026-10.csv, 2026-11-27)"
   ],
   "origem": "relatório de Liberações (demonstração (sintético)) + pedidos sintéticos da demonstração",
   "faltando": [
    "prazo oficial para pedir revisão desta categoria (não verificado)"
   ],
   "regra": {
    "regra": "Tarifa de venda conforme o tipo de anúncio e a categoria (consulta de preços de anúncio).",
    "fonte": "API listing_prices do Mercado Livre na data registrada da referência"
   },
   "proximo": "O que conferir: compare com o tipo de anúncio e a categoria na data da venda; se o anúncio mudou de tipo, é regra. Antes de reclamar, confirme que não houve mudança de anúncio, medidas ou regra.",
   "texto": "Olá. Na venda 3000000003, a tarifa cobrada foi R$ 17,08. Para o tipo de anúncio e a categoria, eu esperava R$ 12,59. Podem me ajudar a entender a diferença?",
   "prazo": null,
   "experimental": false,
   "caso": true
  },
  {
   "id": "ALT-MLB900100005-tarifa-0",
   "modulo": "Monitoramento de alterações",
   "grupo": "alteracao",
   "titulo": "Tarifa do ML: 17.88 → 19.37",
   "operacao": "Crânio Anatômico Decorativo 20cm",
   "valor": 1.49,
   "valor_tipo": "por unidade: perda · fora dos totais",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Cada venda perde/ganha a diferença: 17.88 → 19.37"
   ],
   "evidencia": [
    "2026-11-04T12:00:00Z · Tarifa do ML: 17.88 → 19.37 · fonte: API listing_prices ou vendas recentes"
   ],
   "origem": "observado em: API listing_prices ou vendas recentes. A origem da mudança não foi identificada (pode ter sido você, uma integração ou o Mercado Livre).",
   "faltando": [],
   "regra": null,
   "proximo": "Abra o anúncio no simulador de custos do Mercado Livre e confira a tarifa para o tipo de anúncio e a categoria atuais.",
   "texto": null,
   "prazo": null,
   "experimental": false,
   "caso": false
  },
  {
   "id": "FULL-INVC0003-full_saldo_inconsistente-7",
   "modulo": "Auditoria do estoque Full",
   "grupo": "a_investigar",
   "titulo": "Último saldo das operações (32) difere da foto atual do estoque (30).",
   "operacao": "produto INVC0003",
   "valor": null,
   "valor_tipo": "sem valor",
   "urgencia": "media",
   "confianca": "media",
   "calculo": [],
   "evidencia": [],
   "origem": "arquivos de demonstração do Full",
   "faltando": [
    "operações posteriores à última consultada",
    "prazo oficial para pedir revisão (não verificado)"
   ],
   "regra": null,
   "proximo": "",
   "texto": null,
   "prazo": null,
   "experimental": true,
   "caso": true
  },
  {
   "id": "RAD-MLB900100005-abaixo_da_margem_minima",
   "modulo": "Radar de prejuízos",
   "grupo": "perda_futura",
   "titulo": "Margem de 19,4%, abaixo da mínima de 20,0%.",
   "operacao": "Crânio Anatômico Decorativo 20cm",
   "valor": 0.0,
   "valor_tipo": "estimado · diferença para a meta × 0 unidade(s) dos últimos 30 dias",
   "urgencia": "media",
   "confianca": "alta",
   "calculo": [
    "Preço R$ 149,00; custos variáveis R$ 120,11 (produto R$ 54,58, perdas R$ 5,46, embalagem R$ 4,00, comissao R$ 19,37, frete R$ 28,77, impostos R$ 7,93)"
   ],
   "evidencia": [],
   "origem": "pedidos, anúncios, custos e publicidade coletados pelo app",
   "faltando": [],
   "regra": null,
   "proximo": "Veja o preço necessário para a margem mínima na calculadora.",
   "texto": null,
   "prazo": null,
   "experimental": false,
   "caso": false
  }
 ],
 "casos": {
  "status": [
   "IDENTIFICADO",
   "EM_CONFERENCIA",
   "AGUARDANDO_DOCUMENTACAO",
   "CONFIRMADO_PELO_VENDEDOR",
   "CONTESTACAO_APRESENTADA",
   "RESOLVIDO",
   "DESCARTADO",
   "VALOR_RECUPERADO",
   "REGULARIZADO_ESPONTANEAMENTE"
  ],
  "transicoes": {
   "IDENTIFICADO": [
    "DESCARTADO",
    "EM_CONFERENCIA",
    "REGULARIZADO_ESPONTANEAMENTE"
   ],
   "EM_CONFERENCIA": [
    "AGUARDANDO_DOCUMENTACAO",
    "CONFIRMADO_PELO_VENDEDOR",
    "DESCARTADO",
    "REGULARIZADO_ESPONTANEAMENTE",
    "RESOLVIDO"
   ],
   "AGUARDANDO_DOCUMENTACAO": [
    "CONFIRMADO_PELO_VENDEDOR",
    "DESCARTADO",
    "EM_CONFERENCIA",
    "REGULARIZADO_ESPONTANEAMENTE"
   ],
   "CONFIRMADO_PELO_VENDEDOR": [
    "CONTESTACAO_APRESENTADA",
    "DESCARTADO",
    "REGULARIZADO_ESPONTANEAMENTE",
    "RESOLVIDO"
   ],
   "CONTESTACAO_APRESENTADA": [
    "DESCARTADO",
    "RESOLVIDO",
    "VALOR_RECUPERADO"
   ],
   "RESOLVIDO": [],
   "DESCARTADO": [],
   "VALOR_RECUPERADO": [],
   "REGULARIZADO_ESPONTANEAMENTE": []
  },
  "so_vendedor": [
   "CONFIRMADO_PELO_VENDEDOR",
   "CONTESTACAO_APRESENTADA",
   "DESCARTADO",
   "REGULARIZADO_ESPONTANEAMENTE",
   "VALOR_RECUPERADO"
  ]
 },
 "publicidade": [
  {
   "item_id": "MLB900100000",
   "gasto": 10.8,
   "receita_atribuida": 240.0,
   "acos_real": 0.045,
   "roas_real": 22.22,
   "acos_equilibrio": 0.1612,
   "roas_equilibrio": 6.2,
   "lucro_estimado_atribuido": 3.69,
   "situacao": "dentro_da_meta",
   "observacao": "Receita e unidades são as atribuídas pelo Mercado Livre à publicidade; não provam que a venda não aconteceria sem o anúncio. Base da margem: média por venda de 4 pedido(s) do mês (preço, tarifa e frete de cada venda). Aproximação: as vendas atribuídas não são identificadas uma a uma.",
   "receita_total": 359.6,
   "margem_antes_pct": 0.1612,
   "margem_apos_pct": 0.1311,
   "tacos": 0.03,
   "titulo": "Luminária De Mesa Lua 15cm Decorativa"
  },
  {
   "item_id": "MLB900100001",
   "gasto": 21.6,
   "receita_atribuida": 240.0,
   "acos_real": 0.09,
   "roas_real": 11.11,
   "acos_equilibrio": 0.1146,
   "roas_equilibrio": 8.73,
   "lucro_estimado_atribuido": -17.6,
   "situacao": "prejuizo",
   "observacao": "Receita e unidades são as atribuídas pelo Mercado Livre à publicidade; não provam que a venda não aconteceria sem o anúncio. Base da margem: média por venda de 6 pedido(s) do mês (preço, tarifa e frete de cada venda). Aproximação: as vendas atribuídas não são identificadas uma a uma.",
   "receita_total": 209.4,
   "margem_antes_pct": 0.1146,
   "margem_apos_pct": 0.0115,
   "tacos": 0.1032,
   "titulo": "Vaso Decorativo Geométrico Para Plantas"
  }
 ],
 "promocao": {
  "margem_desejada": 0.1,
  "por_desconto": {
   "5": [
    {
     "titulo": "Chaveiro Personalizado Com Nome Kit 5",
     "preco": 19.9,
     "preco_promo": 18.9,
     "margem_normal": -0.75,
     "margem_promo": -0.38,
     "margem_promo_pct": -0.0201,
     "frete_promo": 5.65,
     "desconto_max_sem_prejuizo": null,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Organizador De Cabos Mesa Kit 10 Peças",
     "preco": 24.9,
     "preco_promo": 23.65,
     "margem_normal": 1.78,
     "margem_promo": 0.75,
     "margem_promo_pct": 0.0317,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.086,
     "desconto_max_meta": null,
     "veredito": "so_com_volume",
     "motivo": "abaixo da margem desejada; só compensa se vender 33 unidade(s) a mais no período",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Porta Canetas Hexagonal Organizador",
     "preco": 29.9,
     "preco_promo": 28.4,
     "margem_normal": 2.87,
     "margem_promo": 1.63,
     "margem_promo_pct": 0.0574,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.116,
     "desconto_max_meta": null,
     "veredito": "so_com_volume",
     "motivo": "abaixo da margem desejada; só compensa se vender 4 unidade(s) a mais no período",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Vaso Decorativo Geométrico Para Plantas",
     "preco": 34.9,
     "preco_promo": 33.15,
     "margem_normal": 3.65,
     "margem_promo": 2.22,
     "margem_promo_pct": 0.067,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.128,
     "desconto_max_meta": 0.006,
     "veredito": "so_com_volume",
     "motivo": "abaixo da margem desejada; só compensa se vender 6 unidade(s) a mais no período",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Luminária De Mesa Lua 15cm Decorativa",
     "preco": 89.9,
     "preco_promo": 85.41,
     "margem_normal": 14.49,
     "margem_promo": 10.78,
     "margem_promo_pct": 0.1262,
     "frete_promo": 24.57,
     "desconto_max_sem_prejuizo": 0.415,
     "desconto_max_meta": 0.335,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Kit Dados RPG 7 Peças Com Bolsa",
     "preco": 44.9,
     "preco_promo": 42.65,
     "margem_normal": 8.42,
     "margem_promo": 6.63,
     "margem_promo_pct": 0.1555,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.235,
     "desconto_max_meta": 0.125,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Crânio Anatômico Decorativo 20cm",
     "preco": 149.0,
     "preco_promo": 141.55,
     "margem_normal": 28.89,
     "margem_promo": 22.8,
     "margem_promo_pct": 0.1611,
     "frete_promo": 28.77,
     "desconto_max_sem_prejuizo": 0.237,
     "desconto_max_meta": 0.131,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Suporte Para Headset Gamer De Mesa",
     "preco": 39.9,
     "preco_promo": 37.9,
     "margem_normal": 8.84,
     "margem_promo": 7.18,
     "margem_promo_pct": 0.1894,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.268,
     "desconto_max_meta": 0.167,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [],
     "faltando": []
    }
   ],
   "10": [
    {
     "titulo": "Chaveiro Personalizado Com Nome Kit 5",
     "preco": 19.9,
     "preco_promo": 17.91,
     "margem_normal": -0.75,
     "margem_promo": -1.19,
     "margem_promo_pct": -0.0664,
     "frete_promo": 5.65,
     "desconto_max_sem_prejuizo": null,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Organizador De Cabos Mesa Kit 10 Peças",
     "preco": 24.9,
     "preco_promo": 22.41,
     "margem_normal": 1.78,
     "margem_promo": -0.27,
     "margem_promo_pct": -0.012,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.086,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Porta Canetas Hexagonal Organizador",
     "preco": 29.9,
     "preco_promo": 26.91,
     "margem_normal": 2.87,
     "margem_promo": 0.4,
     "margem_promo_pct": 0.0149,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.116,
     "desconto_max_meta": null,
     "veredito": "so_com_volume",
     "motivo": "abaixo da margem desejada; só compensa se vender 25 unidade(s) a mais no período",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Vaso Decorativo Geométrico Para Plantas",
     "preco": 34.9,
     "preco_promo": 31.41,
     "margem_normal": 3.65,
     "margem_promo": 0.81,
     "margem_promo_pct": 0.0258,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.128,
     "desconto_max_meta": 0.006,
     "veredito": "so_com_volume",
     "motivo": "abaixo da margem desejada; só compensa se vender 32 unidade(s) a mais no período",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Luminária De Mesa Lua 15cm Decorativa",
     "preco": 89.9,
     "preco_promo": 80.91,
     "margem_normal": 14.49,
     "margem_promo": 7.06,
     "margem_promo_pct": 0.0873,
     "frete_promo": 24.57,
     "desconto_max_sem_prejuizo": 0.415,
     "desconto_max_meta": 0.335,
     "veredito": "so_com_volume",
     "motivo": "abaixo da margem desejada; só compensa se vender 7 unidade(s) a mais no período",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Kit Dados RPG 7 Peças Com Bolsa",
     "preco": 44.9,
     "preco_promo": 40.41,
     "margem_normal": 8.42,
     "margem_promo": 4.85,
     "margem_promo_pct": 0.12,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.235,
     "desconto_max_meta": 0.125,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Crânio Anatômico Decorativo 20cm",
     "preco": 149.0,
     "preco_promo": 134.1,
     "margem_normal": 28.89,
     "margem_promo": 16.72,
     "margem_promo_pct": 0.1247,
     "frete_promo": 28.77,
     "desconto_max_sem_prejuizo": 0.237,
     "desconto_max_meta": 0.131,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Suporte Para Headset Gamer De Mesa",
     "preco": 39.9,
     "preco_promo": 35.91,
     "margem_normal": 8.84,
     "margem_promo": 5.54,
     "margem_promo_pct": 0.1543,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.268,
     "desconto_max_meta": 0.167,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [],
     "faltando": []
    }
   ],
   "15": [
    {
     "titulo": "Chaveiro Personalizado Com Nome Kit 5",
     "preco": 19.9,
     "preco_promo": 16.91,
     "margem_normal": -0.75,
     "margem_promo": -2.02,
     "margem_promo_pct": -0.1195,
     "frete_promo": 5.65,
     "desconto_max_sem_prejuizo": null,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Organizador De Cabos Mesa Kit 10 Peças",
     "preco": 24.9,
     "preco_promo": 21.16,
     "margem_normal": 1.78,
     "margem_promo": -1.31,
     "margem_promo_pct": -0.0619,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.086,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Porta Canetas Hexagonal Organizador",
     "preco": 29.9,
     "preco_promo": 25.41,
     "margem_normal": 2.87,
     "margem_promo": -0.84,
     "margem_promo_pct": -0.0331,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.116,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Vaso Decorativo Geométrico Para Plantas",
     "preco": 34.9,
     "preco_promo": 29.66,
     "margem_normal": 3.65,
     "margem_promo": -0.63,
     "margem_promo_pct": -0.0212,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.128,
     "desconto_max_meta": 0.006,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Crânio Anatômico Decorativo 20cm",
     "preco": 149.0,
     "preco_promo": 126.65,
     "margem_normal": 28.89,
     "margem_promo": 10.64,
     "margem_promo_pct": 0.084,
     "frete_promo": 28.77,
     "desconto_max_sem_prejuizo": 0.237,
     "desconto_max_meta": 0.131,
     "veredito": "nao_participar",
     "motivo": "abaixo da margem desejada",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Kit Dados RPG 7 Peças Com Bolsa",
     "preco": 44.9,
     "preco_promo": 38.16,
     "margem_normal": 8.42,
     "margem_promo": 3.06,
     "margem_promo_pct": 0.0802,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.235,
     "desconto_max_meta": 0.125,
     "veredito": "so_com_volume",
     "motivo": "abaixo da margem desejada; só compensa se vender 23 unidade(s) a mais no período",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Suporte Para Headset Gamer De Mesa",
     "preco": 39.9,
     "preco_promo": 33.91,
     "margem_normal": 8.84,
     "margem_promo": 3.88,
     "margem_promo_pct": 0.1144,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.268,
     "desconto_max_meta": 0.167,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Luminária De Mesa Lua 15cm Decorativa",
     "preco": 89.9,
     "preco_promo": 76.42,
     "margem_normal": 14.49,
     "margem_promo": 19.77,
     "margem_promo_pct": 0.2587,
     "frete_promo": 8.15,
     "desconto_max_sem_prejuizo": 0.415,
     "desconto_max_meta": 0.335,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [
      "abaixo de R$ 79 por Full/Coleta/Agências você paga o custo da tabela oficial de envios (art. 40538) pelo peso cadastrado"
     ],
     "faltando": []
    }
   ],
   "20": [
    {
     "titulo": "Chaveiro Personalizado Com Nome Kit 5",
     "preco": 19.9,
     "preco_promo": 15.92,
     "margem_normal": -0.75,
     "margem_promo": -2.84,
     "margem_promo_pct": -0.1784,
     "frete_promo": 5.65,
     "desconto_max_sem_prejuizo": null,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Organizador De Cabos Mesa Kit 10 Peças",
     "preco": 24.9,
     "preco_promo": 19.92,
     "margem_normal": 1.78,
     "margem_promo": -2.33,
     "margem_promo_pct": -0.117,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.086,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Porta Canetas Hexagonal Organizador",
     "preco": 29.9,
     "preco_promo": 23.92,
     "margem_normal": 2.87,
     "margem_promo": -2.07,
     "margem_promo_pct": -0.0865,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.116,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Vaso Decorativo Geométrico Para Plantas",
     "preco": 34.9,
     "preco_promo": 27.92,
     "margem_normal": 3.65,
     "margem_promo": -2.05,
     "margem_promo_pct": -0.0734,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.128,
     "desconto_max_meta": 0.006,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Crânio Anatômico Decorativo 20cm",
     "preco": 149.0,
     "preco_promo": 119.2,
     "margem_normal": 28.89,
     "margem_promo": 4.54,
     "margem_promo_pct": 0.0381,
     "frete_promo": 28.77,
     "desconto_max_sem_prejuizo": 0.237,
     "desconto_max_meta": 0.131,
     "veredito": "nao_participar",
     "motivo": "abaixo da margem desejada",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Kit Dados RPG 7 Peças Com Bolsa",
     "preco": 44.9,
     "preco_promo": 35.92,
     "margem_normal": 8.42,
     "margem_promo": 1.27,
     "margem_promo_pct": 0.0354,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.235,
     "desconto_max_meta": 0.125,
     "veredito": "so_com_volume",
     "motivo": "abaixo da margem desejada; só compensa se vender 74 unidade(s) a mais no período",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Suporte Para Headset Gamer De Mesa",
     "preco": 39.9,
     "preco_promo": 31.92,
     "margem_normal": 8.84,
     "margem_promo": 2.24,
     "margem_promo_pct": 0.0702,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.268,
     "desconto_max_meta": 0.167,
     "veredito": "so_com_volume",
     "motivo": "abaixo da margem desejada; só compensa se vender 12 unidade(s) a mais no período",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Luminária De Mesa Lua 15cm Decorativa",
     "preco": 89.9,
     "preco_promo": 71.92,
     "margem_normal": 14.49,
     "margem_promo": 16.05,
     "margem_promo_pct": 0.2232,
     "frete_promo": 8.15,
     "desconto_max_sem_prejuizo": 0.415,
     "desconto_max_meta": 0.335,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [
      "abaixo de R$ 79 por Full/Coleta/Agências você paga o custo da tabela oficial de envios (art. 40538) pelo peso cadastrado"
     ],
     "faltando": []
    }
   ],
   "25": [
    {
     "titulo": "Chaveiro Personalizado Com Nome Kit 5",
     "preco": 19.9,
     "preco_promo": 14.92,
     "margem_normal": -0.75,
     "margem_promo": -3.66,
     "margem_promo_pct": -0.2453,
     "frete_promo": 5.65,
     "desconto_max_sem_prejuizo": null,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Porta Canetas Hexagonal Organizador",
     "preco": 29.9,
     "preco_promo": 22.42,
     "margem_normal": 2.87,
     "margem_promo": -3.31,
     "margem_promo_pct": -0.1476,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.116,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Vaso Decorativo Geométrico Para Plantas",
     "preco": 34.9,
     "preco_promo": 26.17,
     "margem_normal": 3.65,
     "margem_promo": -3.47,
     "margem_promo_pct": -0.1326,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.128,
     "desconto_max_meta": 0.006,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Organizador De Cabos Mesa Kit 10 Peças",
     "preco": 24.9,
     "preco_promo": 18.67,
     "margem_normal": 1.78,
     "margem_promo": -2.16,
     "margem_promo_pct": -0.1157,
     "frete_promo": 5.65,
     "desconto_max_sem_prejuizo": 0.086,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Kit Dados RPG 7 Peças Com Bolsa",
     "preco": 44.9,
     "preco_promo": 33.67,
     "margem_normal": 8.42,
     "margem_promo": -0.52,
     "margem_promo_pct": -0.0154,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.235,
     "desconto_max_meta": 0.125,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Crânio Anatômico Decorativo 20cm",
     "preco": 149.0,
     "preco_promo": 111.75,
     "margem_normal": 28.89,
     "margem_promo": -1.54,
     "margem_promo_pct": -0.0138,
     "frete_promo": 28.77,
     "desconto_max_sem_prejuizo": 0.237,
     "desconto_max_meta": 0.131,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Suporte Para Headset Gamer De Mesa",
     "preco": 39.9,
     "preco_promo": 29.92,
     "margem_normal": 8.84,
     "margem_promo": 0.59,
     "margem_promo_pct": 0.0197,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.268,
     "desconto_max_meta": 0.167,
     "veredito": "so_com_volume",
     "motivo": "abaixo da margem desejada; só compensa se vender 56 unidade(s) a mais no período",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Luminária De Mesa Lua 15cm Decorativa",
     "preco": 89.9,
     "preco_promo": 67.43,
     "margem_normal": 14.49,
     "margem_promo": 12.34,
     "margem_promo_pct": 0.183,
     "frete_promo": 8.15,
     "desconto_max_sem_prejuizo": 0.415,
     "desconto_max_meta": 0.335,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [
      "abaixo de R$ 79 por Full/Coleta/Agências você paga o custo da tabela oficial de envios (art. 40538) pelo peso cadastrado"
     ],
     "faltando": []
    }
   ],
   "30": [
    {
     "titulo": "Chaveiro Personalizado Com Nome Kit 5",
     "preco": 19.9,
     "preco_promo": 13.93,
     "margem_normal": -0.75,
     "margem_promo": -4.48,
     "margem_promo_pct": -0.3216,
     "frete_promo": 5.65,
     "desconto_max_sem_prejuizo": null,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Porta Canetas Hexagonal Organizador",
     "preco": 29.9,
     "preco_promo": 20.93,
     "margem_normal": 2.87,
     "margem_promo": -4.54,
     "margem_promo_pct": -0.2169,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.116,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Vaso Decorativo Geométrico Para Plantas",
     "preco": 34.9,
     "preco_promo": 24.43,
     "margem_normal": 3.65,
     "margem_promo": -4.9,
     "margem_promo_pct": -0.2006,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.128,
     "desconto_max_meta": 0.006,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Organizador De Cabos Mesa Kit 10 Peças",
     "preco": 24.9,
     "preco_promo": 17.43,
     "margem_normal": 1.78,
     "margem_promo": -3.19,
     "margem_promo_pct": -0.183,
     "frete_promo": 5.65,
     "desconto_max_sem_prejuizo": 0.086,
     "desconto_max_meta": null,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Kit Dados RPG 7 Peças Com Bolsa",
     "preco": 44.9,
     "preco_promo": 31.43,
     "margem_normal": 8.42,
     "margem_promo": -2.3,
     "margem_promo_pct": -0.0732,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.235,
     "desconto_max_meta": 0.125,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Crânio Anatômico Decorativo 20cm",
     "preco": 149.0,
     "preco_promo": 104.3,
     "margem_normal": 28.89,
     "margem_promo": -7.62,
     "margem_promo_pct": -0.0731,
     "frete_promo": 28.77,
     "desconto_max_sem_prejuizo": 0.237,
     "desconto_max_meta": 0.131,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Suporte Para Headset Gamer De Mesa",
     "preco": 39.9,
     "preco_promo": 27.93,
     "margem_normal": 8.84,
     "margem_promo": -1.06,
     "margem_promo_pct": -0.038,
     "frete_promo": 6.85,
     "desconto_max_sem_prejuizo": 0.268,
     "desconto_max_meta": 0.167,
     "veredito": "nao_participar",
     "motivo": "com este desconto cada venda dá prejuízo",
     "premissas": [],
     "faltando": []
    },
    {
     "titulo": "Luminária De Mesa Lua 15cm Decorativa",
     "preco": 89.9,
     "preco_promo": 62.93,
     "margem_normal": 14.49,
     "margem_promo": 8.62,
     "margem_promo_pct": 0.137,
     "frete_promo": 8.15,
     "desconto_max_sem_prejuizo": 0.415,
     "desconto_max_meta": 0.335,
     "veredito": "participar",
     "motivo": "mantém a margem desejada",
     "premissas": [
      "abaixo de R$ 79 por Full/Coleta/Agências você paga o custo da tabela oficial de envios (art. 40538) pelo peso cadastrado"
     ],
     "faltando": []
    }
   ]
  }
 }
};

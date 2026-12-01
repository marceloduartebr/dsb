---
title: "Pluxee cancela cartões virtuais após acesso indevido que expôs CPF, nome e número do cartão"
description: "Incidente foi detectado em 25/11 e anunciado em 29/11; a empresa ainda não diz quantos titulares foram afetados."
pubDate: 2026-12-01T17:05:00-03:00
sourceName: "Agência Brasil"
sourceUrl: "https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/pluxee-cancela-cartoes-virtuais-apos-incidente-de-seguranca"
cover: "https://covers.duarte.top/covers/20261130-pluxee-vazamento-1236.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "cartoes", "beneficios", "anpd", "brasil"]
---

**Em uma linha:** a Pluxee contém o incidente cancelando cartões em lote, mas ainda não diz o alcance; sem esse número, o aviso ao titular fica genérico.

## O que aconteceu
A Pluxee, operadora de benefícios de alimentação e refeição, identificou na quarta-feira (25/11/2026) acesso não autorizado a parte do seu ambiente tecnológico no Brasil e anunciou o caso no domingo (29/11). Segundo a empresa, os dados acessados incluem CPF, nome do titular e número do cartão. Senhas, dados biométricos e credenciais de autenticação não teriam sido acessados.

Como medidas, a empresa cancelou preventivamente parte dos cartões virtuais potencialmente afetados, reforçou o monitoramento e suspendeu temporariamente algumas operações em plataformas digitais parceiras, já restabelecidas. Saldos, créditos e cartões físicos não foram alterados. A Pluxee informou ter comunicado o incidente à ANPD e afirmou não ter identificado transações indevidas ou tentativas de fraude. O número de titulares afetados não foi divulgado.

## Por que importa
CPF, nome e número de cartão juntos são matéria-prima para golpes de engenharia social e para fraude em comércio eletrônico. O cancelamento em lote mostra contenção rápida, mas também sugere que a empresa ainda não tinha, no momento do anúncio, a lista exata dos registros expostos. A LGPD e a regulamentação da ANPD pedem comunicação ao titular afetado, e isso depende de saber quem ele é.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso não autorizado ao ambiente tecnológico | Comunicado da empresa (29/11) | Alta |
| Exposição de CPF, nome e número do cartão | Confirmada pela empresa | Alta |
| Golpes de phishing e falsa central usando os dados | Alerta da própria empresa aos usuários | Média |
| Fraude com cartão virtual | Cartões cancelados; sem fraude identificada até agora | Média |

## O que fazer nesta semana
1. Mapear quais bases guardam documento (CPF) junto com dados de cartão ou de pagamento e justificar cada combinação — dono: DPO com o time de dados.
2. Testar se é possível gerar, em horas, a lista de titulares de um ambiente comprometido — dono: CISO.
3. Sinal de que funcionou: a lista de titulares afetados sai antes da decisão de cancelar "todos os potencialmente afetados".

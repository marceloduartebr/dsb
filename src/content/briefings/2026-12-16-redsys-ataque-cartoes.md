---
title: "Redsys confirma ataque a cartões digitados online e diz que não vai avisar os titulares"
description: "A empresa fala em 500 mil cartões, bancos falam em até 3 milhões, e a decisão de não notificar depende de qual número está certo."
pubDate: 2026-12-16T17:02:00-03:00
sourceName: "Xataka"
sourceUrl: "https://www.xataka.com/seguridad/redsys-confirma-ciberataque-unas-500-000-tarjetas-bancarias-potencialmente-afectadas-espana"
cover: "https://covers.duarte.top/covers/20261215-redsys-cartoes-ataque-1214.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "cartoes", "pagamentos", "espanha", "gdpr"]
---

**Em uma linha:** a Redsys usou o GDPR para não avisar titulares de cartões expostos, mas a própria contagem do incidente ainda varia de 500 mil a 3 milhões.

## O que aconteceu
A Redsys, processadora de pagamentos com cartão que atende a maior parte dos bancos e caixas de poupança da Espanha, confirmou em 14 de dezembro de 2026 um ciberataque à sua plataforma de comércio eletrônico. Segundo a empresa, a intrusão foi detectada e neutralizada em 30 de novembro e afetou compras online em que o cliente digitou manualmente os dados do cartão.

- Dados expostos, segundo a Redsys: número completo do cartão, data de validade e CVV. A empresa nega que os nomes dos titulares tenham sido expostos.
- Escala: cerca de 500 mil cartões, menos de 0,34% dos que operam no sistema, segundo a Redsys. Fontes bancárias ouvidas pelo El Confidencial falam em 2 a 3 milhões.
- Fora do alcance, segundo a empresa: pagamentos presenciais em maquininha, Bizum e compras online com cartão salvo.
- A Redsys diz não ter identificado operações fraudulentas consumadas ligadas ao caso e aplica regras antifraude à faixa de cartões afetada.
- Foram avisados a AEPD, o Banco de España, o CNPIC e a Oficina de Coordenação de Cibersegurança. A empresa citou o artigo 34.3.b do GDPR para não notificar diretamente os titulares.

## Por que importa
A Redsys é infraestrutura central de pagamentos de um país inteiro. Um ataque no fluxo de digitação manual atinge clientes de vários bancos ao mesmo tempo, e quem paga a conta de reemissão e antifraude são os emissores. A diferença entre a cifra oficial e a das fontes bancárias mostra que o escopo ainda não está fechado duas semanas depois da contenção.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Captura de dados no checkout de e-commerce | Redsys confirma número, validade e CVV de cartões digitados à mão | Alta |
| Escopo incerto | 500 mil (Redsys) contra 2 a 3 milhões (fontes bancárias, El Confidencial) | Alta |
| Fraude posterior com CNP | Redsys diz não ter fraude consumada; aplica regras antifraude à faixa afetada | Média |
| Notificação aos titulares | Redsys invoca o art. 34.3.b do GDPR para não avisar individualmente | Média |

## O que fazer nesta semana
1. Mapear todos os fluxos em que dados de cartão são digitados (checkout, call center, formulários) e quais sistemas e terceiros os tocam — dono: arquitetura de pagamentos.
2. Garantir que logs de transação permitam reconstruir, por janela de tempo, quais cartões passaram por cada fluxo — dono: segurança e operações de pagamento.
3. Sinal de que funcionou: em um simulado, a equipe entrega a lista de cartões de uma janela de 48 horas em um fluxo específico em menos de um dia.

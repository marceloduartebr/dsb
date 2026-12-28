---
title: "Nexi confirma roubo de dados de cartão de 42 mil transações, com CVV em alguns casos"
description: "Grupo italiano de pagamentos quantifica o incidente, mas não informa quantas pessoas foram afetadas nem por que os códigos estavam acessíveis."
pubDate: 2026-12-28T17:02:52-03:00
sourceName: "Nexi"
sourceUrl: "https://www.nexi.it/it/news/2026/dicembre/informativa-protezione-dati-personali"
cover: "https://covers.duarte.top/covers/20261227-nexi-vazamento-cartoes-1808.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "pagamentos", "italia", "pci dss"]
---

**Em uma linha:** o volume é pequeno, mas a presença do CVV obriga a perguntar onde esse dado estava e por quê.

## O que aconteceu

A Nexi detectou em 10 de dezembro de 2026 um acesso não autorizado a um de seus sistemas. Em aviso de 21 de dezembro, o grupo italiano de pagamentos confirmou, com elevado grau de certeza, a subtração de dados de transações, inclusive dados de cartões. Em um número limitado de casos, o código de segurança (CVV) também foi envolvido. Em um número ainda menor, dados de contato.

No dia 25, a empresa informou que o incidente afetou cerca de 42 mil transações, ou 0,0001% dos cerca de 42 bilhões que processa por ano. Diz ter avisado os clientes afetados, as bandeiras e as autoridades, incluindo o Garante, regulador italiano de proteção de dados.

A Nexi não informou o número de cartões ou de pessoas, o sistema atingido, a forma de entrada nem a duração do acesso. Transações não equivalem a cartões: o mesmo cartão pode aparecer mais de uma vez.

## Por que importa

Segundo o PCI Security Standards Council, em orientações citadas pelo Agenda Digitale, o CVV não pode ser guardado depois da autorização, nem cifrado. A exceção vale para emissores e empresas que os atendem, com necessidade legítima.

Não se sabe se os códigos foram capturados em trânsito, estavam em ambiente de emissão ou ficaram em logs e cópias. Por isso, não é possível afirmar que houve descumprimento da norma.

A empresa ressalta que a autenticação forte impede o uso isolado desses dados nas transações sujeitas a ela. O risco permanece nas compras que não exigem essa etapa e em golpes que usam dados reais para ganhar confiança.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Dados de cartão | Cerca de 42 mil transações, segundo a Nexi | Alta |
| CVV | Número limitado de casos; quantidade não informada | Alta |
| Dados de contato | Número ainda menor de casos | Média |
| Sistema e tempo de acesso | Não informados | Em apuração |

## O que fazer nesta semana

1. Procurar número de cartão e CVV em logs, bases de teste e exportações — segurança de dados e engenharia.
2. Confirmar que o CVV é descartado após a autorização em cada integração de pagamento — pagamentos e compliance PCI.
3. Perguntar aos provedores de pagamento quais dados retêm e por quanto tempo — gestão de terceiros.
4. Sinal de que funcionou: a varredura não encontra CVV fora do fluxo de autorização, e o resultado fica registrado.

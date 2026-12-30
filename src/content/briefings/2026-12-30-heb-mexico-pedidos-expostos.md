---
title: "H-E-B México para as vendas online após acesso indevido a pedidos"
description: "Cartões e senhas ficaram de fora, segundo a rede; endereço e histórico de compras, não."
pubDate: 2026-12-30T17:02:27-03:00
sourceName: "MVS Noticias"
sourceUrl: "https://mvsnoticias.com/economia/2026/12/28/h-e-b-mexico-sufre-ciberataque-y-suspende-ventas-en-linea-758287.html"
cover: "https://covers.duarte.top/covers/20261230-heb-mexico-pedidos-expostos-0802.jpg"
tipo: incidente
pais: mx
tags: ["vazamento", "varejo", "mexico"]
---

**Em uma linha:** um pedido de supermercado reúne nome, telefone, endereço e rotina da casa, mesmo sem nenhum dado de cartão.

## O que aconteceu
A H-E-B México informou em 28 de dezembro de 2026 que identificou, no dia 24, um acesso não autorizado a alguns pedidos da sua plataforma de compras online, que atende as bandeiras H-E-B e Mi Tienda del Ahorro. A rede pausou aplicativos e sites por precaução, abriu investigação com especialistas externos e está aplicando uma atualização de segurança.

Segundo a empresa, foram envolvidos nome, e-mail, telefone, endereço de entrega e histórico de pedidos de certos clientes. Dados de pagamento e credenciais de acesso não foram afetados, e a rede diz não armazenar dados de pagamento. Os clientes atingidos estão sendo avisados por e-mail. As lojas físicas funcionam normalmente.

A cobertura consultada não traz o número de afetados, a forma de entrada do invasor nem a data de retorno das vendas online.

## Por que importa
O histórico de pedidos permite um golpe convincente: quem liga sabe o que foi comprado e onde foi entregue. Também pode sugerir hábitos, composição da casa e, conforme os itens, informações de saúde.

A certificação PCI-DSS, citada pela empresa, trata dos dados de cartão. Ela não cobre o restante do cadastro.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Exposição de contato, endereço e histórico | Confirmada pela empresa para certos clientes | Alta |
| Golpe com dados reais de compra | A rede alertou que nunca pede senha, cartão ou pagamento por mensagem, ligação ou e-mail | Alta |
| Interrupção das vendas online | Aplicativos e sites pausados, sem data de retorno | Média |

## O que fazer nesta semana
1. Levantar onde o histórico de pedidos fica guardado, por quanto tempo e quem consegue consultá-lo — dono: dados e comércio eletrônico.
2. Reduzir a retenção de endereço e itens de pedidos antigos, e criar alerta para consulta em volume — dono: engenharia e segurança.
3. Sinal de que funcionou: a empresa consegue dizer, no mesmo dia, quais pedidos e quais clientes foram acessados.

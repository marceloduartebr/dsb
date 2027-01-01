---
title: "Coinbase: falha no processamento de depósitos permite desvio de caixa da empresa"
description: "Em 29/12, a corretora calculou a perda em US$ 87,5 milhões e atribuiu o caso a uma falha na verificação de depósitos em Solana."
pubDate: 2026-12-28T12:32:49-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html"
cover: "https://covers.duarte.top/covers/20261225-coinbase-falha-depositos-1719.jpg"
tipo: incidente
pais: us
tags: ["coinbase", "criptomoedas", "fraude", "logica-de-negocio"]
---

**Em uma linha:** a empresa diz que ninguém entrou nos sistemas, e mesmo assim o dinheiro saiu.

**Atualização (01/01/2027):** em relatório publicado em 29 de dezembro, a Coinbase calculou a perda em cerca de US$ 87,5 milhões de recursos próprios e explicou a falha, [segundo o Decrypt](https://decrypt.co/385809/coinbase-hack-cost-87-5-million-solana-bug). O sistema que processava depósitos em Solana acompanhava o saldo de um endereço sem conferir se a conta ainda pertencia à corretora, e creditou valores que nunca recebeu. Foram 298 depósitos falsos em 54 contas, entre 7h45 e 8h19 (UTC) de 25 de dezembro. A empresa mantém que os fundos de clientes não foram afetados.

## O que aconteceu
A Coinbase informou em 25 de dezembro de 2026 que atacantes exploraram uma falha no processamento de depósitos para levar recursos próprios da corretora. Jeff Lunglhofer, chefe de segurança da empresa, falou em "pequena quantia" do caixa corporativo.

Segundo a Coinbase, a falha foi corrigida, não houve acesso a sistemas ou contas e os fundos de clientes não foram afetados. A empresa diz que busca os responsáveis e tenta recuperar os valores. Naquele dia, não explicou como a falha foi usada.

Rastreadores de blockchain haviam apontado saques incomuns horas antes. A MLM Onchain contou cerca de US$ 80 milhões retirados por uma mesma entidade. A Lookonchain chegou a US$ 85,6 milhões, já convertidos em ether e DAI. O valor calculado depois pela Coinbase, US$ 87,5 milhões, ficou próximo dessas estimativas.

## Por que importa
O serviço de depósitos decide quando uma entrada vira saldo. Um erro nessa regra pode gerar prejuízo sem senha roubada nem conta invadida, e controles voltados a detectar intrusão podem não ver nada de errado.

Os alertas públicos saíram antes da declaração da empresa. Isso não significa que ela demorou a perceber: segundo o relatório, o monitoramento apontou a diferença oito minutos após o primeiro depósito falso. O último foi creditado 34 minutos depois do primeiro.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Falha na lógica de processamento de depósitos | Relatório da Coinbase, de 29/12 | Crítica |
| Perda de cerca de US$ 87,5 milhões | Estimativa da própria Coinbase | Alta |
| Mesma técnica contra outras corretoras | Testes relatados; não se sabe se alguma creditou os valores | Média |

## O que fazer nesta semana
1. Conciliar crédito concedido e valor efetivamente recebido antes de liberar saque — dono: engenharia de pagamentos.
2. Criar limite e alerta para saques altos ou em sequência logo após depósitos, com plantão em feriados — dono: antifraude e SOC.
3. Sinal de que funcionou: um depósito de teste com valor divergente é bloqueado antes do saque e gera alerta.

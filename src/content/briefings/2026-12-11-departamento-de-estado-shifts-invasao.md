---
title: "Invasão no SHIFTS tira do ar pagamentos de embaixadas dos EUA e expõe o limite do rótulo 'não classificado'"
description: "Sistema que paga diplomatas e agentes no exterior está fora do ar há duas semanas, e o Departamento de Estado não diz se dados saíram."
pubDate: 2026-12-11T08:34:00-03:00
sourceName: "NBC News"
sourceUrl: "https://www.nbcnews.com/politics/national-security/state-department-payment-tool-shuts-hack-sources-say-rcna613305"
cover: "https://covers.duarte.top/covers/20261211-state-dept-shifts-invasao-0730.jpg"
tipo: incidente
pais: us
tags: ["ataque-hacker", "governo", "estados-unidos", "dados-de-pagamento"]
---

**Em uma linha:** um sistema "não classificado" de pagamentos pode revelar, por agregação, quem está onde, e o governo ainda não diz o que foi acessado.

## O que aconteceu
A NBC News revelou em 7 de dezembro, com base em duas fontes, que invasores entraram cerca de duas semanas antes no SHIFTS, a plataforma não classificada usada por embaixadas dos EUA para pagar moradia, transporte, mensalidades escolares e salários de diplomatas e pessoal no exterior. Segundo a reportagem, o sistema também processa pagamentos de funcionários da CIA, do FBI e do Departamento de Defesa fora do país.

O Departamento de Estado confirmou atividade potencialmente inapropriada em um sistema não classificado. Um funcionário disse que a invasão foi identificada rapidamente e que a vulnerabilidade foi corrigida. O departamento não informou autoria nem se dados foram levados. O SHIFTS segue fora do ar, com um paliativo para manter os pagamentos. Não há prova pública que ligue o caso a outras invasões atribuídas à China.

## Por que importa
Dados de pagamento, endereço e conta bancária parecem de baixa sensibilidade quando vistos campo a campo. Agregados, podem identificar lotação de pessoal e até coberturas de serviços de inteligência. A classificação por sistema não captura esse risco de inferência.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso indevido ao SHIFTS | Confirmado pelo Departamento de Estado | Alta |
| Exfiltração de dados de pagamento e contas | Não confirmada nem descartada | A confirmar |
| Inferência de lotação e coberturas a partir dos pagamentos | Risco apontado por fonte ouvida na reportagem | Alta |

## O que fazer nesta semana
1. Rever a classificação de sistemas de folha, benefícios e reembolso considerando o que os dados revelam combinados — dono: governança de dados.
2. Mapear quem acessa essas bases e quais integrações exportam dados para fora delas — dono: IAM com RH.
3. Sinal de que funcionou: a empresa sabe dizer que inferências sensíveis um vazamento da folha permitiria.

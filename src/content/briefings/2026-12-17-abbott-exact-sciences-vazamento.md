---
title: "Abbott leva cinco meses para saber quem avisar em vazamento de 14,5 milhões"
description: "A unidade de diagnóstico de câncer foi invadida em junho e as cartas só saíram em dezembro, com dados de saúde e Social Security."
pubDate: 2026-12-17T12:31:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/abbott-data-breach-reportedly-impacts-14-5-million-people/"
cover: "https://covers.duarte.top/covers/20261217-abbott-diagnostico-vazamento-1209.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "saude", "vishing", "notificacao", "eua"]
---

**Em uma linha:** o tempo entre descobrir a invasão e notificar mede o tamanho do inventário que faltava.

## O que aconteceu
A Abbott começou a notificar as pessoas afetadas pelo incidente na Cancer Diagnostics, a antiga Exact Sciences. Segundo a SecurityWeek, rastreadores de vazamentos que se baseiam em registros regulatórios somam 14.458.982 pessoas; a Abbott não publicou um total oficial e a SecurityWeek não conseguiu verificar o número de forma independente. O registro no procurador-geral do Texas, publicado em 15 de dezembro de 2026, lista 1.315.174 texanos afetados. O acesso não autorizado começou por volta de 19 de junho, foi descoberto em 8 de julho e a análise dos dados terminou em 23 de novembro. Em agosto, a Abbott disse que foi um ataque de vishing, não ransomware. Segundo as cartas, foram expostos nome e número do Social Security e, conforme o caso, contato, data de nascimento, documentos, dados financeiros, de convênio e sinistros, diagnósticos e tratamentos. O ShinyHunters reivindicou o ataque em julho; a Abbott não nomeou o grupo e oferece 24 meses de monitoramento de identidade.

## Por que importa
Dados de diagnóstico e tratamento não podem ser trocados. E quase cinco meses entre a descoberta e a notificação indicam que a empresa precisou reconstruir, depois do incidente, quais registros pertenciam a quem.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Vishing contra funcionários | Atualização da Abbott em agosto | Alta |
| Dados de saúde e Social Security | Cartas de notificação | Crítica |
| Intervalo de cinco meses até notificar | Linha do tempo da Abbott | Alta |
| Dados publicados por grupo de extorsão | Reivindicação do ShinyHunters | Alta |

## O que fazer nesta semana
1. Mapear onde estão dados de saúde e identificadores em sistemas legados e de empresas adquiridas — dono: DPO.
2. Treinar o help desk contra vishing e exigir verificação fora do canal para redefinir acesso — dono: segurança da informação.
3. Sinal de que funcionou: conseguir listar, em um exercício, as pessoas cujos dados estão em um sistema em menos de uma semana.

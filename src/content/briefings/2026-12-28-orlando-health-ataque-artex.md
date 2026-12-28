---
title: "Orlando Health diz ter contido ataque com ARTEX, mas não informa se dados foram acessados"
description: "Rede de 28 hospitais voltou ao papel desde 20 de dezembro e ainda valida os sistemas antes de religar o prontuário eletrônico."
pubDate: 2026-12-28T17:02:52-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/orlando-health-confirms-ai-powered-artex-cyberattack/"
cover: "https://covers.duarte.top/covers/20261227-orlando-health-ataque-artex-1808.jpg"
tipo: incidente
pais: us
tags: ["incidente", "saude", "inteligencia artificial", "estados unidos"]
---

**Em uma linha:** conter o ataque encerra a emergência técnica; saber quais dados foram tocados é outra investigação.

## O que aconteceu

A Orlando Health começou a desligar sistemas de TI na noite de 20 de dezembro de 2026. Dias depois, atribuiu a interrupção a um ciberataque com o ARTEX, ferramenta que usa agentes de IA para automatizar etapas de invasão. O grupo opera 28 hospitais e 15 prontos-socorros independentes na Flórida, no Alabama e em Porto Rico, segundo o The Next Web.

As equipes passaram a usar papel, parte das cirurgias atrasou e algumas consultas foram para janeiro. Os prontos-socorros da Flórida seguiram abertos. O portal MyChart voltou em parte no dia 24, ainda sem agendamento, pagamento e renovação de receitas. No dia 26, a rede disse acreditar que o incidente está contido e que valida os sistemas antes de religar o prontuário eletrônico da Epic.

A organização não informou o ponto de entrada nem se dados de pacientes ou funcionários foram acessados. Também não publicou evidência técnica da ligação com o ARTEX.

Há três propostas de ação coletiva. Duas citam uma alegação anterior: em 19 de novembro, o grupo de extorsão Vortex listou a Orlando Health como vítima e disse ter 10,91 GB de arquivos. A rede não confirmou, e não há evidência pública que ligue o Vortex ao ataque desta semana.

## Por que importa

Em novembro, o FBI alertou que vários grupos usam o ARTEX contra setores como saúde, governo e finanças. Neste mês, recomendou automatizar a resposta a incidentes para acompanhar a velocidade desses ataques.

O tempo de resposta não depende só de detecção. Sem inventário de dados clínicos e de quem os acessa, a pergunta sobre pacientes afetados pode levar semanas.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Ataque automatizado com ARTEX | Atribuição da própria Orlando Health, sem detalhes técnicos | Alta |
| Continuidade assistencial | Uso de papel, cirurgias atrasadas e consultas remarcadas | Alta |
| Dados de pacientes e funcionários | Acesso não confirmado nem descartado | Em apuração |
| Golpes contra pacientes | A rede alertou sobre falsos funcionários | Média |

## O que fazer nesta semana

1. Testar o modo de contingência em papel, com receitas e pedidos de exame, por um turno — operações clínicas e continuidade.
2. Mapear onde ficam os dados de pacientes fora do prontuário: compartilhamentos, relatórios e exportações — governança de dados.
3. Definir quais contenções podem ser automáticas, como isolar servidor e revogar sessão — SOC.
4. Sinal de que funcionou: a equipe lista os repositórios clínicos que um servidor comprometido alcança em menos de um dia.

---
title: "CISA alerta para ataques com frameworks ofensivos de IA"
description: "A agência diz ter respondido a numerosos incidentes com ARTEX, PentAGI e similares, e o tempo até o acesso privilegiado já cabe numa tarde."
pubDate: 2026-12-02T08:38:00-03:00
sourceName: "CISA"
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks"
cover: "https://covers.duarte.top/covers/20261201-cisa-frameworks-ofensivos-ia-alerta-1313.jpg"
tipo: noticia
pais: us
tags: ["cisa", "inteligencia artificial", "acesso privilegiado", "governo", "eua"]
---

**Em uma linha:** a automação ofensiva com IA encurtou o caminho até a conta privilegiada, e a defesa precisa saber o alcance de cada credencial antes do incidente.

## O que aconteceu
Em 30 de novembro de 2026, a CISA publicou o alerta "Defending Against Malicious Use of Agentic Offensive Frameworks". A agência diz ter observado e respondido a numerosos incidentes envolvendo frameworks ofensivos agênticos (AOFs) em agências federais civis (FCEB), governos estaduais, locais, tribais e territoriais e organizações de infraestrutura crítica. As ferramentas citadas são ARTEX, Cairn, PentAGI, HexStrike e Cyber Strike AI. O alerta não nomeia órgãos afetados nem informa quantos incidentes houve.

Segundo o BleepingComputer, um alerta FLASH do FBI de novembro relatou intrusões com ARTEX que foram do primeiro alvo ao acesso privilegiado em menos de três horas.

## Por que importa
As mitigações recomendadas (proteger dispositivos expostos, priorizar correções das falhas de maior risco, autenticação moderna com MFA resistente a phishing, menor privilégio e segmentação) não são novas. A novidade é a velocidade: o intervalo entre a invasão e o acesso a dados sensíveis passou a ser medido em horas, o que reduz o espaço para levantar manualmente o que estava exposto.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Exploração automatizada de serviços expostos | Alerta da CISA de 30/11/2026 | Alta |
| Escalada rápida para contas privilegiadas | FLASH do FBI citado pelo BleepingComputer (menos de 3 h) | Alta |
| Alcance de dados por credencial comprometida | Não detalhado no alerta | A apurar em cada ambiente |

## O que fazer nesta semana
1. Revisar o inventário de serviços expostos à internet e fechar os que não têm dono — infraestrutura.
2. Mapear quais repositórios de dados sensíveis cada conta privilegiada consegue ler e reduzir o excedente — identidade e governança de dados.
3. Sinal de que funcionou: para qualquer conta administrativa, a equipe responde em minutos quais dados sensíveis estão ao seu alcance.

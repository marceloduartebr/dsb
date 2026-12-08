---
title: "Zero-day no OWA do Exchange é explorado e só há mitigação de emergência"
description: "A Microsoft confirma exploração da CVE-2026-145693 por e-mail preparado, sem patch disponível, e Exchange 2016 e 2019 não terão correção."
pubDate: 2026-12-08T08:35:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html"
cover: "https://covers.duarte.top/covers/20261207-microsoft-exchange-zero-day-owa-1815.jpg"
tipo: vulnerabilidades
pais: global
tags: ["exchange", "zero-day", "owa", "microsoft", "e-mail"]
---

**Em uma linha:** um e-mail aberto no OWA basta para o atacante agir na caixa postal da vítima, e a única defesa hoje é uma mitigação que precisa estar de fato aplicada.

## O que aconteceu
No domingo, 6 de dezembro de 2026, a Microsoft publicou o alerta da CVE-2026-145693 (CVSS 9,3), uma falha de cross-site scripting no Outlook Web Access do Exchange Server Subscription Edition, e afirmou que a exploração já foi detectada. Um e-mail especialmente preparado executa JavaScript no navegador de quem o abre no OWA, sob condições de interação que a empresa não detalhou; o script pode ler e enviar mensagens da vítima, e o atacante não precisa de conta própria. Não há atualização de segurança: a Microsoft reativou a mitigação de emergência usada antes para a CVE-2026-42897, aplicada automaticamente pelo Exchange Emergency Mitigation Service em servidores com a atualização de junho de 2026 ou posterior, e disponível pelo script EOMT para servidores isolados. A mitigação não protege sessões no Internet Explorer nem no modo IE do Edge. Segundo o BleepingComputer, Exchange 2016 e 2019, fora de suporte, também são vulneráveis e não receberão correção. O Exchange Online não é afetado. Não há atribuição a nenhum grupo.

## Por que importa
O Exchange on-premises continua comum em governo, saúde, indústria e serviços financeiros na América Latina. A caixa postal concentra anos de anexos com dados pessoais, contratos e documentos regulados. Com um vetor que age dentro da sessão do usuário, o servidor pode parecer íntegro enquanto o conteúdo das caixas é lido e reenviado.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| E-mail preparado executa JavaScript no OWA | Alerta da Microsoft, exploração detectada | Crítica |
| Ausência de patch, só mitigação | Microsoft: mitigação de emergência, sem data para correção | Alta |
| Exchange 2016 e 2019 sem correção futura | BleepingComputer | Alta |
| Mitigação removida ou bloqueada após julho | The Hacker News: não volta sozinha | Média |

## O que fazer nesta semana
1. Confirmar em cada servidor que a mitigação está aplicada (`Get-ExchangeServer | Format-List Name,MitigationsApplied,MitigationsBlocked`) e rodar o EOMT nos isolados — time de mensageria.
2. Mapear quais caixas postais guardam dados pessoais ou regulados e priorizar a revisão de acessos ao OWA desde 6/12 nessas caixas — segurança e privacidade.
3. Sinal de que funcionou: todos os servidores com a mitigação ativa, nenhum acesso pelo modo IE e um plano datado para sair do Exchange 2016 e 2019.

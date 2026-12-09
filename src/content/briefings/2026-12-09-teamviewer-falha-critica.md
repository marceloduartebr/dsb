---
title: "TeamViewer corrige cadeia de falhas CVSS 10 que permite executar código sem login"
description: "Falha nos clientes Remote, Tensor e ONE dá execução remota sem credencial nem clique; ainda não há exploração conhecida, mas o inventário decide a exposição."
pubDate: 2026-12-09T08:35:00-03:00
sourceName: "TeamViewer (boletim TV-2026-1017)"
sourceUrl: "https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/"
cover: "https://covers.duarte.top/covers/20261208-teamviewer-falha-critica-1723.jpg"
tipo: vulnerabilidades
pais: global
tags: ["teamviewer", "acesso-remoto", "cve", "msp", "patch"]
---

**Em uma linha:** a correção existe desde 7 de dezembro; o risco agora está nas instalações que ninguém lembra que existem.

## O que aconteceu
Em 7 de dezembro de 2026, a TeamViewer publicou o boletim TV-2026-1017, classificado como crítico, sobre uma cadeia de vulnerabilidades nos clientes TeamViewer Remote, Tensor e ONE, registrada como CVE-2026-125690. O vetor informado pela empresa é CVSS 3.1 10,0 (AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H): exploração pela rede, sem privilégio e sem interação do usuário, com possibilidade de execução de código no equipamento. A falha chegou pelo programa de bug bounty, e os detalhes técnicos serão divulgados depois que os usuários tiverem tempo de atualizar.

As versões corrigidas incluem 15.84.7 para Windows, Linux, macOS e Windows ARM (Full Client, Host, Quick Support e Portable), builds específicos para Android e iOS e as linhas legadas 15.64.12 (Windows 7 e 8), 14.7.48883 e 13.2. Os produtos DEX, Frontline e Engage não são afetados. A empresa diz não haver indício de exploração até a publicação.

## Por que importa
Acesso remoto é uma porta de entrada clássica para ransomware e para prestadores de serviço com acesso amplo. Com a publicação futura dos detalhes técnicos, a janela entre o boletim e a exploração tende a encurtar. A proteção do lado do servidor, que só aceita conexões de parceiros que já se conectaram antes ao equipamento, segundo a própria TeamViewer não substitui a atualização.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Execução remota sem login nos clientes | Boletim TV-2026-1017, CVSS 10,0 | Crítica |
| Instalações esquecidas ou fora da gestão de patches | Orientação do fabricante para parar o serviço quando não for possível atualizar | Alta |
| Parceiros já conhecidos ainda conseguem conectar em versões vulneráveis | Descrição da mitigação no servidor | Média |

## O que fazer nesta semana
1. Inventariar todas as instalações do TeamViewer, incluindo Quick Support e Portable, e atualizar para a versão corrigida — TI e endpoint.
2. Parar o serviço onde a atualização não puder ser feita e revisar quais fornecedores usam o TeamViewer para acessar o ambiente — segurança e gestão de terceiros.
3. Sinal de que funcionou: nenhuma versão abaixo da corrigida aparece no inventário de software e cada máquina com acesso remoto tem um dono e uma lista de dados que alcança.

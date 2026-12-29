---
title: "PaperCut corrige falhas já usadas em ataques e recomenda servidores fora da internet"
description: "Servidores NG/MF expostos foram alvo de ataques direcionados; as versões 26.0.8 e 25.0.15 já estão disponíveis e devem ser instaladas o quanto antes."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "PaperCut"
sourceUrl: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
cover: "https://covers.duarte.top/covers/20261224-post-359-1218.jpg"
tipo: vulnerabilidades
pais: global
tags: ["zero-day", "impressao", "edge"]
---

**Em uma linha:** o ataque já existe, a correção saiu e, até instalá-la, a defesa principal é manter bloqueado o acesso pela internet.

**Atualização (29/12/2026):** as versões corrigidas 26.0.8 e 25.0.15 já estão disponíveis. O [boletim da PaperCut](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/) lista sete CVEs, duas com nota 9,2 (CVE-2026-160619 e CVE-2026-160620), e confirma que a combinação de várias falhas permite executar código remotamente no servidor. Os ataques conhecidos são poucos e miraram servidores expostos à internet. Não há correção para a versão 24 ou anteriores: nesses casos, a orientação é migrar para a 26.0.8.

## O que aconteceu
Em 24 de dezembro, a PaperCut, de software de gestão de impressão, avisou que servidores PaperCut NG e MF acessíveis pela internet estão sendo explorados em ataques direcionados. A empresa fala em ataques complexos, de várias etapas, gerados com IA, e diz ter sido informada por grupos de inteligência e pelo laboratório de pesquisa em segurança da Anthropic.

O lançamento das versões 26.0.8 e 25.0.15 foi marcado para 28 de dezembro, às 23h UTC (20h de Brasília), e elas já estão disponíveis. Quem atualizou após o boletim de 10 de dezembro precisa atualizar de novo. A versão 24 e as anteriores não têm correção.

O boletim traz CVEs, pontuação e indicadores de comprometimento. Segundo a fabricante, os ataques encadearam até quatro vulnerabilidades.

## Por que importa
A PaperCut considera provável que o ataque tenha sido programado para esta época, de equipes reduzidas. E lembra que correções vêm sendo analisadas e transformadas em ataque por robôs em 24 a 48 horas.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Servidor NG/MF exposto à internet | Exploração direcionada confirmada pela fabricante | Crítica |
| Servidor ainda sem a atualização | Correções públicas, que podem ser analisadas para criar novos ataques | Alta |
| Versão 24 ou anterior | Sem correção, segundo a fabricante; é preciso migrar para a 26.0.8 | Alta |

## O que fazer nesta semana
1. Manter bloqueadas as conexões da internet para o servidor, inclusive por proxy reverso, até atualizar e verificar sinais de invasão — Redes.
2. Procurar sinais de invasão: administradores desconhecidos, plugins estranhos em `server/lib-ext`, `server.log` ausente ou cortado, reinícios sem explicação — Segurança.
3. Ler a lista de verificação da atualização e instalar já a 26.0.8 ou a 25.0.15, com o servidor de aplicação e os Site Servers juntos — TI.
4. Sinal de que funcionou: o servidor não responde de fora da rede e a página About mostra a versão corrigida.

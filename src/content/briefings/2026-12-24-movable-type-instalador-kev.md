---
title: "Movable Type: instalador esquecido no servidor permite executar comandos sem login"
description: "Duas falhas do CMS entraram no KEV em 23 de dezembro; a mais grave afeta até versões sem suporte desde a 3.3."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "Six Apart"
sourceUrl: "https://www.sixapart.jp/movabletype/news/2026/12/01-1100.html"
cover: "https://covers.duarte.top/covers/20261223-movable-type-instalador-kev-1925.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "cms", "movable-type", "edge"]
---

**Em uma linha:** um arquivo que só serve no dia da instalação virou a porta de entrada, e o site antigo que ninguém lista é o mais exposto.

## O que aconteceu
A CISA incluiu em 23 de dezembro de 2026 duas falhas do Movable Type, CMS da Six Apart, no catálogo de vulnerabilidades exploradas (KEV). O prazo para as agências federais dos EUA é 26 de dezembro.

A mais grave é a CVE-2026-125615, com CVSS 3.0 de 9,8. Um invasor sem login envia uma requisição ao mt-wizard.cgi, o assistente de instalação, e executa comandos no sistema operacional. A Six Apart publicou a correção em 1º de dezembro e já avisava que observava ataques. O EPSS de 23 de dezembro é de 26,4%.

A segunda é a CVE-2026-144980, com CVSS 3.0 de 7,5. Ela permite obter informações ocultas pela Data API, também sem login. A correção saiu em 22 de dezembro, de novo com ataques já observados pela fabricante. A mesma atualização corrige outras três falhas, entre elas uma de execução remota de código (CVE-2026-139968).

A primeira falha é corrigida nas versões 9.3.2, 9.0.12 e 8.8.8. Para cobrir as duas, é preciso chegar a 9.3.3, 9.0.13 ou 8.8.9. No Movable Type Premium baseado na linha 8.8, a versão é a 2.21. As versões sem suporte também são afetadas: desde a 3.3 na primeira falha e desde a 5.1 na atualização de 22 de dezembro. O PowerCMS, da Alfasado, também é afetado pela CVE-2026-125615.

## Por que importa
O instalador não é necessário depois que o site entra no ar, mas costuma ficar no servidor. Quem atualizou no início de dezembro resolveu só a primeira falha. E o patch não mostra se alguém entrou antes: os ataques à CVE-2026-125615 já eram observados no dia da correção.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Comandos sem login pelo mt-wizard.cgi | KEV e ataques observados pela Six Apart | Crítica |
| Dados ocultos lidos pela Data API | KEV e ataques observados pela Six Apart | Alta |
| Versões sem suporte ainda no ar | Afetadas desde a 3.3, segundo a fabricante | Alta |

## O que fazer nesta semana
1. Procurar mt-wizard.cgi e mt-data-api.cgi em todos os sites, inclusive hotsites, blogs antigos e servidores de agências — dono: infraestrutura web.
2. Apagar o mt-wizard.cgi e atualizar para 9.3.3, 9.0.13 ou 8.8.9; sem atualização imediata, desativar a Data API e restringir o mt.cgi por IP — dono: administração do CMS.
3. Revisar os registros de acesso em busca de requisições aos dois arquivos, inclusive antes de 1º de dezembro — dono: resposta a incidentes.
4. Sinal de que funcionou: nenhum site responde no endereço do mt-wizard.cgi, e cada instalação tem versão, dono e revisão de registros anotados.

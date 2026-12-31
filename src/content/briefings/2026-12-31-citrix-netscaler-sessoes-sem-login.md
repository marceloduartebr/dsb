---
title: "Citrix NetScaler: 94 sessões sem login em oito segundos, com falha corrigida em agosto"
description: "Pasta deixada aberta por um invasor mostra varredura em 69 países; a lista de equipamentos vulneráveis já foi baixada por terceiros."
pubDate: 2026-12-31T17:03:21-03:00
sourceName: "SOCRadar"
sourceUrl: "https://socradar.io/blog/cve-2026-19490-netscaler-mass-exploitation/"
cover: "https://covers.duarte.top/covers/20261230-citrix-netscaler-sessoes-sem-login-1726.jpg"
tipo: vulnerabilidades
pais: global
tags: ["citrix", "netscaler", "perimetro", "kev"]
---

**Em uma linha:** atualizar o NetScaler fecha a falha, mas não encerra as sessões que já foram abertas por ela.

## O que aconteceu

A SOCRadar publicou em 29 de dezembro de 2026 a análise de uma pasta de trabalho que um invasor deixou exposta na internet. Os arquivos mostram que, no dia 24, ele verificou 9.337 endereços de Citrix NetScaler em 69 países. Encontrou 98 vulneráveis à CVE-2026-19490 e, em uma execução de oito segundos, obteve sessão válida em 94.

A falha permite passar pela autenticação e tem CVSS 9,3 na nota da fabricante (9,8 no NVD). A Citrix publicou a correção em 19 de agosto, e a CISA incluiu a CVE no catálogo KEV em 9 de setembro.

O invasor tentou ainda obter controle total de seis equipamentos com outra falha, a CVE-2026-88771. Os scripts tinham erro de sintaxe, e não há registro de retorno dos alvos. A SOCRadar recomenda perícia mesmo assim.

Os números vêm dos arquivos do invasor e não foram confirmados pelas vítimas. O material não mostra roubo de dados. A autoria é desconhecida, e a empresa atribui confiança média à hipótese de uso de um agente de IA em parte do trabalho.

## Por que importa

A pasta continha a lista dos equipamentos vulneráveis, baixada por ao menos 34 endereços IP. Quem estava sem correção em 24 de dezembro deve presumir que outros grupos sabem disso.

O NetScaler costuma ser a entrada para aplicações internas. Uma sessão aceita como legítima não gera um alerta de senha errada, e o alcance depende do que o equipamento autoriza por padrão.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| NetScaler sem a correção de agosto | 94 sessões obtidas em 98 equipamentos vulneráveis, segundo a SOCRadar; no KEV desde 9/9 | Crítica |
| Sessões abertas antes da atualização | A correção não as invalida | Alta |
| Lista de alvos em circulação | Baixada por ao menos 34 endereços IP | Alta |
| Controle total do equipamento | Tentado em seis equipamentos, sem confirmação de sucesso | A verificar |

## O que fazer nesta semana

1. Atualizar para 14.1-73.64, 13.1-64.43 ou posterior; as versões 12.1 e 13.0 não têm correção e precisam ser substituídas — infraestrutura.
2. Encerrar todas as sessões ativas depois da atualização e confirmar que a autorização padrão está em DENY — redes e identidade.
3. Procurar, desde 24 de dezembro, acessos a `/cgi/samlauth` com RelayState iniciado por `Y3R4P`, sessões `anonymous` e reinícios sem explicação — operações de segurança.
4. Se houver indício de invasão, preservar a imagem do equipamento antes de reconstruí-lo e trocar credenciais, chaves e certificados — resposta a incidentes.
5. Sinal de que funcionou: cada NetScaler tem registro da versão, da data de encerramento das sessões e do resultado da busca por indícios.

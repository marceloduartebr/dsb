---
title: "NemesIIS vira porta para ransomware, e o patch não diz o que saiu antes dele"
description: "A CVE-2026-142748 já instala ransomware e, segundo logs do atacante, alcançou dezenas de órgãos públicos dos EUA; machine keys roubadas sobrevivem ao patch."
pubDate: 2026-12-19T08:50:00-03:00
sourceName: "The Register"
sourceUrl: "https://www.theregister.com/cyber-crime/2026/12/14/microsofts-nemesiis-nightmare-deepens-as-ransomware-crews-pile-in/5316408"
cover: "https://covers.duarte.top/covers/20261214-nemesiis-ransomware-orgaos-eua-1727.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "microsoft", "iis", "ransomware"]
---

**Em uma linha:** em uma RCE explorada em massa, corrigir é só o começo; o trabalho real é saber o que a aplicação comprometida conseguia ler.

## O que aconteceu
A CVE-2026-142748 (NemesIIS, CVSS 9,8), RCE sem autenticação no ASP.NET clássico corrigida no Patch Tuesday de dezembro de 2026, passou a ser usada para ransomware, segundo o The Register (14/12). A Unit 42 registrou duas implantações do ransomware Sorry, uma delas em um servidor Exchange sem patch usado como honeypot. A SOCRadar, com base em logs do próprio atacante, apontou 64 órgãos públicos dos EUA aparentemente comprometidos (44 locais, 10 estaduais e 10 federais, incluindo unidades de tribunais federais e sistemas dos Departamentos de Energia e do Interior); uma atualização elevou a contagem para 92 hosts com webshell em 78 organizações, 38 com execução como SYSTEM. Esses números vêm dos logs do atacante e não foram verificados de forma independente. A Huntress contou 1.579 servidores IIS comprometidos em 1.437 organizações até 9 de dezembro. A CISA incluiu a falha no catálogo KEV. Atacantes também estão roubando machine keys do ASP.NET, que permitem recuperar o acesso depois do patch.

## Por que importa
Aplicações ASP.NET clássicas costumam guardar strings de conexão e credenciais de banco no web.config. Um invasor com execução como SYSTEM lê esse arquivo e, a partir dele, os dados que a aplicação alcança. Patch sem troca de chaves e credenciais deixa a porta dos fundos aberta.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| RCE sem login no ASP.NET clássico | CVE-2026-142748, CVSS 9,8, no KEV | Crítica |
| Ransomware após exploração | Unit 42: duas implantações do Sorry | Alta |
| Persistência via machine keys | Roubo de chaves observado; acesso sobrevive ao patch | Alta |

## O que fazer nesta semana
1. Corrigir todos os servidores IIS com ASP.NET clássico e procurar webshells nos expostos desde o início de dezembro — dono: infraestrutura.
2. Trocar as machine keys do ASP.NET e as credenciais de banco usadas pelas aplicações afetadas — dono: equipes de aplicação e DBA.
3. Sinal de que funcionou: para cada servidor exposto, existe a lista dos bancos que ele acessa e a confirmação de que as credenciais foram rotacionadas.

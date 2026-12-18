---
title: "Barracuda ESG: terceira falha explorada desde novembro dá root sem login e apaga logs"
description: "CVE-2026-151754 (CVSS 9,2) entra no KEV; invasores ganharam root, deixaram persistência e limparam registros nos appliances atingidos."
pubDate: 2026-12-18T17:05:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/cisa-flags-21-flaws-under-active-attack.html"
cover: "https://covers.duarte.top/covers/20261218-barracuda-esg-vulnerabilidade-1400.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "barracuda", "email", "perimetro"]
---

**Em uma linha:** corrigir o ESG fecha a porta, mas só um log guardado fora do appliance mostra se alguém passou por ela.

## O que aconteceu
Em 17 de dezembro de 2026, a CISA adicionou ao catálogo Known Exploited Vulnerabilities (KEV) a CVE-2026-151754, falha de injeção de comandos de sistema operacional no Barracuda Email Security Gateway (ESG), com CVSS 9,2. Segundo a Barracuda, a exploração não exige credenciais válidas: basta acesso à interface web. A fabricante confirmou exploração em "um número limitado de appliances ESG"; na atividade investigada, os atacantes obtiveram root, instalaram arquivos maliciosos persistentes e removeram entradas de log. A Censys identificou cerca de 3.440 appliances ESG com serviços de e-mail acessíveis pela internet, cerca de 980 nos EUA; quantos estão vulneráveis não se sabe. O prazo da CISA para agências federais é 20 de dezembro.

É a terceira falha do ESG explorada desde novembro: CVE-2026-116606 (desvio de autorização sem autenticação) e CVE-2026-111560 (execução de comandos como root com acesso administrativo) entraram no KEV no mês passado.

## Por que importa
O gateway de e-mail processa anexos, contratos e dados pessoais de clientes e parceiros. Com root e logs apagados no próprio equipamento, a empresa perde a capacidade de dizer o que foi lido, condição para avaliar se há dado pessoal envolvido e se é preciso notificar.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Injeção de comandos sem autenticação na interface web | CVE-2026-151754, CVSS 9,2, KEV em 17/12 | Crítica |
| Persistência e remoção de logs após root | Investigação da Barracuda citada pelo The Hacker News | Alta |
| Exposição na internet | Cerca de 3.440 appliances segundo a Censys | Alta |

## O que fazer nesta semana
1. Confirmar a versão de cada ESG, aplicar a correção da Barracuda e tirar a interface web da internet — dono: time de infraestrutura de e-mail.
2. Comparar os logs enviados ao SIEM com os locais do appliance desde novembro e procurar lacunas — dono: SOC.
3. Sinal de que funcionou: nenhum ESG com interface exposta e logs contínuos fora do appliance para todo o período desde a primeira CVE de novembro.

---
title: "Apache Software Foundation é invadida por demonstração pública do Syncope"
description: "Demonstração dava senha de administrador a visitantes e abriu caminho até backups e credenciais internas."
sourceName: "Apache Software Foundation"
pubDate: 2026-12-31T08:32:17-03:00
sourceUrl: "https://infra.apache.org/blog/security-notice-2026.html"
cover: "https://covers.duarte.top/covers/20261230-apache-software-foundation-invasao-1418.jpg"
tipo: incidente
pais: global
tags: ["apache", "codigo-aberto", "credenciais", "backup"]
---

**Em uma linha:** uma demonstração pública com senha de administrador levou um invasor a sistemas internos, backups e credenciais da Apache.

## O que aconteceu

A Apache Software Foundation (ASF) identificou em 8/12/2026 um acesso não autorizado a parte da sua infraestrutura interna. A investigação chegou a uma instância pública de demonstração do Apache Syncope, software de gestão de identidades da fundação, que fornecia credenciais de administrador para testes.

Um componente incluído por padrão no Syncope permitia ao administrador executar comandos no servidor. A falha é a CVE-2026-149407, com CVSS 7,2 atribuído pela CISA-ADP, segundo o The Hacker News.

O acesso incluiu alguns sistemas internos, backups e credenciais guardadas neles. A ASF tirou a demonstração do ar, fechou os caminhos usados, trocou as credenciais que podem ter sido expostas e contatou os projetos e as partes que precisam agir.

A fundação diz não acreditar que código-fonte ou versões de projetos tenham sido afetados. O aviso não informa se dados foram copiados nem quem foi o responsável.

## Por que importa

A ASF mantém software presente em boa parte das empresas, então a integridade do código é a primeira pergunta. A resposta da fundação é tranquilizadora, mas está escrita como avaliação ("não acreditamos"), e vale acompanhar novos comunicados.

Quem usa o Syncope tem uma tarefa própria: atualizar não basta. O projeto pede que se verifique se o conector CMD continua no diretório de pacotes, mesmo depois da atualização.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Demonstração pública com senha de administrador | Confirmada pela ASF como origem do acesso | Alta |
| CVE-2026-149407 no Syncope | Usada no ataque; corrigida nas versões 4.1.5 e 4.2.0 | Alta |
| Backups e credenciais | Acesso confirmado; credenciais trocadas; cópia não informada | Alta |
| Código-fonte e versões dos projetos | ASF não acredita que tenham sido afetados | Baixa, até novo comunicado |

## O que fazer nesta semana

1. Atualizar o Apache Syncope para 4.1.5 ou 4.2.0, remover o arquivo JAR do conector CMD se ele ainda estiver no diretório de pacotes e reiniciar as instâncias Core — Identidade e Infraestrutura.
2. Isolar da rede interna os ambientes de demonstração e procurar credenciais guardadas em backups — Infraestrutura e Segurança.
3. Sinal de que funcionou: nenhuma demonstração alcança sistemas internos e toda credencial encontrada em backup foi trocada.

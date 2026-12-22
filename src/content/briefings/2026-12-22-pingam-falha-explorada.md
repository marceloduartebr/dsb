---
title: "PingAM: falha 9,5 explorada permite virar identidade reservada com um simples cadastro"
description: "A CVE-2026-133146 entrou no KEV em 17/12; instalações próprias com autocadastro exposto no realm principal dão acesso elevado a quem não tem login."
pubDate: 2026-12-22T08:32:00-03:00
sourceName: "CISA"
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261221-pingam-falha-explorada-0718.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "kev", "identidade", "ping-identity"]
---

**Em uma linha:** no PingAM instalado com configuração padrão, o autocadastro aberto vira caminho para acesso elevado, e a falha já é explorada.

## O que aconteceu
Em 17 de dezembro de 2026, a CISA adicionou a CVE-2026-133146, do Ping Identity PingAM, ao catálogo Known Exploited Vulnerabilities, com base em evidência de exploração ativa e prazo federal de correção em 20 de dezembro. A Ping Identity, como CNA, atribui CVSS 4.0 de 9,5 (crítica), sem necessidade de privilégio nem de interação do usuário, e marca a maturidade de exploração como "Attacked".

Segundo o registro da CVE, a falha afeta instalações próprias (incluindo PingAM com PingIDM e ForgeOps) com configuração padrão e o autocadastro de usuários exposto no realm de nível superior: o invasor registra um nome de usuário que colide com uma identidade reservada e obtém acesso elevado temporário. Versões afetadas: 7.0.0–7.0.2, 7.1.0–7.1.4, 7.2.0–7.2.2, 7.3.0–7.3.3, 7.4.0–7.4.2, 7.5.0–7.5.3, 8.0.0–8.0.2 e 8.1.0–8.1.1. O aviso da Ping (SECADV202609) exige login de suporte, e a versão corrigida de cada linha não foi confirmada publicamente. Não há nota EPSS publicada até a verificação; vítimas e autores não foram divulgados.

## Por que importa
O provedor de identidade emite os tokens em que aplicações, APIs e bases de dados confiam. Uma identidade elevada falsa herda esse alcance. Saber quais dados sensíveis estão acessíveis por cada papel administrativo é o que permite medir o dano depois de uma exploração assim.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Autocadastro no realm principal com nome reservado | CVE-2026-133146, CVSS 9,5 (Ping) | Crítica |
| Exploração ativa | KEV da CISA em 17/12/2026 | Crítica |
| Correção pouco transparente | Aviso restrito; versão corrigida não confirmada publicamente | Alta |

## O que fazer nesta semana
1. Desativar o autocadastro no realm de nível superior do PingAM e manter cadastro público só em sub-realms — dono: time de IAM.
2. Preservar logs e revisar cadastros recentes no realm principal, contas parecidas com administrativas e novos clientes OAuth 2.0 — dono: SOC.
3. Sinal de que funcionou: nenhuma jornada de criação de identidade no realm principal e a versão corrigida confirmada com a Ping.

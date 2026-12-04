---
title: "MSP — Acronis Backup para cPanel e WHM: falha sem login entra no KEV"
description: "A CVE-2026-87887 deixa um atacante sem credencial ler dados sensíveis pelo plugin de backup; é a segunda falha explorada no produto em três meses."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "Acronis"
sourceUrl: "https://security-advisory.acronis.com/advisories/SEC-12645"
cover: "https://covers.duarte.top/covers/20261204-acronis-cpanel-kev-0727.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "kev", "backup", "hospedagem"]
---

**Em uma linha:** o backup guarda uma cópia de tudo e, nesta falha, entrega parte disso sem login.

## O que aconteceu
A CISA adicionou a CVE-2026-87887 ao catálogo KEV em 3 de dezembro de 2026, com base em evidência de exploração ativa; o prazo para agências federais dos EUA é 17 de dezembro. Segundo o alerta SEC-12645 da Acronis, é uma falha de autorização indevida (CWE-863, CVSS 7,5) no plugin Acronis Backup para cPanel & WHM e na extensão para Plesk em Linux, que permite a um atacante remoto e sem privilégio obter informações sensíveis, sem impacto em integridade ou disponibilidade. A Acronis relata exploração em ataques limitados e direcionados contra instalações cPanel & WHM. Correções: plugin build 1.9.3.1031 ou posterior (ou retornar da 1.9.4 para a 1.9.3) e extensão para Plesk build 1.8.12.659 ou posterior. Em setembro, a CVE-2026-87886, no mesmo plugin, foi corrigida após exploração.

## Por que importa
Painéis de hospedagem concentram sites, bancos e backups de muitos clientes, muitas vezes sob gestão de um provedor. Uma falha de leitura sem login no componente de backup alcança cópias de dados que raramente aparecem no inventário de dados pessoais.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Leitura de informação sensível sem autenticação | SEC-12645, CVSS 7,5 | Alta |
| Exploração ativa | KEV da CISA (3/12/2026) e alerta da Acronis | Alta |
| Reincidência no mesmo produto | CVE-2026-87886, corrigida em setembro | Média |

## O que fazer nesta semana
1. Atualizar o plugin para 1.9.3.1031 ou a extensão Plesk para 1.8.12.659 e cobrar o mesmo do provedor de hospedagem — dono: infraestrutura.
2. Listar o que está nos backups gerenciados pelo painel e quais contêm dados pessoais — dono: DPO com infraestrutura.
3. Sinal de que funcionou: cada conjunto de backup tem dono e classificação no inventário de dados.

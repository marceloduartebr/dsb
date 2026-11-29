---
title: "GreyNoise identifica servidores de gerenciamento Check Point comprometidos em 22 organizações"
description: "Campanha GT13 roubou bancos de dados de firewall, credenciais e arquivos de CA interna entre 17 de outubro e 2 de novembro, com uso da CVE-2026-16232."
pubDate: 2026-11-29T08:32:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hackers-compromise-check-point-servers-in-22-organizations/"
cover: "https://covers.duarte.top/covers/20261125-check-point-servidores-comprometidos-gt13-0813.jpg"
tipo: incidente
pais: global
tags: ["check-point", "firewall", "cve", "threat-intel"]
---

Em uma linha: o servidor que gerencia o firewall virou fonte de credenciais e certificados para os atacantes.

## O que aconteceu
A GreyNoise detectou uma campanha, rastreada como GT13, que comprometeu 24 servidores Check Point Security Management em 22 organizações de 17 países, entre 17 de outubro e 2 de novembro de 2026, quando a empresa perdeu visibilidade. As vítimas incluem governo, serviços financeiros, energia, transporte, mineração e manufatura. Os ataques partiram de 99 IPs, e um servidor Rejetto HTTP File Server comprometido via CVE-2026-61500 serviu de relay. Na pós-exploração foi observada a CVE-2026-16232, bypass de autenticação no SmartConsole que a Check Point marcou em julho como zero-day explorado. Os invasores roubaram bancos de dados de firewall, credenciais, configurações e arquivos da CA interna, descarregaram políticas de segurança e tentaram movimento lateral. O acesso inicial não foi determinado.

## Por que importa
Consoles de gerenciamento de segurança concentram credenciais, configurações e material criptográfico, mas raramente entram no inventário de dados sensíveis. Comprometê-los dá ao atacante as chaves do restante do ambiente.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
|---|---|---|
| Comprometimento do servidor de gerenciamento | 24 servidores em 22 organizações, segundo a GreyNoise | Crítica |
| Bypass de autenticação CVE-2026-16232 | Exploração observada na pós-exploração | Crítica |
| Roubo de credenciais e arquivos de CA | Atividade registrada pela GreyNoise | Alta |

## O que fazer nesta semana
1. Confirmar a correção da CVE-2026-16232 e buscar os IoCs publicados pela GreyNoise nos servidores Check Point (dono: Engenharia de Rede).
2. Rotacionar credenciais e revisar certificados emitidos pela CA interna se houver qualquer indício (dono: IAM e PKI).
3. Incluir consoles de segurança no inventário de ativos com dados sensíveis e no monitoramento do SOC (dono: Segurança de Dados).

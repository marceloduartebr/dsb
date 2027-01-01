---
title: "vCenter: nova falha explorada entra no KEV, e a correção de novembro não basta"
description: "CVE-2026-149566 exige administrador, mas permite executar comandos no servidor; prazo federal nos EUA é 2/1."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "SOCRadar"
sourceUrl: "https://socradar.io/blog/trellix-hx-vmware-vcenter-exploited-flaws-cisa-kev/"
cover: "https://covers.duarte.top/covers/20270101-vmware-vcenter-kev-0804.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vmware", "kev", "cve", "vcenter"]
---

**Em uma linha:** a nota 7,2 parece moderada porque a falha exige administrador, e duas falhas anteriores do mesmo produto davam acesso sem senha.

## O que aconteceu

Em 30/12/2026, a CISA incluiu no catálogo KEV a CVE-2026-149566 (CVSS 7,2), injeção de comandos no fluxo de envio de e-mail (sendmail) do VMware vCenter. Agências federais civis dos EUA têm até 02/01/2027 para corrigir.

O atacante precisa de acesso de rede e de privilégios de administrador no vCenter. Com isso, executa qualquer comando no servidor. A CISA não detalha os ataques nem como o acesso de administrador foi obtido. O aviso da Broadcom, atualizado em 18/12, não menciona exploração.

As versões corrigidas são 9.1.2.0100, 9.0.2.0400 e 8.0 U3n. Quem instalou a 8.0 U3m ou a 9.1.2 em novembro ainda precisa atualizar. Não há medida de contorno, e o aviso não lista correção para o vCenter 7.0.

Outras duas falhas do vCenter, CVE-2026-123890 e CVE-2026-123903, permitem contornar a autenticação e também constam como exploradas. Não há evidência pública de que tenham sido usadas junto com a nova.

## Por que importa

Exigir administrador reduz a nota da falha. Na prática, uma credencial roubada ou uma conta criada durante a exploração das falhas de novembro já cumpre esse requisito.

O vCenter controla as máquinas virtuais da empresa. Quem executa comandos nesse servidor fica muito perto dos dados de todas elas.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| CVE-2026-149566 no vCenter | No KEV desde 30/12, com exploração confirmada pela CISA | Alta |
| Correção incompleta | 8.0 U3m e 9.1.2 de novembro não cobrem a nova falha | Alta |
| vCenter 7.0 | Sem correção listada no aviso da Broadcom | Alta |

## O que fazer nesta semana

1. Conferir o número exato da versão do vCenter e atualizar para 8.0 U3n, 9.0.2.0400 ou 9.1.2.0100 — Infraestrutura.
2. Revisar as contas de administrador do vCenter criadas desde novembro e remover as que não têm dono — Identidade.
3. Sinal de que funcionou: todas as instâncias na versão corrigida e cada administrador com responsável identificado.

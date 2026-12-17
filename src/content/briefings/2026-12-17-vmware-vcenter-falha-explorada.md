---
title: "vCenter: falha sem login entra no KEV e atacante leva a chave SAML em 69 segundos"
description: "CVE-2026-123903 (CVSS 9,8) dá administrador do SSO sem senha; o roubo da chave de assinatura sobrevive ao patch."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html"
cover: "https://covers.duarte.top/covers/20261216-vmware-vcenter-falha-explorada-1302.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vmware", "kev", "cve", "sso", "golden-saml"]
---

**Em uma linha:** corrigir o vCenter fecha a porta, mas uma chave SAML roubada continua abrindo todas as outras.

## O que aconteceu
Em 15 de dezembro de 2026 a CISA incluiu no catálogo KEV a CVE-2026-123903 (CVSS 9,8), falha de autenticação no serviço de diretório (vmdir) do VMware vCenter Server. Um atacante remoto, sem credencial e com acesso de rede, contorna a autenticação e executa operações privilegiadas no diretório, como criar administradores e ler informações do SSO. A correção saiu em novembro de 2026. Agências federais civis dos EUA têm até 18 de dezembro para aplicá-la.

Segundo o The Hacker News, com dados da Hive Pro, um atacante assistido por IA explorou a falha cinco dias após a divulgação em um vCenter Server 8.0.0 exposto à internet no Japão, usando uma prova de conceito pública. Em menos de um segundo obteve administração do diretório SSO; em 69 segundos criou um administrador persistente ("Service Monitor"), extraiu mais de 1.500 entradas (usuários, grupos, certificados e chaves de licença), a chave mestra do Kerberos, verificadores de senha de 28 contas e a chave privada de assinatura SAML. A BleepingComputer relata que a CISA também aponta uso da falha por grupos de ransomware.

## Por que importa
A chave de assinatura SAML permite forjar autenticações válidas (Golden SAML), e o acesso sobrevive ao patch e à redefinição de senhas. Quem atualizou o vCenter depois de exposto precisa tratar o ambiente como comprometido até provar o contrário.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| vCenter exposto à internet | Exploração cinco dias após a divulgação, PoC pública | Crítica |
| Roubo da chave SAML | Golden SAML persiste após patch e troca de senha | Crítica |
| Administrador persistente | Conta "Service Monitor" (svcmon) no grupo Administrators | Alta |
| Ransomware | CISA aponta uso por grupos de ransomware | Alta |

## O que fazer nesta semana
1. Aplicar a correção de novembro e tirar o vCenter da exposição direta à internet — dono: infraestrutura.
2. Procurar contas novas no grupo Administrators do SSO (como svcmon) e, se houve exposição, rotacionar a chave de assinatura SAML e a do Kerberos — dono: IAM e resposta a incidentes.
3. Sinal de que funcionou: nenhuma conta administrativa desconhecida no SSO e a lista de aplicações e dados que confiam no SSO do vCenter documentada.

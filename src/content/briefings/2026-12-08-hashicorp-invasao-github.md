---
title: "HashiCorp: invasão via bots do GitHub expõe chaves de assinatura de Vault e Terraform"
description: "Com as chaves de release roubadas, uma assinatura válida deixa de bastar como prova de confiança."
pubDate: 2026-12-08T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/"
cover: "https://covers.duarte.top/covers/20261207-hashicorp-invasao-github-1815.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "hashicorp", "terraform", "credenciais"]
---

**Em uma linha:** quando a chave de assinatura vaza, a cadeia de confiança do software precisa ser revalidada por fora.

## O que aconteceu
Em 5 de dezembro de 2026, duas contas de bot da HashiCorp no GitHub (hc-github-team-secure-vault-core e hashibot-web) enviaram branches para 12 repositórios. Segundo relatório da Aikido citado pelo BleepingComputer em 7 de dezembro, workflows do GitHub Actions e testes em Go extraíram credenciais de pelo menos seis repositórios, entre eles Vault, Packer, os providers do Terraform para AWS, Google e Azure e o portal de desenvolvedores. Foram expostas chaves de release de produção e staging, credenciais do serviço de assinatura, tokens do Artifactory, do Terraform Registry, do GitHub e da Vercel. Parte dos segredos saiu codificada em Base64 ou hexadecimal nos logs públicos dos jobs. A Aikido não encontrou código malicioso em branches padrão, releases publicados ou no site de produção. HashiCorp e IBM não haviam comentado até a publicação.

## Por que importa
Vault e Terraform estão no centro da infraestrutura de milhares de empresas. Com as chaves de assinatura expostas, atualizações automáticas deixam de ser seguras até a rotação ser confirmada.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Release assinado com chave roubada | Chaves de release e serviço de assinatura expostos | Crítica |
| Alteração de links de download | Token da Vercel do portal exposto | Alta |
| Segredos em logs públicos de CI | Base64/hex nos logs dos jobs | Alta |

## O que fazer nesta semana
1. Fixar versões de Terraform, providers, Vault e Packer e suspender upgrades automáticos, mantendo os lock files — dono: plataforma/DevOps.
2. Varrer logs, artefatos e caches de CI próprios em busca de segredos impressos, inclusive codificados — dono: AppSec.
3. Sinal de que funcionou: nenhuma nova versão HashiCorp é instalada antes do aviso oficial de rotação das chaves.

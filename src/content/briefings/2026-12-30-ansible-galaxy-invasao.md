---
title: "Ansible Galaxy fora do ar: invasão de 7 de dezembro expôs tokens e credenciais em logs"
description: "Red Hat investiga; adulteração de pacotes não está confirmada, e usuários devem revogar acessos do GitHub."
pubDate: 2026-12-30T12:33:50-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/"
cover: "https://covers.duarte.top/covers/20261229-post-394-1221.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "credenciais", "devsecops"]
---

**Em uma linha:** um log público virou canal de saída de credenciais do registro de automações.

## O que aconteceu
O Ansible Galaxy, registro público de automações para Ansible, está fora do ar desde 26/12, enquanto a Red Hat investiga uma invasão. A equipe da comunidade informou que trocou credenciais e invalidou todas as sessões.

Segundo a empresa de segurança Lava, que descobriu o caso:

- Em 7/12, um invasor explorou uma falha até então desconhecida no componente que processa pacotes enviados ao registro.
- O código rodava no servidor do Galaxy, e a saída ia para um log público.
- Os logs expuseram 62 tokens de usuários do GitHub, 31 tokens de API do Galaxy, a senha do banco de produção e um par de chaves da AWS, entre outros segredos.

A StepSecurity analisou 1.026 versões publicadas entre 7/12 e a retirada do ar e não encontrou mudança maliciosa nas que os usuários instalariam. Ressalva que só verificou o que os espelhos públicos preservaram. A Lava diz que ainda não se sabe se algum pacote foi modificado.

A Red Hat não publicou a causa raiz.

## Por que importa
Um registro de automação está na origem de mudanças em servidores e nuvem. A dúvida sobre a integridade dos pacotes alcança todo mundo que baixou algo no período.

O caso também mostra que segredo em log é segredo exposto. Ambientes próprios merecem atenção: segundo a Lava, o Private Automation Hub e o Galaxy NG usam o mesmo componente de importação e provavelmente também estão em risco.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Falha no processamento de pacotes | Relatada pela Lava; causa raiz não publicada pela Red Hat | Crítica |
| Segredos em logs públicos | 62 tokens do GitHub e credenciais de produção, segundo a Lava | Crítica |
| Pacotes adulterados | Não confirmado; análise parcial não encontrou mudança maliciosa | Em apuração |

## O que fazer nesta semana
1. Revogar o acesso do Ansible Galaxy nas configurações do GitHub e trocar tokens de publicação — desenvolvimento e DevOps.
2. Levantar tudo o que foi baixado do Galaxy desde 7/12 e comparar com uma cópia confiável, sem apagar caches — engenharia de plataforma.
3. Sinal de que funcionou: a lista de pacotes está conferida, os tokens foram trocados e uma busca por segredos nos logs roda de forma periódica.

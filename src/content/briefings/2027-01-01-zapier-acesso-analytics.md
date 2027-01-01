---
title: "Zapier: invasor consultou dados de clientes por quase quatro meses em ferramenta de análise"
description: "Chaves digitadas direto nas automações devem ser trocadas, inclusive as de fluxos pausados ou apagados."
pubDate: 2027-01-01T17:03:52-03:00
sourceName: "Zapier"
sourceUrl: "https://help.zapier.com/hc/en-us/articles/51564498263181-Security-Bulletin-December-31-2026-Unauthorized-access-to-internal-analytics-tool"
cover: "https://covers.duarte.top/covers/20270101-zapier-acesso-interno-0804.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "credenciais", "saas", "terceiros"]
analytics:
  sector: technology
  tech: [cloud-saas]
---

**Em uma linha:** a cópia dos dados usada para análise interna guardava chaves de clientes, e apagar a automação não apagou o risco.

## O que aconteceu

Em boletim publicado em 31/12/2026, a Zapier informou que um terceiro não autorizado usou a conta de um integrante da equipe para entrar no Looker, sua ferramenta interna de análise. Com as permissões dessa conta, consultou registros de clientes e configurações de automações (Zaps) entre 30/03 e 27/07/2026.

As consultas envolveram nomes, e-mails, hashes de senha e parte do conteúdo de chamados de suporte. O alcance exato ainda está em apuração.

O ponto mais sensível são as credenciais digitadas direto nos passos das automações, como chaves de API, tokens e senhas em Webhooks, Code by Zapier ou URLs. A empresa não consegue confirmar quais valores foram retidos ou usados e orienta tratá-las todas como expostas. Zaps pausados e apagados também estavam na base consultada.

A Zapier diz não ter evidência de impacto nas credenciais guardadas nas conexões padrão (App Connections), nos dados processados durante a execução dos Zaps nem de acesso direto às contas de clientes.

A empresa suspendeu a conta, revogou as sessões, passou a exigir SSO e MFA sem exceções nas ferramentas de análise e lançou um recurso para localizar credenciais em texto puro.

## Por que importa

Ferramentas de análise recebem cópias de dados de produção e raramente têm o mesmo nível de controle. Aqui, uma única conta com permissão legítima bastou.

Para o cliente, o risco sai da Zapier: uma chave exposta abre o sistema de destino, seja CRM, ERP ou banco de dados.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Credenciais em passos de automação | Zapier orienta tratar como expostas; inclui Zaps apagados | Crítica |
| Conta interna com acesso amplo | Uso das permissões existentes por quase quatro meses | Alta |
| Chamados de suporte | Parte do conteúdo foi consultada | Média |

## O que fazer nesta semana

1. Rodar a ferramenta de limpeza de credenciais da Zapier e trocar toda chave já digitada em passos, inclusive de Zaps antigos — Automação e TI.
2. Revisar, desde 30/03/2026, os logs dos serviços ligados a essas chaves — Segurança.
3. Sinal de que funcionou: nenhuma credencial em texto puro nas automações e as chaves antigas revogadas na origem.

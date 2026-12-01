---
title: "easyDNS confirma invasão que levou dados de clientes, hashes de e-mail e chaves AWS guardadas no painel"
description: "Atacante entrou por um sistema de monitoramento interno; os clientes notaram o uso indevido das chaves antes da empresa."
pubDate: 2026-12-01T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://bleepingcomputer.com/news/security/easydns-data-breach-exposes-customer-personal-info-aws-keys"
cover: "https://covers.duarte.top/covers/20261130-easydns-vazamento-1236.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "terceiros", "aws", "segredos", "dns"]
---

**Em uma linha:** um fornecedor que guarda segredos de clientes virou o atalho para a nuvem desses clientes.

## O que aconteceu
O registrador de domínios canadense easyDNS confirmou que um invasor obteve acesso em 25/11/2026 por um sistema interno de monitoramento que permitia executar comandos em vários servidores. No mesmo dia, o atacante copiou tabelas da base de clientes e leu chaves de API da AWS armazenadas no painel de controle. A empresa detectou o caso em 26/11, após login indevido em sua conta AWS e relatos de clientes sobre uso indevido de chaves (BYOK). Cerca de 550 clientes (aproximadamente 600 chaves BYOK e 150 chaves de subcontas) foram avisados naquele dia; em 27/11, cerca de 100 mil usuários ativos foram notificados.

Os dados expostos variam por cliente: nomes, e-mails, endereços, telefones e fax; dados limitados de cobrança (últimos quatro dígitos e validade do cartão, CEP); hashes de senha de 28.941 caixas do easyMail em 14.780 domínios (SHA-256 sem salt, segundo o BleepingComputer); um arquivo legado com 6.413 senhas SMTP de contas inativas; e chaves AWS e BYOK. Segundo a empresa, números completos de cartão, senhas de conta e chaves da API REST da easyDNS não foram levados. O sistema de monitoramento foi desligado, todas as senhas do painel serão redefinidas e os clientes foram orientados a girar as chaves AWS imediatamente.

## Por que importa
Chaves de nuvem guardadas em fornecedores ficam fora do inventário de segredos da maioria das empresas. Quando o fornecedor é invadido, o acesso do atacante não para nele: segue para as contas dos clientes. E o vetor aqui foi uma ferramenta de monitoramento com poder de execução, o tipo de sistema que costuma ter mais privilégio do que precisa.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Sistema de monitoramento com execução de comandos | Confirmado pelo CEO da easyDNS | Alta |
| Chaves AWS de clientes legíveis no fornecedor | Uso indevido relatado por clientes | Crítica |
| Hashes de senha sem salt | Reportado pelo BleepingComputer | Alta |
| Dados pessoais e de cobrança parciais | Confirmado pela empresa | Média |

## O que fazer nesta semana
1. Listar fornecedores que armazenam chaves de nuvem ou tokens da empresa e girar as que não têm escopo mínimo — dono: time de cloud.
2. Revisar ferramentas de monitoramento e observabilidade com permissão de execução remota — dono: CISO.
3. Sinal de que funcionou: toda chave de nuvem em terceiro tem dono, escopo e data de rotação conhecidos.

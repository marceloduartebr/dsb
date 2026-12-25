---
title: "PromptLayer fecha as portas após roubo de chaves de API de clientes"
description: "Invasor leu por inteiro as tabelas de credenciais de provedores de IA; a empresa diz que não consegue delimitar todo o acesso."
pubDate: 2026-12-25T17:02:29-03:00
sourceName: "PromptLayer"
sourceUrl: "https://www.promptlayer.com/"
cover: "https://covers.duarte.top/covers/20261225-promptlayer-chaves-api-ia-0755.jpg"
tipo: incidente
pais: us
tags: ["chaves-de-api", "ia", "terceiros", "credenciais", "eua"]
---

**Em uma linha:** quem entrega chaves de API a uma ferramenta de IA precisa saber quais entregou, porque a revogação depende do cliente mesmo quando o fornecedor deixa de existir.

## O que aconteceu
A PromptLayer, plataforma americana para gerenciar prompts e registrar chamadas a modelos de IA, informou em 22 de dezembro de 2026 que vai encerrar a empresa. O painel e a API não voltam ao ar.

Segundo o relatório da própria empresa, o invasor entrou na infraestrutura de produção em 18 de dezembro, provavelmente por uma falha na integração com provedores personalizados. A conta de serviço comprometida tinha permissões em excesso e deu acesso às credenciais do banco e à chave de criptografia que protegia as chaves de API dos clientes. No dia 19, um token do GitHub comprometido permitiu criar duas cópias temporárias do banco de produção.

Nas duas cópias, o invasor consultou as mesmas cinco tabelas de credenciais e segredos. A decifragem está confirmada para chaves da OpenAI e da Anthropic, mas a PromptLayer considera comprometidas todas as credenciais de provedores que guardava. A empresa também cita relatos de uso não autorizado nos provedores.

Uma das cópias registrou consultas que retornaram 50 mil registros de usuários, 50 mil de workspaces e 50 mil de organizações, com nomes, e-mails, hashes de senha quando existiam e metadados de conta.

## Por que importa
A criptografia não protegeu as chaves porque a mesma conta de serviço alcançava os dados e a chave para decifrá-los.

A empresa não encontrou evidência de extração em massa de logs de requisições, nem extração confirmada de prompts ou conjuntos de dados. Mas a auditoria configurada na época não registrava o acesso a cada arquivo nem quem o leu, e o Google confirmou que essa informação não pode ser recuperada. Por isso, a PromptLayer não descarta acesso a registros individuais.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Chaves de provedores de IA | Tabelas lidas por inteiro; decifragem confirmada para OpenAI e Anthropic | Crítica |
| Conta de serviço com permissão em excesso | Acesso ao banco e à chave de criptografia | Crítica |
| Dados de conta e workspace | Consultas com 50 mil registros em cada uma de três categorias | Alta |
| Logs de requisições | Sem evidência de extração em massa; auditoria insuficiente para descartar acesso | Média |

## O que fazer nesta semana
1. Revogar em cada provedor toda chave que já passou pela PromptLayer, inclusive as de teste, e conferir uso e cobrança desde 18 de dezembro — dono: engenharia de plataforma.
2. Listar as ferramentas de IA que guardam chaves da empresa, com responsável, escopo e limite de gasto de cada chave — dono: segurança e times de IA.
3. Verificar que tipo de dado pessoal ou confidencial seguia nos prompts e nos logs enviados à plataforma — dono: privacidade.
4. Sinal de que funcionou: nenhuma chave antiga responde e cada chave ativa tem dono e fornecedor identificados.

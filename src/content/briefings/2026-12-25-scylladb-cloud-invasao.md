---
title: "ScyllaDB: credencial removida, mas não revogada, trouxe o invasor de volta"
description: "Relatório independente descreve 17 horas entre um serviço interno exposto e as senhas dos bancos de clientes."
pubDate: 2026-12-25T08:32:25-03:00
sourceName: "NebuSec"
sourceUrl: "https://nebusec.ai/research/scylladb-security-incident/"
cover: "https://covers.duarte.top/covers/20261224-post-358-1218.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "nuvem", "credenciais"]
---

**Em uma linha:** apagar a credencial do cofre não a invalida; no dia seguinte à contenção, o invasor voltou com outras que ainda valiam.

## O que aconteceu
Entre 16 e 19 de dezembro, um invasor atacou o Scylla Cloud, serviço gerenciado de banco de dados da ScyllaDB. Segundo a NebuSec, contratada para investigar, a entrada foi uma falha até então desconhecida em um pequeno serviço interno de acompanhamento de builds, acessível pela internet. Ele expôs o token de administrador do Jenkins, e dali saíram todas as credenciais armazenadas.

Em cerca de 17 horas o invasor chegou à produção, onde leu senhas de bancos de clientes. Também clonou repositórios privados. Para entrar em cada cluster, criou regras de firewall que liberavam os próprios servidores. Foram essas regras, vistas na conta de um cliente, que revelaram o ataque no dia 18.

A ScyllaDB notificou 11 clientes e diz que houve saída de dados em um pequeno número de clusters, sem evidência de alteração. A empresa afirma que apenas o Scylla Cloud foi afetado.

## Por que importa
Depois da primeira contenção, o invasor voltou no dia 19. A NebuSec explica que as credenciais usadas tinham sido removidas do Jenkins, mas seguiam válidas nos emissores.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Serviço interno exposto à internet | Falha explorada para obter token do Jenkins | Alta |
| Credenciais concentradas no CI | Extraídas em bloco | Crítica |
| Dados em clusters de clientes | 11 clientes notificados; leitura confirmada em parte deles | Alta |
| Revogação incompleta | Segunda onda em 19 de dezembro | Alta |

## O que fazer nesta semana
1. Clientes do Scylla Cloud: trocar senhas, revisar IPs liberados e remover usuários desconhecidos — Dados e Segurança.
2. Listar as credenciais guardadas no CI, com emissor, alcance e dono — Engenharia de plataforma.
3. Incluir no plano de resposta a revogação no emissor, com verificação de que a chave deixou de funcionar — Segurança.
4. Sinal de que funcionou: uma credencial de teste revogada é recusada em todos os serviços.

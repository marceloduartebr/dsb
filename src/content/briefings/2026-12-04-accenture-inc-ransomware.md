---
title: "Accenture diz que alegação do grupo INC envolve só o ambiente de um cliente"
description: "Grupo afirma ter levado 35 GB com documentos de clientes e ameaça vazar credenciais S3; a Accenture investiga e não confirma volume nem dados pessoais."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/accenture-responds-to-inc-ransomware-groups-data-theft-claims/"
cover: "https://covers.duarte.top/covers/20261204-accenture-inc-alegacao-0727.jpg"
tipo: incidente
pais: us
tags: ["ransomware", "terceiros", "nuvem", "eua"]
---

**Em uma linha:** quando o ambiente de entrega de um fornecedor é atingido, o dado exposto é do cliente.

## O que aconteceu
O grupo de ransomware INC listou a Accenture em seu site de vazamentos em 1º de dezembro de 2026, alegando ter roubado mais de 35 GB, inclusive arquivos de clientes, e publicou capturas de documentos marcados como confidenciais com planos de avaliação de segurança e detalhes de redes, servidores, bancos de dados e produtos de segurança. Também ameaça divulgar credenciais de armazenamento S3 supostamente ligadas a um workspace da Accenture. À SecurityWeek (3/12), a empresa disse estar investigando e que o caso se refere "apenas a um ambiente de entrega de serviços para um cliente", sem ligação com sistemas que atendem outros clientes. A Accenture não nomeou o cliente, nem confirmou o volume, a criptografia de arquivos ou a exposição de dados pessoais. As alegações do grupo não foram verificadas de forma independente.

## Por que importa
Consultorias e integradores operam ambientes com acesso privilegiado a dados e infraestrutura dos clientes. Documentação de segurança e credenciais de nuvem nas mãos de um atacante encurtam o caminho para um segundo ataque, agora contra o cliente.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso ao ambiente de entrega de um cliente | Declaração da Accenture à SecurityWeek | Alta |
| Documentos de avaliação de segurança e topologia | Capturas publicadas pelo grupo (não confirmadas) | Alta |
| Credenciais S3 ameaçadas de divulgação | Alegação do grupo (não confirmada) | Alta |

## O que fazer nesta semana
1. Listar quais dados e credenciais de nuvem cada fornecedor de serviços mantém — gestão de terceiros e segurança.
2. Garantir que credenciais compartilhadas possam ser revogadas e rotacionadas em horas — time de nuvem.
3. Sinal de que funcionou: para cada fornecedor crítico existe um inventário atual de dados e chaves sob sua guarda.

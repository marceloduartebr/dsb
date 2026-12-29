---
title: "Blackboard ficou fora do ar no mundo todo após acesso não autorizado"
description: "Fornecedora diz que poucos clientes foram diretamente afetados, mas a plataforma de ensino foi desligada para todos."
pubDate: 2026-12-28T17:02:52-03:00
sourceName: "Blackboard (página de status)"
sourceUrl: "https://status.blackboard.com/incidents/c35ypdd8l8zq"
cover: "https://covers.duarte.top/covers/20261227-blackboard-incidente-lms-1808.jpg"
tipo: incidente
pais: global
tags: ["incidente", "educacao", "terceiros", "saas"]
---

**Em uma linha:** o acesso atingiu poucos clientes, segundo a fornecedora, mas a contenção parou todos.

**Atualização (29/12/2026):** a Blackboard informou em 28 de dezembro, às 8h35 no horário da costa leste dos EUA (10h35 em Brasília), que a plataforma foi restabelecida para todos os clientes, exceto o número limitado diretamente atingido pelo incidente. A empresa atribui o acesso não autorizado a um problema de configuração no login único (SSO) e diz que os dados dessas instituições podem ter sido afetados. Fora desse grupo, afirma, não houve acesso indevido a dados. A análise forense independente continua. Fonte: [página de atualizações da Blackboard](https://www.blackboard.com/outage-updates).

## O que aconteceu

Às 4h47 de 26 de dezembro de 2026, no horário da costa leste dos EUA, a Blackboard informou que investigava um incidente de segurança e que tiraria sua plataforma de ensino do ar por precaução. A página de status registrou interrupção total nas Américas, na Europa, no Oriente Médio, na Ásia-Pacífico e na África.

No dia 27, a empresa disse ter concluído a primeira fase da investigação e estar perto de terminar a correção. A retomada começaria ainda naquele dia e levaria de 24 a 36 horas para a maioria dos clientes. Parte deles teria de alterar configurações antes de recuperar o acesso, mesmo sem ter sido diretamente afetada.

A Blackboard fala em acesso não autorizado e em um número limitado de clientes diretamente afetados. A causa apontada é um problema de configuração no login único. A empresa não informou a autoria, os nomes das instituições nem quais tipos de dados podem ter sido afetados. Diz que já procurou as instituições que considera diretamente atingidas.

Na Bélgica, a KU Leuven e outras instituições ficaram sem a plataforma no período de estudo para as provas de janeiro. A Universidade Chinesa de Hong Kong também relatou a indisponibilidade.

## Por que importa

Em plataforma compartilhada, a contenção pode exigir desligar todos os clientes. A continuidade de quem não foi invadido passa a depender da investigação do fornecedor.

Há ainda a obrigação de notificar. Em geral, a universidade é a controladora dos dados, e o fornecedor, o operador. Sem saber o que está armazenado na plataforma, a instituição só consegue avaliar o risco quando o fornecedor responde.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso não autorizado | Confirmado pela Blackboard; atribuído a um problema de configuração no SSO | Alta |
| Indisponibilidade global | Serviço restabelecido em 28/12, exceto para os clientes diretamente atingidos | Média |
| Dados de alunos e professores | Podem ter sido afetados em um número limitado de instituições; tipos de dados não informados | Em apuração |
| Configurações de clientes | Mudança exigida de parte deles; há instruções da Blackboard para atualizar o SAML | Média |

## O que fazer nesta semana

1. Listar dados, integrações e contas de serviço ligados à plataforma de ensino — TI acadêmica e encarregado de dados.
2. Pedir ao fornecedor confirmação por escrito sobre a instituição e as mudanças de configuração exigidas — gestão de terceiros.
3. Manter cópia do material essencial e um canal alternativo para provas e entregas — área acadêmica.
4. Sinal de que funcionou: a instituição sabe quais categorias de dados avaliar antes da resposta final do fornecedor.

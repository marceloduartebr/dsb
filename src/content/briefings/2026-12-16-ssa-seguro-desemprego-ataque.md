---
title: "Seguridade Social dos EUA corta conexões com sistemas estaduais de seguro-desemprego após onda de ataques"
description: "A SSA suspendeu o elo usado para verificar a identidade de quem pede o benefício, depois de ataques a ao menos 17 estados."
pubDate: 2026-12-16T08:38:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/social-security-cuts-links-to-state-systems-unemployment"
cover: "https://covers.duarte.top/covers/20261215-ssa-seguro-desemprego-ataque-0759.jpg"
tipo: incidente
pais: us
tags: ["setor-publico", "integracoes", "identidade", "estados-unidos", "ataque"]
---

**Em uma linha:** quando o parceiro é atacado, a integração vira risco, e só religa com segurança quem sabe o que passa por ela.

## O que aconteceu
Em 12 de dezembro de 2026, a Social Security Administration (SSA) informou que suspendeu temporariamente as conexões com os sistemas estaduais de seguro-desemprego, para impedir que um incidente se espalhe além do ponto de origem, e que trabalha com parceiros federais para restabelecer a ligação com os estados não afetados ou confirmados como seguros. Os estados usam dados da SSA para verificar a identidade de quem pede o benefício. A medida segue ataques a pelo menos 17 sistemas estaduais de seguro-desemprego em uma semana, com ao menos 7 portais fora do ar. Maryland declarou estado de emergência e tirou seu portal do ar; Illinois desligou o sistema estadual de contabilidade depois que a mantenedora CGI relatou atividade suspeita, com interrupções ligadas à CGI também em Iowa, Colorado e Arizona. O Departamento do Trabalho coordena a resposta com os estados.

## Por que importa
A ligação entre a SSA e os estados existe para validar identidade com dados sensíveis. Em um ataque em cadeia, cada integração é um caminho possível para o problema se espalhar, e a decisão de religar depende de saber exatamente o que cada conexão transporta.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Propagação por integração entre órgãos | Suspensão das conexões pela SSA | Alta |
| Fornecedor comum a vários estados | Interrupções ligadas à CGI em quatro estados | Alta |
| Fraude de benefício com dados de identidade | Ataques a portais de seguro-desemprego | Alta |

## O que fazer nesta semana
1. Inventariar as integrações com parceiros e órgãos externos e os dados pessoais que cada uma transporta — Arquitetura / Privacidade.
2. Definir para cada integração um plano de corte e de religação com critério de segurança — Segurança / Continuidade.
3. Sinal de que funcionou: a empresa consegue desligar uma integração específica sem derrubar as outras e sabe dizer quais titulares deixam de ser atendidos.

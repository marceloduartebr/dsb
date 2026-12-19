---
title: "Receita britânica sabia da falha meses antes e não avisou 8,5 milhões de contribuintes"
description: "Advertência da ICO mostra que o HMRC aceitou o risco de uma falha de 2017 em um data center legado, e invasores copiaram dados de contato de 8,5 milhões de pessoas."
pubDate: 2026-12-19T08:50:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/british-tax-agency-hacked-and-never-told-victims"
cover: "https://covers.duarte.top/covers/20261218-hmrc-vazamento-1826.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "reino-unido", "ico", "setor-publico", "gestao-de-vulnerabilidades"]
---

**Em uma linha:** a política de correção existia, mas o sistema que seria desligado ficou de fora dela, e 8,5 milhões de registros saíram por uma falha de 2017.

## O que aconteceu
A ICO publicou em 18/12/2026 uma advertência formal (reprimand) contra o HMRC, a Receita do Reino Unido. Segundo a ICO e a resposta oficial do HMRC no gov.uk, houve acesso não autorizado no fim de 2023 a registros de contato de clientes guardados em um data center legado: nomes, endereços e datas em que cada pessoa contatou o órgão, num total de 8,5 milhões de registros.

A entrada foi a CVE-2017-10271, falha do Oracle WebLogic divulgada em 2017. Segundo o The Record, um terceiro avisou o HMRC em março de 2023; o órgão considerou o risco aceitável porque planejava sair daquele data center. A migração atrasou, os invasores extraíram dados em várias ocasiões até pelo menos 25/10/2023, o NCSC alertou o HMRC em janeiro de 2024 e a correção foi de fevereiro a dezembro de 2024. O HMRC diz que nenhuma conta tributária foi acessada, que não há evidência de fraude e que os afetados não precisam fazer contato.

## Por que importa
A política interna do HMRC exigia correção de falhas de alto risco em 30 dias, e o Cyber Essentials, citado pela ICO como mínimo, exige 14 dias. O sistema legado não passou por varredura de vulnerabilidades nem teste de intrusão. A ICO concluiu que o vazamento poderia ter sido evitado e que houve violação da lei de proteção de dados entre 2018 e 2024. É a segunda advertência ao HMRC desde janeiro de 2022.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Falha antiga sem correção em sistema legado | CVE-2017-10271 explorada; aviso em março de 2023 | Alta |
| Exceção de risco sem prazo de revisão | Risco "aceitável" enquanto a migração atrasava | Alta |
| Titulares não informados | HMRC diz que não vai contatar os afetados | Média |

## O que fazer nesta semana
1. Listar os sistemas marcados para desativação e os dados pessoais que ainda guardam — dono: arquitetura de dados.
2. Dar prazo e dono a cada exceção de risco aberta para sistema legado — dono: CISO.
3. Sinal de que funcionou: nenhuma exceção de patch crítico passa de 30 dias sem nova aprovação registrada.

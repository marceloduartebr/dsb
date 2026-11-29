---
title: "College Board confirma invasão via cadastro e investiga fornecedor que guarda pedidos de bolsa"
description: "Invasores usaram IA para achar falha no cadastro e chegar a contas de estudantes; o terceiro com declarações de imposto também foi atingido."
pubDate: 2026-11-29T17:02:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/college-board-confirms-data-breach-after-unauthorized-password-changes/"
cover: "https://covers.duarte.top/covers/20261128-college-board-vazamento-1732.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "terceiros", "educacao", "estados-unidos"]
---

**Em uma linha:** as notas estão protegidas, mas o que preocupa as famílias são os documentos fiscais que estavam com um fornecedor também invadido.

## O que aconteceu
O College Board, que aplica o SAT e os exames AP nos EUA, confirmou em 28/11/2026 um vazamento de dados. Segundo a organização, invasores usaram ferramentas de IA para encontrar uma vulnerabilidade na página de cadastro de contas profissionais, iniciaram redefinições de senha de estudantes no feriado de Ação de Graças e acessaram nomes e e-mails de cadastro. Um fornecedor terceiro que armazena os pedidos de bolsa (CSS Profile) sofreu uma invasão separada no mesmo período, que a entidade acredita estar ligada ao ataque. Novos cadastros e o CSS Profile foram suspensos; o número de contas afetadas não foi divulgado.

## Por que importa
O CSS Profile e o IDOC recebem SSN, renda familiar, patrimônio e declarações de imposto. O banco de notas e questões ficou intacto, segundo a entidade, mas o que foi acessado no fornecedor ainda está em investigação, a poucos dias de prazos de bolsa (1º de dezembro) e do SAT de 5 de dezembro.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
|---|---|---|
| Falha no cadastro de contas profissionais | Confirmada pelo College Board ao BleepingComputer | Alta |
| Tomada de contas por redefinição de senha | Relatos de estudantes e confirmação da entidade | Alta |
| Invasão no fornecedor de pedidos de bolsa | Confirmada; escopo em investigação | Crítica |

## O que fazer nesta semana
1. Listar quais terceiros guardam documentos de clientes e quais tipos de dado cada um recebe — dono: privacidade/DPO.
2. Revisar fluxos de cadastro e redefinição de senha com teste de abuso automatizado — dono: segurança de aplicações.
3. Sinal de que funcionou: em um incidente simulado no fornecedor, a lista de registros afetados sai em horas, não semanas.

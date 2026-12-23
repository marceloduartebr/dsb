---
title: "Caixa Geral de Depósitos: app fora do ar e uma dúvida sobre dados apenas visualizados"
description: "O banco estatal português não vê indícios de comprometimento; a imprensa fala em possível visualização de dados, sem prova de extração."
pubDate: 2026-12-23T08:32:12-03:00
sourceName: "Observador"
sourceUrl: "https://observador.pt/especiais/dados-podem-ter-sido-expostos-mas-nucleo-informatico-do-banco-nao-foi-afetado-o-que-se-sabe-sobre-o-ciberataque-a-caixa/"
cover: "https://covers.duarte.top/covers/20261222-caixa-geral-de-depositos-ciberataque-0735.jpg"
tipo: incidente
pais: eu
tags: ["portugal", "banco", "gdpr", "homebanking"]
---

**Em uma linha:** dado visto por quem não devia também é incidente, mesmo sem prova de que tenha sido copiado.

## O que aconteceu
A Caixa Geral de Depósitos (CGD), banco estatal de Portugal, confirmou em 21 de dezembro de 2026 um ciberataque detectado por seus sistemas internos no domingo, dia 20. Segundo o Observador, o alerta foi um login indevido. O banco suspendeu por precaução o site, o homebanking e o aplicativo Caixadirecta, e avisou as autoridades.

O site institucional voltou na segunda-feira. O Centro Nacional de Cibersegurança prevê retomada progressiva do restante em dois dias. Cartões, saques e caixas Multibanco continuaram funcionando.

Sobre os dados, há duas versões. A CGD afirma que não identificou "quaisquer indícios de comprometimento dos dados ou das contas" dos clientes. O Observador relata uma eventual "visualização" de dados de clientes, sem evidência de extração, e informa que o banco não respondeu às suas perguntas até a publicação. A investigação continua.

## Por que importa
O GDPR trata como violação de dados pessoais também o acesso não autorizado, e não só a cópia ou o vazamento. A diferença entre "viram" e "levaram" muda a gravidade, mas não elimina a obrigação de avaliar o risco para os titulares. Para isso, é preciso registro de consulta: qual conta abriu qual cadastro e quando.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Login indevido em sistema do banco | Relato do Observador; ataque confirmado pela CGD | Alta |
| Possível visualização de dados de clientes | Relato do Observador, não confirmado pelo banco | Alta |
| Golpes que usam o ataque como pretexto | Alerta da CGD aos clientes | Média |

## O que fazer nesta semana
1. Verificar se os sistemas com dados de clientes registram leitura, e não só alteração e exportação — dono: segurança e donos dos sistemas.
2. Definir com o DPO como avaliar um acesso sem prova de cópia, incluindo o prazo de notificação — dono: DPO e jurídico.
3. Sinal de que funcionou: a partir de uma conta de teste, a equipe lista todos os registros de clientes que ela consultou em 24 horas.

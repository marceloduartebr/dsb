---
title: "LOT tem dados baixados por invasor que entrou com login de fornecedor do sistema de reclamações"
description: "A companhia aérea polonesa confirmou o roubo de parte dos dados via fornecedor terceirizado, mas não diz quais nem de quantos passageiros."
pubDate: 2026-12-16T08:37:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/poland-airline-cyberattack-europe"
cover: "https://covers.duarte.top/covers/20261215-lot-polish-airlines-vazamento-0759.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "terceiros", "aviacao", "polonia", "gdpr"]
---

**Em uma linha:** o invasor entrou na LOT pela porta do atendimento terceirizado, e a empresa ainda não sabe dizer o que saiu.

## O que aconteceu
Em 12 de dezembro de 2026, a Polska Grupa Lotnicza (PGL), controladora da LOT Polish Airlines, informou um ataque a um fornecedor externo que opera os sistemas de reclamações da companhia. Segundo a apuração preliminar, os invasores usaram credenciais de login roubadas desse fornecedor para acessar parte dos dados da LOT. A PGL afirma que seus sistemas detectaram e bloquearam o acesso rapidamente, mas parte dos dados foi baixada. O comunicado não informa as categorias de dados, o número de passageiros afetados nem se haverá notificação individual, e cita apenas "instituições estatais responsáveis por cibersegurança". No mesmo dia, Ryanair, Wizz Air e Jet2 relataram incidentes que a PGL diz não terem relação com o da LOT.

## Por que importa
Sistemas de reclamação e reembolso concentram dados enviados pelo próprio passageiro, frequentemente fora do inventário dos sistemas considerados críticos. Quando são operados por terceiros, o acesso depende de credenciais que a companhia não controla diretamente.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Credencial de fornecedor roubada | Comunicado da PGL de 12/12/2026 | Alta |
| Dados baixados antes do bloqueio | Comunicado da PGL | Alta |
| Escopo desconhecido (dados e titulares) | Nenhum número divulgado | Média |

## O que fazer nesta semana
1. Listar os fornecedores que operam sistemas de atendimento, reclamação ou reembolso e quais dados pessoais eles guardam — Privacidade (DPO).
2. Exigir MFA e revisar as contas de acesso de terceiros a esses sistemas, revogando as que não têm uso recente — Segurança / IAM.
3. Sinal de que funcionou: para cada sistema terceirizado, a empresa consegue dizer em uma hora quais categorias de dados e quantos titulares estão nele.

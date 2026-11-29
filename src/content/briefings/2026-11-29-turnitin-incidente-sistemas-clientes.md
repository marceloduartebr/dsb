---
title: "Turnitin confirma atividade não autorizada em sistemas voltados a clientes"
description: "A edtech acionou resposta a incidentes e notificou autoridades, mas não divulgou a natureza nem o escopo do acesso."
pubDate: 2026-11-29T08:32:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/turnitin-discloses-cyberattack-affecting-customer-facing-systems/"
cover: "https://covers.duarte.top/covers/20261125-turnitin-incidente-sistemas-clientes-0813.jpg"
tipo: incidente
pais: us
tags: ["turnitin", "educacao", "resposta-a-incidentes", "terceiros"]
---

Em uma linha: a Turnitin confirmou a intrusão e disse o que não foi afetado, mas ainda não o que foi.

## O que aconteceu
Em carta publicada no site da empresa, o CEO Chris Caren informou que a Turnitin identificou atividade não autorizada em determinados sistemas voltados a clientes. A empresa acionou seu plano de resposta a incidentes, iniciou investigação com especialistas externos e notificou autoridades policiais e reguladores de cibersegurança. Segundo a Turnitin, os sistemas estão operacionais e os sistemas afetados não coletam documentos de identificação governamental nem informações financeiras das instituições. A natureza e o escopo do incidente não foram divulgados. A empresa diz atender mais de 16 mil instituições em 185 países e 71 milhões de estudantes.

## Por que importa
Plataformas educacionais concentram trabalhos, notas e dados de alunos e professores de milhares de clientes. Para cada instituição, o incidente é um risco de terceiro: a notificação depende de saber quais dados ela entregou ao fornecedor.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
|---|---|---|
| Acesso não autorizado a sistemas de clientes | Carta do CEO confirmando a atividade | Alta |
| Escopo desconhecido | Natureza e alcance não divulgados | Média |
| Dados de estudantes em terceiro | Base declarada de 71 milhões de estudantes | Alta |

## O que fazer nesta semana
1. Levantar quais dados de alunos e docentes a instituição envia à Turnitin e a outras edtechs (dono: DPO).
2. Pedir ao fornecedor confirmação formal sobre os dados da sua instituição e o prazo da investigação (dono: Gestão de Fornecedores).
3. Revisar integrações e chaves de API com a plataforma e rotacioná-las por precaução (dono: TI).

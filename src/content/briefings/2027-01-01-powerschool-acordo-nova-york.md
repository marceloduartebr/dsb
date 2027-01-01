---
title: "PowerSchool paga US$ 1,2 milhão a Nova York por vazamento de dados escolares"
description: "Acordo cita falta de MFA, monitoramento insuficiente e dados de ex-clientes que a empresa deveria ter apagado."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "Procuradoria-Geral de Nova York"
sourceUrl: "https://ag.ny.gov/press-release/2026/attorney-general-james-secures-12-million-education-technology-company-failed"
cover: "https://covers.duarte.top/covers/20270101-powerschool-acordo-nova-york-1228.jpg"
tipo: noticia
pais: us
tags: ["powerschool", "educacao", "retencao-de-dados", "mfa", "sancao"]
---

**Em uma linha:** o acordo pune a falta de controles básicos e a guarda de dados que já deveriam ter sido apagados.

## O que aconteceu

A procuradora-geral de Nova York, Letitia James, anunciou em 31 de dezembro um acordo de US$ 1,2 milhão com a PowerSchool, em conjunto com o Departamento de Educação do estado.

Segundo a investigação, por volta de agosto de 2024 invasores usaram a credencial de um engenheiro de suporte técnico de uma subcontratada para entrar no PowerSource, portal de suporte do sistema de informações escolares. Na época, a empresa não exigia autenticação multifator de certos usuários administrativos.

Entre 21 e 28 de dezembro de 2024, a mesma credencial foi usada para acessar dados de 1.486.090 alunos e professores em Nova York. Havia nomes, datas de nascimento, contatos e, em alguns casos, alergias e número de Seguro Social, este último de cerca de 90.723 pessoas.

A PowerSchool só soube do ataque em 28 de dezembro, quando recebeu um e-mail dos invasores.

## Por que importa

Os invasores também levaram arquivos de ex-clientes que a PowerSchool não havia apagado, apesar de políticas internas e contratos que exigiam a exclusão.

O acordo obriga a empresa a manter um programa de segurança com detecção de atividade anômala, limites de acesso aos dados de alunos, aviso anual aos clientes sobre retenção e exclusão, e eliminação dos dados em até 90 dias após o fim do contrato.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Credencial de subcontratado sem MFA | Apontada pela investigação estadual | Crítica |
| Acesso sem detecção por quatro meses | De agosto a dezembro de 2024 | Alta |
| Dados de ex-clientes não apagados | Arquivos levados na invasão | Alta |

## O que fazer nesta semana

1. Exigir MFA em todos os portais de suporte, inclusive para contas de terceiros. Dono: identidade.
2. Levantar dados de contratos encerrados que ainda estão em produção, backup ou anexos de chamados. Dono: privacidade e TI.
3. Criar alerta para consulta em massa feita por conta de suporte. Dono: SOC.
4. Sinal de que funcionou: comprovante de exclusão por cliente encerrado e nenhuma conta de suporte sem MFA.

---
title: "AdvancedMD se desliga para conter invasão e deixa 14 mil consultórios sem sistema"
description: "A fornecedora não vê indício de dados de pacientes afetados, mas a contenção parou agenda, prontuário e prescrição."
pubDate: 2026-12-24T08:32:41-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/cyberattack-disrupts-healthcare-platform-used-by-65000-us-practitioners/"
cover: "https://covers.duarte.top/covers/20261223-advancedmd-invasao-0802.jpg"
tipo: incidente
pais: us
tags: ["saude", "terceiros", "saas", "continuidade", "estados-unidos"]
---

**Em uma linha:** a contenção do fornecedor pode ser correta e, ainda assim, parar a operação de quem depende dele.

## O que aconteceu
A AdvancedMD, fornecedora de software de saúde com sede em Utah, desligou toda a plataforma em nuvem em 17 de dezembro de 2026, após identificar atividade não autorizada em seus sistemas. Segundo a SecurityWeek, a plataforma atende mais de 65 mil profissionais, em mais de 14 mil consultórios, além de mais de 900 empresas de faturamento médico. Ficaram indisponíveis prontuários, agendamento, prescrição eletrônica, telessaúde e cobrança.

A empresa diz que a interrupção resultou da medida preventiva, "não da invasão em si", e que, até o momento, não acredita que dados pessoais ou de saúde de clientes e pacientes tenham sido envolvidos. A previsão de retorno foi adiada várias vezes, e a plataforma não era esperada de volta em 22 de dezembro. A natureza do ataque não foi divulgada, e nenhum grupo conhecido assumiu a autoria. Uma ação coletiva foi proposta na Justiça federal de Utah em nome de prestadores afetados.

## Por que importa
Um único fornecedor concentra o dado clínico e o processo de milhares de consultórios. Entre os afetados estão a LifeStance Health e clínicas menores, como a Northern Neurology, do Alasca, que pediu aos pacientes cópias de prontuários e exames. Mesmo sem vazamento confirmado, a indisponibilidade do dado já afeta o atendimento.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Atividade não autorizada no ambiente do fornecedor | Aviso da AdvancedMD | Alta |
| Dependência de uma única plataforma SaaS | Parada em mais de 14 mil consultórios | Alta |
| Exposição de dados de pacientes | Empresa não vê indício até agora; investigação em curso | Indefinida |

## O que fazer nesta semana
1. Listar os processos críticos que dependem de um único fornecedor SaaS e os dados que só existem nele — dono: continuidade de negócios.
2. Testar a exportação periódica desses dados e a leitura fora da plataforma — dono: TI e área de negócio.
3. Sinal de que funcionou: a equipe consegue operar um dia inteiro com a cópia externa, sem acesso ao fornecedor.

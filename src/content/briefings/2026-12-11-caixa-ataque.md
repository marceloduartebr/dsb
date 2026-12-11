---
title: "Caixa desliga sistemas internos há três semanas e ainda não diz se houve acesso a dados"
description: "Quatro TRFs suspenderam prazos em ações da Caixa por indisponibilidade dos sistemas jurídicos, enquanto o banco fala só em impacto financeiro."
pubDate: 2026-12-11T08:35:00-03:00
sourceName: "TRF4"
sourceUrl: "https://www.trf4.jus.br/trf4/controlador.php?acao=noticia_visualizar&id_noticia=30701"
cover: "https://covers.duarte.top/covers/20261211-caixa-sistemas-juridicos-contencao-0730.jpg"
tipo: incidente
pais: br
tags: ["ataque-hacker", "setor-financeiro", "brasil", "lgpd"]
---

**Em uma linha:** a Caixa está há três semanas em contenção cibernética, com sistemas jurídicos fora do ar, e responde sobre dinheiro, não sobre dados.

## O que aconteceu
Pela Portaria 1073/2026, publicada em 4 de dezembro, o TRF4 suspendeu de 30/11 a 11/12 os prazos de processos em que a Caixa Econômica Federal é parte, com possibilidade de prorrogação. O motivo, segundo ofício do próprio banco, é a indisponibilidade dos sistemas corporativos, departamentais e jurídicos internos por medidas preventivas e de contenção da área de TI e segurança cibernética, adotadas a partir de 20 de novembro. TRF1, TRF3 e TRF6 também suspenderam prazos até 11/12.

Em nota à imprensa, a Caixa diz que as ações de proteção podem provocar indisponibilidade temporária em sistemas internos e que não foram identificados impactos financeiros para o banco nem prejuízos aos recursos e investimentos dos clientes. Uma coluna publicada em 10/12 afirma, com fontes não identificadas, que dados de clientes foram expostos e usados em golpes por WhatsApp e que as áreas de licitações e jurídico foram atingidas. O banco não confirmou essas informações.

## Por que importa
A Caixa é o banco que opera FGTS, programas sociais e habitação para milhões de brasileiros. Quando a resposta pública se limita a "sem impacto financeiro", fica em aberto a pergunta que a LGPD faz: quais dados pessoais estavam nos sistemas afetados e se alguém os acessou. Sem essa resposta, não há como saber quem precisa ser avisado.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Indisponibilidade de sistemas jurídicos e corporativos | Ofício da Caixa citado na Portaria 1073/2026 do TRF4 | Alta |
| Possível exposição de dados de clientes | Coluna com fontes não identificadas; não confirmada pela Caixa | A confirmar |
| Golpes por WhatsApp com falsos gerentes | Relato da mesma coluna | Média |

## O que fazer nesta semana
1. Listar, para cada sistema interno que poderia ser desligado numa contenção, que dados pessoais ele guarda e de quem — dono: DPO com arquitetura.
2. Ensaiar a resposta "o que foi acessado" para um sistema jurídico ou de contratos, com base em logs de acesso reais — dono: SOC.
3. Sinal de que funcionou: a empresa consegue dizer em horas, e não em semanas, quais titulares estavam nas bases desligadas.

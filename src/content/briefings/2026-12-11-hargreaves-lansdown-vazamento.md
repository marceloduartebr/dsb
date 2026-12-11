---
title: "Hargreaves Lansdown perde dados de investidores com saldos das carteiras e não diz quantos clientes foram afetados"
description: "Corretora britânica diz que dinheiro está seguro, mas dados levados bastam para golpes convincentes; relato aponta para o chatbot de IA."
pubDate: 2026-12-11T08:33:00-03:00
sourceName: "The Register"
sourceUrl: "https://www.theregister.com/security/2026/12/09/hargreaves-lansdown-breach-exposes-investor-details-and-holdings-balances/5315649"
cover: "https://covers.duarte.top/covers/20261211-hargreaves-lansdown-dados-clientes-0730.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "setor-financeiro", "reino-unido", "ia"]
---

**Em uma linha:** dados de identificação mais saldo da carteira não movem dinheiro, mas tornam o próximo golpe muito mais crível.

## O que aconteceu
A Hargreaves Lansdown, plataforma britânica de investimentos para pessoa física, avisou clientes por e-mail que invasores levaram nome, data de nascimento, National Insurance number, dados de contato e informações de conta, incluindo saldos das posições, segundo o The Register em 9 de dezembro. A empresa diz que o incidente foi contido e resolvido, que não há acesso indevido em curso e que avisou as autoridades competentes. Afirma não ter achado acesso a dados bancários, cópias de documentos, senhas ou aos Secure Numbers usados na autenticação, e oferece monitoramento de crédito aos clientes.

Não informou quantos clientes foram afetados nem como os invasores entraram. A base passava de 2,2 milhões de clientes em junho de 2026. Relatos citados pelo The Register indicam que o alvo teria sido o chatbot de IA da empresa; a Hargreaves Lansdown não confirmou.

## Por que importa
O saldo da carteira e o número de seguro social são o que separa um golpe genérico de uma ligação que parece vir da corretora. E, se o vetor foi um assistente de IA, o caso mostra que canais de atendimento automatizados podem ler mais do que deveriam.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Exfiltração de dados pessoais e saldos | Confirmada pela empresa em e-mail a clientes | Alta |
| Phishing e vishing com dados reais | Alerta da própria empresa aos clientes | Alta |
| Chatbot de IA como porta de entrada | Relatos de imprensa; não confirmado | A confirmar |

## O que fazer nesta semana
1. Listar as bases que cada assistente de IA de atendimento pode consultar e com que credencial — dono: arquitetura com segurança.
2. Limitar as respostas do assistente aos dados do cliente autenticado na conversa e registrar cada consulta — dono: produto digital.
3. Sinal de que funcionou: um teste de injeção de prompt não consegue trazer dados de outro cliente.

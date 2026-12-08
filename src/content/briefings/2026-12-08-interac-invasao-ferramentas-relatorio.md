---
title: "Interac confirma invasão assistida por IA em ferramentas de relatório e diz que dados de menos de 8 mil pessoas foram acessados"
description: "Pagamentos não foram afetados, mas o comunicado público e a carta aos participantes classificam de forma diferente a mesma informação."
pubDate: 2026-12-08T08:35:00-03:00
sourceName: "Interac"
sourceUrl: "https://www.interac.ca/en/content/news/interac-statement-on-data-security-incident-payment-and-verification-services-not-affected/"
cover: "https://covers.duarte.top/covers/20261207-interac-invasao-ferramentas-relatorio-0801.jpg"
tipo: incidente
pais: global
tags: ["incidente", "servicos-financeiros", "ia", "canada"]
---

**Em uma linha:** a invasão não tocou os pagamentos, mas expôs o ponto cego de toda organização: o que mora dentro das ferramentas de relatório.

## O que aconteceu
Em 5 de dezembro de 2026, a Interac, operadora da rede de débito e transferências do Canadá, publicou comunicado sobre um incidente detectado em 23 de novembro. Segundo a empresa, uma parte não autorizada, usando métodos assistidos por IA, acessou ferramentas administrativas de relatórios não críticas, usadas por instituições financeiras parceiras para rotinas de back-office. A Interac diz que o incidente foi contido em 24 horas, o que foi confirmado por uma empresa independente de cibersegurança.

As informações acessadas se referem a menos de 3.600 clientes e menos de 4.300 funcionários de instituições financeiras: nomes e e-mails, além de números de cartão que, segundo a empresa, não estavam associados a nomes nem traziam o necessário para uma compra. Interac Debit, Interac e-Transfer, Interac Verified, Konek, Interac Direct e o Real-Time Rail não foram afetados. A empresa afirma que não é necessária ação específica dos afetados e recomenda atenção a contatos inesperados.

Segundo o The Globe and Mail, a carta enviada aos participantes fala em informação pessoal ou sensível acessada, enquanto o comunicado público descreve os dados como não sensíveis.

## Por que importa
Ferramentas de relatório e exportação costumam ficar fora do inventário de dados sensíveis porque não processam transações. Na prática, concentram dados de várias origens (funcionários, clientes, fragmentos de cartão) e recebem acesso amplo de parceiros. A divergência entre comunicado e carta mostra a dificuldade de classificar, depois do fato, o que estava exposto.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso a ferramenta administrativa de relatórios | Comunicado da Interac (5/12) | Média |
| Dados de funcionários de bancos (base para phishing direcionado) | Menos de 4.300 funcionários afetados | Média |
| Classificação divergente da informação | Comunicado público vs. carta citada pelo Globe and Mail | Alta para a confiança |
| Doze dias entre detecção e divulgação | 23/11 a 5/12 | Média |

## O que fazer nesta semana
1. Listar as ferramentas de relatório, BI e exportação que contêm dados pessoais e quem de fora (parceiros, fornecedores) acessa cada uma — dono: CISO com a área de dados.
2. Classificar os campos presentes nesses relatórios (contato, documento, cartão) e revisar se a mesma classificação aparece em comunicados e contratos — dono: DPO.
3. Sinal de que funcionou: em um incidente simulado, a equipe responde em horas, não em dias, quais pessoas e quais campos estavam em cada relatório acessado.

---
title: "Vodafone: poucos clientes afetados, dados suficientes para um golpe convincente"
description: "Operadora confirma acesso a dados de menos de 25 mil clientes no Reino Unido, com conta bancária e parte do cartão, e não explica como o invasor entrou."
pubDate: 2026-12-29T17:04:32-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/vodafone-data-breach-exposes-banking-details-of-some-uk-customers/"
cover: "https://covers.duarte.top/covers/20261228-vodafone-reino-unido-vazamento-1436.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "telecom", "reino-unido", "dados-bancarios"]
---

**Em uma linha:** a quantidade de afetados é pequena para o tamanho da operadora, mas a combinação de dados facilita golpes por telefone e e-mail.

## O que aconteceu

A Vodafone confirmou ao BleepingComputer que descobriu, em 22 de dezembro de 2026, um acesso não autorizado a sistemas da operação no Reino Unido. Os sistemas afetados foram tirados do ar. Os clientes atingidos, menos de 25 mil, foram avisados por e-mail no domingo, 27, [segundo a Associated Press](https://www.securityweek.com/uk-telecommunications-company-vodafone-says-digital-business-hit-by-a-cyberattack/).

O aviso aos clientes, compartilhado no Reddit e citado pelo BleepingComputer, lista os dados que podem ter sido acessados:

- e-mail e dados de contato;
- número da conta bancária e código da agência (*sort code*);
- parte dos dados do cartão de pagamento;
- informações da conta Vodafone, incluindo compras recentes de aparelhos.

O texto diz que PINs, senhas e logins bancários não foram expostos. A empresa afirma que não detectou nova atividade suspeita, que os serviços de comunicação não foram afetados e que notificou o ICO, a autoridade britânica de proteção de dados.

A Vodafone não informou como o invasor entrou nem se houve cópia dos dados.

## Por que importa

A operação britânica, unida à Three em 2025, atende cerca de 28 milhões de clientes. O incidente alcança uma fração pequena disso, mas os dados se completam: quem sabe o banco, o contato e a última compra consegue se passar pela operadora com facilidade.

A empresa também diz que as informações variam por cliente. Sustentar essa afirmação exige saber, registro a registro, o que cada sistema guardava.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Golpe por telefone ou e-mail com dados reais | Contato, conta bancária e compras recentes entre os dados citados | Alta |
| Fraude com cartão | Apenas parte dos dados do cartão, segundo o aviso | Média |
| Vetor de entrada desconhecido | Empresa não explicou como ocorreu o acesso | Em aberto |

## O que fazer nesta semana

1. Localizar os sistemas em que conta bancária, contato e histórico de compras aparecem juntos e avaliar se precisam estar no mesmo lugar — Dados e Privacidade.
2. Revisar o roteiro do atendimento para que dado bancário parcial e compra recente não sirvam como prova de identidade — Atendimento e Prevenção a Fraudes.
3. Simular a notificação individual: escolher um sistema e gerar, por cliente, a lista de dados expostos — Segurança e Jurídico.
4. Sinal de que funcionou: a lista por cliente sai em horas, sem planilha montada à mão.

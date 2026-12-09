---
title: "Australia Post expõe dados de 5 milhões de clientes e 335 mil funcionários"
description: "Os Correios australianos admitem a invasão quatro dias após detectá-la, com ex-funcionários entre os afetados, e ainda não dizem como os invasores entraram."
pubDate: 2026-12-09T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/australia-post-discloses-data-breach-affecting-5-million-customers/"
cover: "https://covers.duarte.top/covers/20261208-australia-post-vazamento-1723.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "australia", "dados-de-funcionarios", "notificacao"]
---

**Em uma linha:** o vazamento do Australia Post mostra que dados de ex-funcionários guardados sem finalidade aumentam o alcance de uma invasão e o trabalho de notificação.

## O que aconteceu
Em 8 de dezembro de 2026, o Australia Post informou que detectou um incidente de segurança na sexta-feira anterior. Segundo a empresa, foram expostos nome, endereço e e-mail de cerca de 5 milhões de clientes e, de 335 mil funcionários atuais e antigos, também telefone, data de nascimento e informações de emprego, como salário e nome do fundo de previdência. A empresa diz que o incidente foi contido, sem impacto em operações, produtos ou serviços, e que dados financeiros, cópias de documentos, números fiscais, passaportes e carteiras de motorista não foram atingidos. O OAIC, regulador de privacidade australiano, foi notificado. A forma de acesso e o sistema afetado não foram divulgados.

## Por que importa
O caso chega na mesma semana de outras invasões no varejo australiano, como a da Woolworths. A presença de ex-funcionários na base afetada indica retenção de dados pessoais além do vínculo, um ponto que leis de proteção de dados, inclusive a LGPD, tratam pelo princípio da necessidade.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Retenção de dados de ex-funcionários | 335 mil funcionários atuais e antigos afetados, com salário e data de nascimento | Alta |
| Phishing dirigido a clientes | Nome, endereço e e-mail de 5 milhões de clientes; a empresa alertou sobre golpes | Alta |
| Vetor de entrada desconhecido | A empresa não informou como os invasores entraram | Média |

## O que fazer nesta semana
1. Levantar em quais sistemas ainda há dados de ex-funcionários e com quais campos — RH e Privacidade.
2. Definir e aplicar prazo de retenção para esses registros, com descarte documentado — DPO e TI.
3. Sinal de que funcionou: a lista de sistemas com dados de desligados tem dono, prazo e data do último descarte.
---
title: "Osaic Wealth: oito dias de acesso e 3,3 milhões de pessoas notificadas"
description: "Corretora americana expôs nome, Social Security number e número de conta; o alcance foi definido pelo que os sistemas invadidos já enxergavam."
pubDate: 2026-12-03T17:05:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/osaic-wealth-data-breach-affects-3-3-million-individuals/"
cover: "https://covers.duarte.top/covers/20261203-osaic-wealth-vazamento-0801.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "servicos-financeiros", "estados-unidos"]
---

**Em uma linha:** o invasor ficou oito dias dentro da Osaic Wealth e levou o que os sistemas comprometidos já alcançavam: nome, Social Security number e número de conta de 3,3 milhões de pessoas.

## O que aconteceu
A Osaic Wealth, corretora e consultora de investimentos independente de Scottsdale (Arizona), notificou 3.336.120 pessoas, segundo registro no Departamento de Justiça do Oregon citado pela SecurityWeek em 2 de dezembro de 2026. Na carta aos clientes, datada de 25 de novembro e publicada pelo procurador-geral da Califórnia, a empresa diz que:

- em 9 de novembro encontrou sinais de acesso não autorizado;
- em 11 de novembro confirmou acesso a dados de clientes;
- o acesso ocorreu entre 1º e 9 de novembro;
- em 15 de novembro concluiu que os registros incluíam nome, Social Security number, número de conta, telefone, e-mail e, possivelmente, outras informações fornecidas à Osaic.

A empresa oferece monitoramento de crédito gratuito. Não informou o vetor de entrada, e nenhum grupo reivindicou o ataque até a publicação.

## Por que importa
Identificador fiscal mais número de conta é o kit básico para fraude de identidade e engenharia social contra clientes de investimento. A carta descreve o dado levado como "acessível por meio desses sistemas": o tamanho do incidente foi definido pela exposição prévia dos dados, não pela habilidade do atacante.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso não autorizado por oito dias | Carta da Osaic (1º a 9/11) | Alta |
| Identificador fiscal e número de conta juntos | Carta da Osaic e registro no Oregon | Alta |
| Vetor de entrada não divulgado | SecurityWeek | Média |

## O que fazer nesta semana
1. Listar os sistemas que leem identificador fiscal e número de conta juntos e justificar cada acesso — dono: segurança de dados.
2. Retirar desses sistemas os campos que não são necessários para a função (mascarar ou tokenizar) — dono: arquitetura e produto.
3. Sinal de que funcionou: para qualquer sistema invadido, a equipe responde em horas quais dados pessoais ele alcançava.
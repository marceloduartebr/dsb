---
title: "Japão: ataque a sistemas do Mynaportal pode ter exposto 300 mil pessoas"
description: "Parte dos dados vem de pedidos que o cidadão começou a preencher e nunca enviou."
pubDate: 2026-12-28T12:32:50-03:00
sourceName: "Agência Digital do Japão"
sourceUrl: "https://www.digital.go.jp/press/20261225_01"
cover: "https://covers.duarte.top/covers/20261225-mynaportal-japao-vazamento-1719.jpg"
tipo: incidente
pais: global
tags: ["japao", "governo", "vazamento", "retencao", "identidade"]
---

**Em uma linha:** formulário abandonado também é base de dados pessoais, e precisa de prazo para ser apagado.

## O que aconteceu
A Agência Digital do Japão informou em 25 de dezembro de 2026 que dados de cerca de 300 mil pessoas podem ter vazado após acesso não autorizado a dois sistemas usados a partir do Mynaportal, o portal de serviços ao cidadão. São o sistema de solicitações eletrônicas e o serviço único para abertura de empresas.

Em 19 de dezembro, a agência detectou vários erros nos sistemas, começou a investigar, constatou o acesso externo e suspendeu os dois serviços no mesmo dia.

As informações incluem nome, endereço, e-mail e telefone. Em cerca de 9 mil casos há também o My Number, número nacional de identificação, e em cerca de 11 mil, o número da conta bancária informado no formulário. Segundo o comunicado, trata-se de parte dos dados de solicitações, como os gravados quando o usuário interrompeu o preenchimento sem concluir o pedido.

Os números ainda podem mudar, e a contagem de e-mails e telefones não terminou. A agência diz não ter confirmado uso indevido até agora e vai notificar as pessoas à medida que as identificar. A volta dos serviços está prevista para o mais cedo possível em janeiro.

## Por que importa
Quem desiste de um formulário supõe que nada ficou guardado. Se o sistema salva o rascunho, o dado existe, com o mesmo risco de um pedido enviado e, muitas vezes, sem dono nem prazo de descarte.

A suspensão também tem custo: pedidos ligados a mudança de endereço, passaporte e aposentadoria passaram para o balcão ou o correio. A consulta às próprias informações de saúde segue disponível.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso externo aos sistemas de solicitações | Comunicado da Agência Digital | Crítica |
| Dados de pedidos interrompidos entre os expostos | Comunicado da Agência Digital | Alta |
| Golpes em nome de órgãos públicos | Alerta da agência; sem uso indevido confirmado | Alta |

## O que fazer nesta semana
1. Levantar quais formulários gravam rascunhos e que campos pessoais eles guardam — dono: produto e DPO.
2. Definir prazo curto de exclusão para pedidos não concluídos e aplicar ao que já está armazenado — dono: engenharia de dados.
3. Sinal de que funcionou: uma busca por rascunhos fora do prazo volta vazia, e a empresa sabe dizer de quem são os que restam.

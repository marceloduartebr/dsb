---
title: "Coinbase: invasão na Au10tix expõe dados de verificação de identidade"
description: "A corretora encerrou o contrato com o fornecedor, mas ainda há dados de clientes guardados nele."
pubDate: 2026-12-22T17:02:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/coinbase-discloses-vendor-data-breach-exposing-kyc-verification-info/"
cover: "https://covers.duarte.top/covers/20261221-coinbase-au10tix-vazamento-1741.jpg"
tipo: incidente
pais: us
tags: ["coinbase", "au10tix", "kyc", "terceiros", "biometria"]
---

**Em uma linha:** encerrar o contrato com o fornecedor não apaga os documentos que ele já guarda.

## O que aconteceu
A Coinbase começou a notificar clientes em 18 de dezembro de 2026 sobre uma invasão na Au10tix, que fazia a verificação de identidade da corretora. Segundo a carta, a Au10tix descobriu em 25 de novembro que um invasor explorou uma vulnerabilidade em um de seus sistemas e acessou registros de vários clientes corporativos.

Foram expostos nomes, dados de documentos oficiais, como número e data de nascimento, e links para imagens de documentos e fotos enviadas na verificação. A Coinbase diz não ter encontrado evidência de acesso a SSN, cartões, contas bancárias ou senhas e afirma não conhecer uso indevido até agora.

O total de afetados não foi divulgado. Uma comunicação ao procurador-geral do Texas cita 17.382 moradores do estado. A Coinbase encerrou a relação com a Au10tix, passou a verificação para outro fornecedor e diz ter tomado medidas adicionais para proteger os dados que ainda estão com a empresa, segundo o Decrypt.

## Por que importa
Número de documento, data de nascimento e foto são o conjunto que outra empresa pede para abrir uma conta. A própria Coinbase avisa que os dados podem servir para isso. E a exigência de verificar clientes cria uma cópia desses registros fora do perímetro de quem responde por eles.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Vulnerabilidade explorada no verificador de identidade | Carta da Coinbase e aviso da Au10tix | Crítica |
| Dados de documentos e links para imagens expostos | Carta da Coinbase aos clientes | Crítica |
| Dados remanescentes no ex-fornecedor | Declaração da Coinbase, segundo o Decrypt | Alta |

## O que fazer nesta semana
1. Listar os fornecedores de verificação de identidade, ativos e encerrados, que ainda guardam documentos ou fotos de clientes — dono: DPO.
2. Incluir no encerramento de contrato a exclusão dos registros, com prazo e comprovação — dono: jurídico e compras.
3. Sinal de que funcionou: para cada fornecedor, a empresa sabe quantos registros existem, de quem são e quando serão apagados.

---
title: "Decathlon confirma acesso a dados de clientes por meio de prestador externo, com pedidos desde 2021"
description: "Cerca de 137,5 mil e-mails e 255 mil linhas de pedido vazaram via fornecedor não nomeado; a base de contas não foi atingida, mas o dado antigo estava lá."
pubDate: 2026-12-02T08:36:00-03:00
sourceName: "Cyber Security News"
sourceUrl: "https://cybersecuritynews.com/decathlon-data-breach"
cover: "https://covers.duarte.top/covers/20261201-decathlon-vazamento-prestador-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "terceiros", "varejo", "franca", "gdpr"]
---

**Em uma linha:** o prestador guardava dados de entrega de pedidos de até cinco anos atrás, e foi por ele que os clientes do decathlon.fr ficaram expostos.

## O que aconteceu
A Decathlon confirmou ao Ouest-France um acesso malicioso a dados pessoais de clientes do decathlon.fr, ocorrido em 22 de novembro de 2026, em um prestador de serviço externo que não foi nomeado. Um arquivo foi publicado em fórum criminoso no mesmo dia. A análise da FrenchBreaches contou 163.646 registros de contato e entrega, com 137.550 e-mails distintos, e 255.011 linhas de pedido; o Have I Been Pwned adicionou cerca de 137,5 mil endereços em 29 de novembro. Os campos incluem nome, e-mail, telefone, endereço, referência e status do pedido, data de entrega e rastreio, com registros desde 2021. A empresa diz que não houve senhas nem dados bancários, que bloqueou o acesso, que vai avisar os clientes e notificar a CNIL.

## Por que importa
A base principal de contas não foi atingida, mas isso não reduziu a exposição: o fornecedor tinha cópia suficiente para identificar o cliente, o que comprou e onde mora. Registros de 2021 indicam que a retenção no terceiro não acompanhou o fim do serviço prestado.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Prestador externo com cópia de dados de clientes | Confirmação da Decathlon ao Ouest-France | Alta |
| Retenção longa no terceiro | Registros desde 2021 (FrenchBreaches, HIBP) | Alta |
| Phishing de entrega com contexto real | Pedido, data e endereço no arquivo | Média |
| Fornecedor não nomeado | Nenhuma divulgação até 30/11 | Média |

## O que fazer nesta semana
1. Listar os fornecedores de logística, atendimento e marketing que recebem dados de pedidos e quanto tempo cada um retém — dono: DPO com Compras.
2. Exigir evidência de exclusão (não só cláusula) de dados de pedidos encerrados além do prazo contratual — dono: Jurídico e gestão de terceiros.
3. Sinal de que funcionou: para cada fornecedor, um inventário datado do que ele guarda e a data mais antiga do registro.

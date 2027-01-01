---
title: "Crypto.com avisa clientes sobre dados de transações após invasão da ScyllaDB"
description: "Corretora de criptoativos diz que fundos estão seguros, mas não informa quantos clientes foram notificados."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "crypto.news"
sourceUrl: "https://crypto.news/crypto-com-scylladb-transaction-data-security-incident"
cover: "https://covers.duarte.top/covers/20261231-crypto-com-scylladb-dados-transacoes-1743.jpg"
tipo: incidente
pais: global
tags: ["terceiros", "criptoativos", "banco-de-dados", "vazamento"]
---

**Em uma linha:** o incidente em um fornecedor de banco de dados chega ao cliente final de uma corretora, com o alcance ainda sem número.

## O que aconteceu

A Crypto.com informou em 31/12/2026 que dados de transações de clientes da sua Exchange podem ter sido afetados pelo incidente de segurança na ScyllaDB, fornecedora de banco de dados.

A empresa diz que essa é a única categoria de dado possivelmente atingida, que já procurou todos os clientes potencialmente afetados e que os fundos nunca estiveram em risco. Não informou quantos foram avisados, quais registros estão envolvidos nem se houve acesso confirmado.

A ScyllaDB relatou que, entre 16 e 19/12, um invasor usou credenciais roubadas para ler segredos em suas contas de nuvem e abrir acesso de rede a um número limitado de clusters de clientes. Em alguns deles, leu dados. A fornecedora notificou 11 clientes. A Crypto.com não disse se está nesse grupo.

## Por que importa

Histórico de transação não move dinheiro, mas pode mostrar quem movimenta, quanto e quando. Para um golpista, isso ajuda a escolher o alvo e a escrever uma mensagem convincente.

O caso também mostra a cadeia de aviso: primeiro o fornecedor fala com a empresa, depois a empresa precisa descobrir quais clientes dela estavam naquele banco.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Dados de transações da Exchange | Podem ter sido afetados; acesso não confirmado | Média |
| Fornecedor de banco de dados | Invasão confirmada pela ScyllaDB; 11 clientes notificados | Alta |
| Fundos de clientes | Empresa diz que nunca estiveram em risco | Baixa |

## O que fazer nesta semana

1. Listar quais bases de clientes estão em bancos gerenciados por terceiros e que dados cada uma guarda — Dados e Arquitetura.
2. Revisar alertas para mudança de regra de rede e leitura fora do padrão nesses clusters — Segurança de nuvem.
3. Sinal de que funcionou: com um aviso do fornecedor, a lista de titulares afetados sai em horas, sem busca manual.

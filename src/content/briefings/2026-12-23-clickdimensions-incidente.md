---
title: "Click sai do ar após abuso de segredos de aplicação de clientes"
description: "Huntress viu o abuso em 18 ambientes; em um deles, o invasor criou seis segredos novos para manter o acesso."
pubDate: 2026-12-23T17:02:40-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/clickdimensions-takes-platform-offline.html"
cover: "https://covers.duarte.top/covers/20261222-clickdimensions-incidente-1226.jpg"
tipo: incidente
pais: us
tags: ["clickdimensions", "entra-id", "terceiros", "crm", "identidade"]
---

**Em uma linha:** a integração de marketing tinha a chave do CRM, e apagar o segredo original pode não bastar para tirar o invasor.

## O que aconteceu
A Click, antiga ClickDimensions, retirou do ar sua plataforma de automação de marketing em 21 de dezembro de 2026, às 15:53 UTC, segundo sua página de status. A empresa fala em medida de precaução enquanto investiga "atividade incomum".

A Huntress informou que, desde 18 de dezembro, um invasor abusa de segredos de aplicação de clientes da Click. O padrão apareceu em 18 ambientes monitorados por ela, número que não representa o total de afetados. Os segredos foram usados para obter tokens de Dataverse, Azure Resource Manager e Microsoft Graph.

Em um dos ambientes, o invasor assumiu a identidade do dono da aplicação, protegida apenas por senha, e adicionou seis segredos em três aplicações. A Huntress revogou os segredos dos clientes em que detectou a atividade.

A Click orientou clientes online a remover o segredo associado ao aplicativo no Microsoft Entra ID e a não cadastrar um substituto até novo aviso. Para instalações locais, recomenda trocar a senha da conta de serviço. Até 22 de dezembro, não havia causa raiz publicada nem confirmação da Click de que sua infraestrutura foi invadida.

## Por que importa
Um segredo de aplicação autentica um sistema, sem pessoa e sem aprovação no celular. O alcance do incidente é o das permissões concedidas na implantação. Segundo a Rescana, o guia da própria Click orienta atribuir ao usuário da aplicação o papel de administrador de sistema no Dynamics 365. Cada cliente precisa verificar o que concedeu de fato.

Também não há confirmação pública de quais dados foram lidos. Para o cliente, isso significa investigar os próprios registros, sem esperar o relatório do fornecedor.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Uso de segredos de aplicação de clientes | Huntress, 18 ambientes | Alta |
| Persistência com novos segredos | Seis segredos em três aplicações, em um ambiente | Alta |
| Leitura de dados do CRM | Tokens de Dataverse obtidos; leitura não confirmada publicamente | Média |

## O que fazer nesta semana
1. Remover o segredo da Click no Entra ID, sem criar substituto, e procurar segredos adicionados desde 18 de dezembro em todas as aplicações do mesmo dono — dono: identidade.
2. Revisar logins da aplicação e acessos ao Dataverse no período e listar as tabelas com dados pessoais que ela podia ler — dono: segurança e administrador do CRM.
3. Sinal de que funcionou: nenhuma aplicação tem segredo sem responsável, os donos usam MFA e existe a lista de registros ao alcance da integração.

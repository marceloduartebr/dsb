---
title: "Ivanti tira ITSM do ar após acesso a credenciais de clientes"
description: "Segredos guardados no service desk em nuvem foram usados para entrar no Microsoft 365 de clientes, sem senha nem MFA."
pubDate: 2026-12-22T08:32:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/ivanti-takes-cloud-itsm-offline-after.html"
cover: "https://covers.duarte.top/covers/20261221-ivanti-itsm-credenciais-integracao-1741.jpg"
tipo: incidente
pais: global
tags: ["ivanti", "terceiros", "credenciais", "microsoft-365", "identidade"]
---

**Em uma linha:** a ferramenta de chamados guardava as chaves de outros sistemas, e quem levou as chaves não precisou de senha de usuário nem de MFA.

## O que aconteceu
A Ivanti suspendeu o serviço de ITSM em nuvem em 21 de dezembro de 2026, às 03:22 UTC, segundo a página de status da empresa. O comunicado a clientes, citado pelo The Hacker News, diz que invasores acessaram um banco com credenciais que os clientes compartilharam com a plataforma e que elas foram usadas contra um número limitado de ambientes.

A Nomios UK, parceira da Ivanti, detectou o uso indevido por volta de 01:38 UTC de 20 de dezembro: tentativas de login, com falha e com sucesso, em aplicações do Microsoft Entra ligadas ao ITSM, seguidas de consultas ao Microsoft Graph. A primeira atividade suspeita é de 17 de dezembro.

A Ivanti afirma conhecer apenas alguns clientes cujos dados podem ter sido afetados. Não está estabelecido se houve cópia de dados nem como o invasor entrou. A empresa não acredita, por ora, em falha de dia zero e atribui a ação a ferramentas automatizadas com IA, entre elas o ARTEX, sem publicar evidências. Não há previsão de retorno.

## Por que importa
Uma integração entra como aplicação, com segredo próprio. Quem tem um segredo válido se autentica sem usuário e sem segundo fator, e alcança tudo o que aquela aplicação já podia ler. O tamanho do incidente em cada cliente depende das permissões concedidas a ela, às vezes anos atrás.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Segredos de integração acessados no fornecedor | Comunicado da Ivanti | Crítica |
| Login de aplicação no Microsoft 365 sem MFA | Relatório da Nomios UK | Alta |
| Service desk fora do ar sem previsão | Página de status da Ivanti | Alta |

## O que fazer nesta semana
1. Listar e trocar os segredos, chaves de API e contas de serviço compartilhados com o ITSM, começando por e-mail e identidade — dono: time de identidade.
2. Revisar logins de aplicações e atividade do Microsoft Graph desde 17 de dezembro, com foco em Mail.ReadWrite, Mail.Send, User.Read.All e Directory.Read.All — dono: SOC.
3. Sinal de que funcionou: os segredos antigos falham no teste e cada integração tem dono, permissão mínima e lista dos dados que alcança.

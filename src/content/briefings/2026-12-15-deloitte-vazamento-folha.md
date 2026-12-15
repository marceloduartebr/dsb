---
title: "Deloitte levou 80 dias para avisar funcionários sobre vazamento de folha de pagamento"
description: "SSN, contas bancárias e salários de funcionários nos EUA foram acessados; a empresa ainda não diz quantos foram afetados."
pubDate: 2026-12-15T08:31:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://securityweek.com/deloitte-notifies-us-employees-of-payroll-data-breach"
cover: "https://covers.duarte.top/covers/20261214-deloitte-vazamento-folha-1231.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "folha-de-pagamento", "eua", "dados-pessoais"]
---

**Em uma linha:** descobrir o acesso foi rápido; saber o que estava naqueles registros levou quase dois meses.

## O que aconteceu
A Deloitte começou a notificar funcionários nos Estados Unidos sobre acesso não autorizado a "dados internos de registros de folha de pagamento". Segundo a SecurityWeek, o incidente foi identificado em 21 de setembro; em 12 de novembro a investigação concluiu que dados pessoais e financeiros podem ter sido comprometidos; os e-mails aos funcionários saíram em 10 de dezembro, 80 dias após a descoberta, e um modelo de notificação foi registrado na Procuradoria-Geral da Califórnia em 11 de dezembro.

Os dados incluem nomes, números de Seguro Social, datas de nascimento, números de contas bancárias e de roteamento, números de cartões corporativos (sem validade nem código) e informações de remuneração. A empresa não informou quantas pessoas foram afetadas nem como o acesso ocorreu, e diz que dados e sistemas de clientes não foram atingidos. O grupo The Gentlemen alegou em outubro ter invadido a Deloitte; não está claro se a alegação se refere a este incidente, e a empresa não a confirmou.

## Por que importa
Dados de folha combinam identidade, conta bancária e salário no mesmo registro: o kit completo para fraude e engenharia social contra funcionários. E o intervalo entre detectar e entender o alcance mostra que a pergunta difícil foi "o que havia ali".

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso a registros de folha | Notificação à Procuradoria-Geral da Califórnia | Alta |
| Fraude bancária e de identidade | SSN e contas bancárias no conjunto exposto | Alta |
| Golpes contra funcionários | Salários e dados de cartão corporativo expostos | Média |

## O que fazer nesta semana
1. Mapear onde vivem cópias de dados de folha (RH, contabilidade, exportações, planilhas) — dono: RH e segurança da informação.
2. Restringir e registrar acessos a esses repositórios, com alerta para leitura em massa — dono: segurança.
3. Sinal de que funcionou: conseguir dizer em horas, não em semanas, quais campos e quantas pessoas estão em cada local.

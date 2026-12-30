---
title: "Google confirma roubo de código de dois modelos Gemini 4"
description: "O invasor saiu com código a partir de um ambiente de testes, por uma falha ligada à credencial de um funcionário."
pubDate: 2026-12-30T12:33:50-03:00
sourceName: "Google"
sourceUrl: "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/"
cover: "https://covers.duarte.top/covers/20261229-google-gemini-codigo-roubado-1816.jpg"
tipo: incidente
pais: us
tags: ["roubo-de-codigo", "credenciais", "ia", "estados-unidos"]
---

**Em uma linha:** ambiente de testes que guarda ativo de produção precisa do mesmo controle que a produção.

## O que aconteceu
O Google informou em 29 de dezembro de 2026 que sofreu uma invasão nos dias 24 e 25 em um ambiente de testes isolado, na nuvem, que hospedava modelos Gemini. Segundo a empresa, o invasor explorou uma vulnerabilidade envolvendo a credencial de um funcionário e obteve cópias de código de versões de dois modelos já disponíveis ao público, o Gemini 4 Hydrogen e o Gemini 4 Carbon.

O acesso foi bloqueado. O Google diz não haver sinais de adulteração dos modelos, de participação interna ou de acesso a dados de clientes, de usuários ou de treinamento. Também não viu indício de acesso a outros modelos, incluindo os que ainda não foram lançados.

No mesmo dia, a Alphabet, controladora do Google, registrou o caso na SEC em um formulário 8-K, no item 1.05, usado para incidentes de cibersegurança materiais. A empresa trabalha com as autoridades para identificar o responsável.

O comunicado não explica qual era a vulnerabilidade, como a invasão foi detectada nem se os pesos dos modelos foram copiados. O texto fala apenas em código.

## Por que importa
O ambiente era de testes, mas o que estava nele era propriedade intelectual de produtos em uso. O rótulo do ambiente diz pouco sobre o valor do que está guardado nele.

O caso também mostra a diferença entre conter e dimensionar. Bloquear o acesso encerra a invasão. Afirmar que dados de clientes ficaram de fora exige saber o que estava guardado ali e o que cada credencial alcançava.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Falha envolvendo credencial de funcionário | Comunicado do Google, sem detalhe técnico | Alta |
| Cópia de código de dois modelos | Confirmada pelo Google | Alta |
| Acesso a dados de clientes, usuários ou treinamento | Google diz não haver sinais | Em investigação |

## O que fazer nesta semana
1. Listar os ambientes de teste que guardam código, modelos ou cópias de dados reais, e quem é o responsável por cada um — dono: engenharia e segurança.
2. Revisar quais credenciais de funcionários chegam a esses ambientes, com validade curta, MFA e alerta para cópia em volume, inclusive em feriados — dono: identidade e SOC.
3. Sinal de que funcionou: para qualquer ambiente de teste, a equipe responde em minutos o que há nele e quem o acessou nos últimos sete dias.

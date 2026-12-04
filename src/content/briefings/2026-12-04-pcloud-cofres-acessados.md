---
title: "pCloud admite que invasor viu cópia criptografada dos cofres do pCloud Pass"
description: "Cinco dias depois de falar em poucos e-mails expostos, a empresa ampliou o alcance do ataque a todos os cofres do gerenciador de senhas."
pubDate: 2026-12-04T12:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/pcloud-confirms-hackers-accessed-encrypted-password-vaults/"
cover: "https://covers.duarte.top/covers/20261203-pcloud-cofres-acessados-0801.jpg"
tipo: incidente
pais: eu
tags: ["gerenciador-de-senhas", "vazamento", "resposta-a-incidentes", "criptografia"]
---

**Em uma linha:** a criptografia protege o cofre hoje; o alcance que muda entre uma nota e outra muda as decisões de quem confiou na primeira.

## O que aconteceu
A pCloud atualizou o aviso sobre o ataque de 27 de novembro ao pCloud Pass. No primeiro comunicado, a empresa falava em e-mails de um pequeno número de usuários expostos e em tentativas de login que dispararam alertas de autenticação em dois fatores. Na atualização, noticiada pelo BleepingComputer em 2 de dezembro, a pCloud diz que o invasor chegou aos sistemas do pCloud Pass e pôde ver os e-mails das contas em texto legível e uma cópia totalmente criptografada dos dados do cofre de cada usuário. Segundo a empresa, os cofres são criptografados no dispositivo com uma senha mestra que ela nunca recebe, o incidente foi contido em horas, a falha foi corrigida, todas as sessões foram encerradas e as autoridades foram notificadas. O número de usuários afetados não foi informado.

## Por que importa
Um cofre criptografado levado pode ser atacado offline, sem limite de tentativas e sem alerta. No caso LastPass, em 2022, cofres roubados foram quebrados quando a senha mestra era fraca ou repetida. E a mudança de alcance entre as duas notas mostra que a primeira comunicação saiu antes de a empresa saber o que tinha sido visto.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Quebra offline de cofres criptografados | Confirmação de acesso a cópias dos cofres | Alta para senhas mestras fracas ou repetidas |
| Phishing direcionado com os e-mails expostos | E-mails vistos em texto legível | Média |
| Alcance comunicado de forma incompleta | Primeira nota falava só em poucos e-mails | Média |

## O que fazer nesta semana
1. Se a empresa usa o pCloud Pass, trocar as senhas mestras e as senhas críticas guardadas nos cofres — Segurança com TI.
2. Revisar o plano de comunicação de incidentes para que a primeira nota diga o que já foi medido e o que ainda está em apuração — DPO com Jurídico.
3. Sinal de que funcionou: o inventário de quais sistemas guardam segredos e dados pessoais permite medir o alcance antes da primeira comunicação.

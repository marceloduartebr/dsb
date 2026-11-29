---
title: "pCloud Pass: ataque expõe e-mails e alerta chega até a conta que pediu exclusão"
description: "A pCloud confirma ataque ao gerenciador de senhas e diz que cofres seguem cifrados, mas não informa se foram copiados."
pubDate: 2026-11-29T08:32:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/pcloud-confirms-password-manager-hack-after-suspicious-login-alerts/"
cover: "https://covers.duarte.top/covers/20261128-pcloud-pass-ataque-1246.jpg"
tipo: incidente
pais: eu
tags: ["gerenciador-de-senhas", "vazamento", "retencao-de-dados", "europa"]
---

**Em uma linha:** a criptografia protegeu os cofres, mas o incidente mostra cadastro que sobrevive ao pedido de exclusão.

## O que aconteceu
A pCloud confirmou um ataque cibernético ao pCloud Pass, seu gerenciador de senhas. Segundo a empresa, o ataque foi contido rapidamente, um pequeno número de e-mails de usuários foi exposto e houve tentativas de login; o sistema enviou notificações automáticas a esses endereços. Clientes relataram alertas de um dispositivo desconhecido conectado às contas, inclusive com autenticação em dois fatores ativa, e um deles disse ter recebido o alerta no e-mail de uma conta cuja exclusão havia pedido quase um ano antes. O BleepingComputer publicou o caso em 27 de novembro de 2026.

## Por que importa
A pCloud afirma que senhas e notas são cifradas no dispositivo e só podem ser abertas com a senha mestra, e que o armazenamento em nuvem não foi afetado. A empresa não disse se cofres cifrados foram acessados ou copiados, o que permitiria tentativas de quebra offline, sem limite de tentativas nem 2FA. É o terceiro gerenciador de senhas atingido em novembro.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
|---|---|---|
| E-mails expostos | Confirmado pela pCloud | Média |
| Tentativas de login em contas com 2FA | Relatos de clientes | Média |
| Cópia de cofres cifrados | Não informado pela empresa | Alta se confirmado |
| Dado de conta excluída ainda ativo | Relato de cliente | Média |

## O que fazer nesta semana
1. Verificar se pedidos de exclusão de clientes chegam a todos os sistemas e cópias, incluindo ambientes de teste — DPO e engenharia.
2. Revisar quais fornecedores guardam e-mails de clientes e ex-clientes, e por quanto tempo — privacidade e compras.
3. Sinal de que funcionou: uma amostra de contas excluídas não aparece em nenhuma base de produção, backup ou QA.

---
title: "37signals: chave em código público expõe dados de 76 mil contas"
description: "A chave ficou pública por mais de um ano. Os logs alcançam cerca de um mês."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "37signals"
sourceUrl: "https://37signals.com/notice/2026-12-30"
cover: "https://covers.duarte.top/covers/20261231-37signals-chave-exposta-0853.jpg"
tipo: incidente
pais: us
tags: ["37signals", "basecamp", "credenciais", "vazamento", "logs"]
---

**Em uma linha:** a chave ficou exposta por mais de um ano, e a empresa só consegue verificar o último mês.

## O que aconteceu
A 37signals, dona do Basecamp e do HEY, informou que em 30 de dezembro de 2026 alguém usou uma de suas chaves internas para ler dados de cerca de 76 mil contas do Basecamp, do HEY, do Fizzy e de produtos mais antigos. A própria empresa havia publicado a chave por engano em código público.

Em todas as contas afetadas foram lidos nome e e-mail do titular, nome da conta, plano e data de abertura. Em algumas, também data de renovação, datas e valores de faturas, endereço de cobrança, último uso, bandeira, quatro últimos dígitos e validade do cartão, além de anotações internas da equipe.

Segundo a 37signals, não houve acesso a senhas, números completos de cartão nem ao conteúdo que os clientes guardam nos produtos, e não foram encontradas alterações nas contas.

A chave foi desativada no mesmo dia, mas estava pública havia mais de um ano. Os logs cobrem cerca de um mês e não mostram uso externo antes de 30 de dezembro. Sobre o período anterior, a empresa diz que não pode descartar. Ela trocou a chave, limitou de onde as chaves do sistema de cobrança podem ser usadas e está notificando autoridades de proteção de dados.

## Por que importa
O número de 76 mil descreve o que os registros mostram em 30 de dezembro. Para os meses sem log, não há como confirmar nem negar outro acesso. Quando a credencial vive mais que o registro de uso, parte da investigação já nasce sem resposta.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Chave interna publicada em código público | Aviso da 37signals | Crítica |
| Logs de cerca de um mês para mais de um ano de exposição | Aviso da 37signals | Alta |
| Dados de conta e cobrança úteis para phishing | Aviso da 37signals | Alta |

## O que fazer nesta semana
1. Procurar chaves e tokens em repositórios públicos, incluindo o histórico de commits, e revogar o que aparecer — dono: engenharia e segurança.
2. Comparar a idade de cada chave com acesso a dados de clientes com a retenção dos logs correspondentes — dono: segurança.
3. Sinal de que funcionou: nenhuma chave ativa é mais antiga que o log que registra seu uso.

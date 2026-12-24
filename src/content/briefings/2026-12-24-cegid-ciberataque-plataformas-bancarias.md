---
title: "Cegid: ataque ao elo entre a contabilidade e o banco"
description: "Duas plataformas fora do ar, tentativas de teste em contas da Qonto e nenhum sistema do banco digital invadido."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/hackers-test-bank-accounts-after-cyberattack-on-french-accounting-firm"
cover: "https://covers.duarte.top/covers/20261223-post-347-1252.jpg"
tipo: incidente
pais: eu
tags: ["ciberataque", "terceiros", "financeiro", "pagamentos", "franca"]
---

**Em uma linha:** a conta foi alcançada pela conexão com o fornecedor, sem invasão dos sistemas da instituição financeira.

## O que aconteceu
A francesa Cegid, de software de contabilidade e folha, confirmou em 22 de dezembro de 2026 que investiga um problema de segurança nos serviços CRB (Cegid Relations Bancaires) e CSB (Cegid Serveur Bancaire). Eles levam extratos e ordens de pagamento entre bancos e o software contábil das empresas. A Cegid tirou as duas plataformas do ar por precaução.

A Qonto, que usa essa conexão, disse ao The Record que a Cegid detectou o incidente em 20 de dezembro e que houve "tentativas de teste de baixo valor" em um número "muito limitado" de contas, feitas por meio da ligação com a Cegid. A Qonto afirma que seus sistemas não foram comprometidos, não diz se alguma tentativa deu certo e suspendeu a conexão. A interrupção atinge cerca de 3% dos seus mais de 750 mil clientes, ou 22 mil pequenas empresas e autônomos.

A Thémis Banque também suspendeu o acesso online após um incidente em um prestador que não nomeou. Segundo o Lyon Mag, as duas instituições dizem não ter constatado vazamento de dados até agora. A Cegid não informou a extensão do acesso nem o prazo de retorno.

## Por que importa
Um conector financeiro acumula duas permissões sensíveis: ler extratos e enviar ordens de pagamento. Quem o controla pode agir dentro do que o cliente já autorizou. O corte veio na última semana cheia do ano, e as empresas afetadas ficaram sem sincronizar transações nem pagar por essa via.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Problema de segurança em CRB e CSB | Declaração da Cegid | Alta |
| Tentativas de teste em contas pela conexão | Declaração da Qonto ao The Record | Alta |
| Extensão do acesso e retorno sem definição | Cegid e Qonto | Média |

## O que fazer nesta semana
1. Listar os conectores que leem extratos ou iniciam pagamentos, com a permissão de cada um — dono: tesouraria, com segurança.
2. Separar leitura de pagamento onde for possível e exigir aprovação fora do conector para novos favorecidos — dono: tesouraria.
3. Procurar transações de baixo valor não reconhecidas desde 20 de dezembro, se houver uso de CRB ou CSB — dono: financeiro.
4. Sinal de que funcionou: a empresa consegue desligar um conector e ainda pagar a folha por outro canal.

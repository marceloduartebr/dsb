---
title: "Fundos perdem R$ 8 milhões em três horas com credencial administrativa comprometida"
description: "A Polícia Civil de SP prende suspeitos de desviar dinheiro de oito fundos usando um login legítimo de administrador."
pubDate: 2026-12-17T12:31:00-03:00
sourceName: "CNN Brasil"
sourceUrl: "https://www.cnnbrasil.com.br/nacional/sudeste/sp/sp-operacao-mira-grupo-que-desviou-r-8-milhoes-de-fundos-de-investimento/"
cover: "https://covers.duarte.top/covers/20261217-operacao-ciber-noel-fundos-1209.jpg"
tipo: incidente
pais: br
tags: ["credenciais", "fraude", "fundos", "criptoativos", "brasil"]
---

**Em uma linha:** com uma credencial administrativa válida, o invasor parecia um usuário legítimo até o dinheiro sair.

## O que aconteceu
Em 17 de dezembro de 2026, a 4ª DCCiber do Deic, da Polícia Civil de São Paulo, deflagrou a Operação Ciber Noel contra um grupo suspeito de invadir, em 19 de agosto, a infraestrutura de uma instituição que administra contas de fundos de investimento, identificada pela imprensa como Kanastra. Segundo a CNN Brasil, os criminosos usaram credenciais administrativas comprometidas e fizeram 19 transferências indevidas em cerca de três horas, retirando R$ 8.025.982,73 de oito fundos para seis destinatários. Mais de R$ 5 milhões foram para uma empresa intermediária, enganada em uma videochamada por criminosos que se passaram por gestores de um dos fundos. O dinheiro foi convertido em criptoativos e espalhado por várias carteiras; cerca de R$ 2,4 milhões foram bloqueados por ordem judicial. A operação cumpre 13 mandados de busca e apreensão e 4 de prisão preventiva em São Paulo, Goiás e Ceará. A instituição não se manifestou na reportagem.

## Por que importa
O acesso foi feito com credencial válida, e o invasor ainda alterou registros internos para dificultar a recuperação. Controles de autenticação não distinguem um administrador legítimo de quem roubou o login dele. O que distingue é saber o que aquela conta costuma fazer.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Credencial administrativa comprometida | Polícia Civil de SP, via CNN Brasil | Crítica |
| Movimentação rápida sem bloqueio | 19 transferências em cerca de três horas | Alta |
| Engenharia social com videochamada | Empresa intermediária enganada | Alta |
| Alteração de registros internos | Relato da polícia | Alta |

## O que fazer nesta semana
1. Inventariar as contas com poder de movimentar recursos ou alterar registros e revisar quem as usa — dono: segurança da informação.
2. Criar alertas para volume ou destino de operações fora do padrão de cada conta privilegiada — dono: SOC.
3. Sinal de que funcionou: um teste com operações atípicas de uma conta administrativa gera alerta em minutos.

---
title: "MP do Paraná expõe 530 chaves Pix e o aviso chega 110 dias depois"
description: "O acesso indevido durou quase quatro semanas em agosto e só virou comunicado do Banco Central em dezembro."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "BPMoney"
sourceUrl: "https://bpmoney.com.br/politica/banco-central/dados-530-chaves-pix-expostos-parana-agosto/"
cover: "https://covers.duarte.top/covers/20261216-mp-parana-pix-vazamento-1720.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "pix", "banco-central", "setor-publico", "brasil"]
---

**Em uma linha:** quem recebe acesso privilegiado a dados do Pix também precisa saber, registro a registro, o que foi consultado.

## O que aconteceu
O Banco Central informou em 16 de dezembro de 2026 a exposição de dados cadastrais de 530 chaves Pix por uso indevido de um sistema do Ministério Público do Estado do Paraná. Segundo o BPMoney, o acesso começou em 3 de agosto e foi interrompido em 28 de agosto, quando a equipe técnica do MP-PR identificou o problema em uma verificação de rotina. Foram expostos CPF ou CNPJ, nome, chave e tipo de chave, situação cadastral, agência, número e tipo da conta, instituição e data de abertura. Segundo o BC, senhas, saldos e movimentações não foram afetados, e não houve divulgação pública dos dados até agora. É o sexto incidente com chaves Pix em 2026.

## Por que importa
O dado não estava em um banco, e sim em um órgão com acesso legítimo para investigações. Esse tipo de terceiro raramente aparece no inventário de quem é dono do dado, mas tem acesso amplo. Dados cadastrais completos, com conta e agência, alimentam golpes de engenharia social que citam informações reais da vítima.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Uso indevido de sistema com acesso a dados do Pix | Comunicado do BC, resposta do MP-PR | Alta |
| Janela longa até a detecção | Acesso de 3 a 28 de agosto | Média |
| Golpes com dados cadastrais reais | Alerta do BC sobre contatos falsos | Média |

## O que fazer nesta semana
1. Listar os terceiros e órgãos com acesso a dados de clientes e o volume que cada um consulta — dono: DPO.
2. Ativar trilha de auditoria por registro consultado nesses acessos, com alerta para consultas fora do padrão — dono: segurança da informação.
3. Sinal de que funcionou: conseguir responder em horas quais registros um parceiro consultou em um período.

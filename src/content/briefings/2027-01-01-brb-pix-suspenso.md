---
title: "BRB suspende o Pix após incidente de segurança e não dá prazo para retomar o envio"
description: "O banco diz que contas e dados de clientes não foram comprometidos, mas não explica como o incidente começou."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "Money Times"
sourceUrl: "https://www.moneytimes.com.br/pix-do-brb-fica-fora-do-ar-apos-ocorrencia-de-seguranca-laml/"
cover: "https://covers.duarte.top/covers/20261231-brb-pix-suspenso-1212.jpg"
tipo: incidente
pais: br
tags: ["pix", "banco", "brasil"]
---

**Em uma linha:** o BRB desligou o Pix para conter um incidente no ambiente interno e entrou no último dia do ano sem o envio de transferências.

**Atualização (01/01/2027):** o BRB informou em 31 de dezembro que o recebimento de Pix foi normalizado. O envio continuava indisponível, sem data para voltar, segundo a última nota do banco, citada em reportagem da manhã de 1º de janeiro (horário de Brasília).

## O que aconteceu
O BRB, Banco de Brasília, suspendeu o Pix na quarta-feira, 30 de dezembro de 2026, depois de identificar o que chamou de "ocorrência de segurança restrita ao ambiente interno da instituição", relacionada ao sistema de pagamentos instantâneos. Na manhã de quinta-feira, 31, clientes ainda não conseguiam enviar Pix.

Em comunicado ao mercado, o banco afirma que contas, recursos e dados pessoais de clientes não foram comprometidos e que nenhum cliente teve prejuízo. Diz ter acionado protocolos de segurança e equipes especializadas. TED, transferências entre contas do BRB, cartões e saques continuaram disponíveis. Pelo calendário da Febraban, porém, não há compensação de TED em 31 de dezembro e 1º de janeiro; ela volta na segunda-feira, 4.

A Gazeta do Povo, que cita o Poder360, relata que invasores chegaram a uma camada intermediária do sistema de processamento do Pix e tentaram desviar dinheiro do próprio banco. O recebimento foi normalizado em 31 de dezembro, segundo o banco. O comunicado do BRB não confirma um ataque hacker nem informa se houve perda para a instituição.

## Por que importa
A camada entre o sistema do banco e a rede do Pix movimenta dinheiro com credenciais e certificados da própria instituição. Quem chega a ela pode não precisar da senha de nenhum cliente, e por isso a frase "contas de clientes intactas" responde a só uma parte da pergunta.

Desligar o serviço foi a contenção disponível, e o custo apareceu na véspera do Ano Novo. A outra parte é de evidência: afirmar que dados pessoais ficaram de fora depende de saber quais registros passam por essa camada e quem os consultou.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso à camada intermediária do Pix | Relato da imprensa, não confirmado pelo banco | Alta |
| Indisponibilidade do envio de Pix | Confirmada pelo BRB, sem prazo de volta | Alta |
| Dados pessoais de clientes | Banco diz que não foram comprometidos | Em investigação |

## O que fazer nesta semana
1. Mapear os sistemas intermediários de pagamento, com as credenciais, certificados e dados pessoais que cada um guarda — dono: segurança e meios de pagamento.
2. Testar o desligamento isolado do Pix, com limites, alertas e plano de comunicação para feriados — dono: operações e continuidade.
3. Sinal de que funcionou: a equipe corta só a camada afetada e mostra, com registros, quais dados foram consultados nela.

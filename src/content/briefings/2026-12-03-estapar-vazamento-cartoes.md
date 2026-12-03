---
title: "Estapar avisa clientes que base legada do app Vaga Inteligente guardava cartão completo com CVV e foi acessada"
description: "Ataque de 4 de outubro só virou aviso aos clientes em 1º de dezembro, e a empresa não diz quantos foram atingidos."
pubDate: 2026-12-03T08:35:00-03:00
sourceName: "Olhar Digital"
sourceUrl: "https://olhardigital.com.br/2026/12/01/seguranca/ataque-hacker-a-estapar-compromete-dados-de-cartoes-e-documentos-de-clientes"
cover: "https://covers.duarte.top/covers/20261202-estapar-vazamento-cartoes-0802.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "cartao", "dados-legados", "lgpd", "brasil"]
---

**Em uma linha:** a base atingida era de um app antigo e ainda guardava o código de segurança dos cartões, dado que nem deveria estar armazenado.

## O que aconteceu
Em 4 de outubro de 2026, um terceiro acessou sem autorização parte da base de dados legada do antigo aplicativo Vaga Inteligente, da Estapar. Segundo o comunicado oficial da empresa e os e-mails enviados aos clientes, relatados pelo Olhar Digital em 1º de dezembro, em 26 de outubro a Estapar concluiu que dados pessoais de clientes podiam ter sido afetados: número completo do cartão, código de segurança (CVV), data de validade, nome do titular e número de documento de identidade.

A empresa diz que não conseguiu confirmar se os dados foram copiados ou transferidos para fora de seus sistemas e que não encontrou evidência de divulgação pública. Bloqueou o acesso, trocou credenciais, isolou e desligou o sistema comprometido e contratou especialistas externos. A ANPD e os emissores dos cartões ainda válidos foram notificados, e os clientes estão sendo avisados individualmente. A Estapar não informa quantos clientes foram afetados; um dos avisos citava um cartão cadastrado em janeiro de 2019.

## Por que importa
Cartão completo com CVV e documento de identidade é o conjunto que permite fraude imediata. E o PCI DSS proíbe armazenar o código de segurança depois da autorização da transação. O dado estava numa base legada, de um aplicativo antigo, o tipo de ambiente que costuma ficar fora do inventário e do monitoramento.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Base legada com dados de cartão | Comunicado da Estapar cita base do antigo app Vaga Inteligente | Alta |
| Armazenamento de CVV | E-mail aos clientes lista o código de segurança entre os dados | Alta |
| Tempo até o aviso | Ataque em 4/10, conclusão em 26/10, aviso aos clientes em 1/12 | Média |
| Alcance desconhecido | Empresa não informa número de afetados nem se houve cópia | Média |

## O que fazer nesta semana
1. Listar bancos de dados de sistemas e apps descontinuados que ainda existem e o que guardam — dono: CISO com arquitetura.
2. Procurar dados de cartão e CVV fora do ambiente PCI, inclusive em bases legadas e backups — dono: time de dados e compliance PCI.
3. Sinal de que funcionou: cada base legada tem dono, finalidade e data de descarte registrados, e nenhuma guarda CVV.

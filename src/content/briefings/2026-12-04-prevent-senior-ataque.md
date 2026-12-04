---
title: "Prevent Senior confirma acesso indevido a dados de beneficiários e não diz quantos foram atingidos"
description: "Prescrições, exames e boletos podem ter sido acessados; a operadora diz que conteve o ataque, mas ainda não sabe dizer o alcance."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "CISO Advisor"
sourceUrl: "https://www.cisoadvisor.com.br/prevent-senior-ataque-hacker/"
cover: "https://covers.duarte.top/covers/20261204-prevent-senior-beneficiarios-0727.jpg"
tipo: incidente
pais: br
tags: ["saude", "vazamento", "lgpd", "brasil"]
---

**Em uma linha:** a operadora conteve o ataque, mas ainda descreve o alcance por categorias possíveis, não por registros.

## O que aconteceu
A Prevent Senior confirmou que um ataque hacker resultou em acesso não autorizado a dados de beneficiários. Segundo o CISO Advisor (3 de dezembro de 2026), o comunicado enviado aos clientes diz que podem ter sido acessados dados pessoais, informações de boletos e dados relacionados ao atendimento, como prescrições, exames e informações de assistência. A empresa afirma que bloqueou o acesso, reforçou a segurança, que o incidente está contido e que não há evidência de divulgação pública ou uso indevido. A polícia e a ANPD foram comunicadas. A operadora não informou a data do ataque nem o número de beneficiários afetados.

## Por que importa
Dado de saúde é dado pessoal sensível na LGPD e não se troca depois de exposto. O público da operadora é idoso, alvo preferencial do golpe do boleto falso e do falso atendente, e o comunicado já orienta a desconfiar de cobranças. É o segundo caso recente entre operadoras voltadas ao público sênior, depois da MedSênior.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso a dados de atendimento (prescrições, exames) | Comunicado aos clientes citado pelo CISO Advisor | Alta |
| Fraude com boleto e contato falso em nome da operadora | Alerta da própria empresa aos beneficiários | Alta |
| Alcance desconhecido (sem número de afetados nem data) | Ausência de dados no comunicado | Média |

## O que fazer nesta semana
1. Mapear quais sistemas guardam prescrições, exames e dados de cobrança e quem tem acesso a cada um — dono: DPO com o time de dados.
2. Ensaiar a resposta "quais registros deste titular estavam no sistema X" em menos de 24 horas — dono: segurança da informação.
3. Sinal de que funcionou: a notificação a titulares sai com campos por pessoa, não com uma lista genérica de categorias.

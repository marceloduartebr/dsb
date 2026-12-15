---
title: "Travelodge tem sistema de reservas invadido uma semana depois da Premier Inn"
description: "Nomes, contatos, hotéis e datas de estadia foram expostos; a rede não diz quantos hóspedes nem desde quando."
pubDate: 2026-12-15T08:31:00-03:00
sourceName: "The Register"
sourceUrl: "https://theregister.com/cyber-crime/2026/12/14/travelodge-checks-in-with-customers-after-booking-system-breach/5316320"
cover: "https://covers.duarte.top/covers/20261214-travelodge-vazamento-reservas-1231.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "hotelaria", "reino-unido", "phishing"]
---

**Em uma linha:** sem cartão no vazamento, o risco muda de lugar: data de estadia e endereço viram roteiro de golpe e de casa vazia.

## O que aconteceu
A rede britânica de hotéis Travelodge informou que um terceiro não autorizado acessou seu sistema de reservas. Segundo o The Register (14 de dezembro de 2026), os dados possivelmente expostos incluem nomes, telefones, endereços postais, e-mails e informações de reserva, como hotel e datas de estadia. A empresa diz não haver indício de acesso a dados de cartão ou financeiros, notificou o ICO (autoridade britânica de proteção de dados), contratou especialistas independentes e suspendeu temporariamente cancelamentos e alterações online.

A Travelodge não informou quantos clientes foram afetados, quando a invasão começou nem como ocorreu. Uma semana antes, a Premier Inn relatou acesso não autorizado a dados de reservas de hóspedes com campos semelhantes.

## Por que importa
Reserva confirmada é o melhor pretexto de phishing que existe: o golpista sabe o hotel, a data e o nome. E data de estadia somada a endereço residencial diz quando a casa estará vazia.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso ao sistema de reservas | Comunicado da Travelodge e notificação ao ICO | Alta |
| Phishing com dados reais de reserva | Alerta da própria empresa aos hóspedes | Alta |
| Exposição de rotina física | Endereço + datas de estadia no conjunto | Média |

## O que fazer nesta semana
1. Classificar dados de reserva e itinerário como sensíveis, não só os de pagamento — dono: privacidade e segurança.
2. Revisar quem e quais integrações leem o sistema de reservas em massa — dono: TI.
3. Sinal de que funcionou: saber quantos registros e quais campos existem em cada sistema de reservas antes do próximo incidente.

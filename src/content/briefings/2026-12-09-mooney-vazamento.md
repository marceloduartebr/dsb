---
title: "Mooney confirma roubo de dados, recusa resgate e deixa o alcance para o atacante contar"
description: "A empresa italiana de pagamentos admite exfiltração, mas não diz quantos nem quais registros saíram; o grupo fala em 66 GB."
pubDate: 2026-12-09T08:35:00-03:00
sourceName: "Cybersecurity360"
sourceUrl: "https://www.cybersecurity360.it/nuove-minacce/mooney-conferma-lattacco-informatico-e-il-furto-di-dati-cosa-sappiamo/"
cover: "https://covers.duarte.top/covers/20261208-mooney-vazamento-0711.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "pagamentos", "italia", "gdpr"]
---

**Em uma linha:** não pagar o resgate encerra a negociação, não a obrigação de saber o que saiu.

## O que aconteceu
Em nota de 5 de dezembro de 2026, a Mooney S.p.A. e a Mooney Servizi S.p.A., empresa italiana de pagamentos do grupo Intesa Sanpaolo, confirmaram uma intrusão com exfiltração de dados. Dizem ter identificado e bloqueado o acesso sem impacto na operação, que não cederam às tentativas de extorsão, que comunicaram as autoridades nos prazos e que avisaram os envolvidos e fornecedores potencialmente afetados.

O grupo h4x0r LAaB reivindica cerca de 66 GB, com data de exfiltração em 10 de julho de 2026, e afirma ter registros de mais de 100 mil pessoas e comerciantes: 80.484 códigos fiscais, 37.241 IBANs e 29.787 documentos antilavagem. A empresa não confirmou esses números; são alegações do grupo, não verificadas.

## Por que importa
A Mooney atende uma rede de dezenas de milhares de pontos de venda para pagamento de contas, recargas e transferências. Documentos de identidade e dossiês de KYC/antilavagem permitem fraude de identidade por anos e não podem ser trocados.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Exfiltração de dados de clientes e comerciantes | Confirmada pela empresa, sem volume | Alta |
| Documentos KYC e IBANs | Alegação do grupo, não confirmada | Alta |
| Possível intervalo entre invasão e detecção | Grupo cita julho; empresa não informa data | Média |

## O que fazer nesta semana
1. Identificar onde ficam cópias de documentos KYC e antilavagem fora do sistema principal (pastas, exportações, ambientes de teste) — DPO e compliance.
2. Preparar a capacidade de confirmar ou refutar, por registro, uma lista publicada por atacante — dono de dados e resposta a incidentes.
3. Sinal de que funcionou: uma comunicação ao regulador com volume e categorias de titulares em até 72 horas.

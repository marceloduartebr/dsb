---
title: "Nestlé confirma acceso a datos, pero aún no dice cuántos fueron afectados"
description: "La empresa pasó de la investigación a la confirmación en tres días, mientras dos grupos hablan de casi 1 millón de registros."
pubDate: 2026-12-11T12:35:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/nestle-confirms-hackers-accessed-employee-and-consumer-data/"
cover: "https://covers.duarte.top/covers/20261210-nestle-vazamento-confirmado-1449.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "nestle", "entra-id", "europa"]
---

**En una línea:** Nestlé confirmó el acceso a datos de empleados, consumidores y socios, pero la cifra que circula sigue siendo la de los delincuentes.

## Qué ocurrió
El 10 de diciembre, Nestlé confirmó que los atacantes accedieron a datos de empleados y de parte de consumidores y socios. Tres días antes, la empresa solo decía que investigaba un posible ataque. Según SecurityWeek, la compañía afirma haber contenido el incidente, contratado especialistas externos e iniciado la notificación a las autoridades, y dice que contactará a los afectados cuando corresponda. Las operaciones siguen con normalidad.

Nestlé no informó cuántas personas fueron afectadas, qué datos salieron ni cómo entró el atacante, y no mencionó a los grupos que reivindican el ataque. Emperador afirma tener 51 GB con unos 988 mil registros y pide US$ 80 millones; The Cabal dice tener más de 987 mil registros del directorio Entra ID. HackRead encontró registros idénticos en las muestras de ambos, lo que sugiere un origen común.

## Por qué importa
El directorio de identidades concentra datos de empleados, visitantes y socios de varios países. Cada grupo de titulares tiene un regulador y un plazo distintos. Sin saber quién estaba en la base y dónde vive, la empresa no puede notificar a tiempo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso a datos de empleados, consumidores y socios | Confirmación de Nestlé (10/12) | Alta |
| Extracción del directorio Entra ID | Afirmación de The Cabal, no confirmada | Alta |
| Extorsión de US$ 80 millones | Afirmación de Emperador, no confirmada | Media |

## Qué hacer esta semana
1. Listar qué datos personales guarda el directorio de identidades además de nombre y correo (documentos, fotos, teléfonos) — responsable: IAM con el DPO.
2. Mapear a los titulares del directorio por país para saber qué plazos de notificación aplican — responsable: jurídico/privacidad.
3. Señal de que funcionó: poder responder en un día "cuántas personas, qué datos y en qué países" para una base de identidades.

---
title: "Prevent Senior confirma acceso indebido a datos de beneficiarios y no dice cuántos fueron afectados"
description: "Prescripciones, exámenes y boletos de pago pueden haber sido accedidos; la operadora dice que contuvo el ataque, pero aún no sabe decir el alcance."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "CISO Advisor"
sourceUrl: "https://www.cisoadvisor.com.br/prevent-senior-ataque-hacker/"
cover: "https://covers.duarte.top/covers/20261204-prevent-senior-beneficiarios-0727.jpg"
tipo: incidente
pais: br
tags: ["saude", "vazamento", "lgpd", "brasil"]
---

**En una línea:** la operadora contuvo el ataque, pero todavía describe el alcance por categorías posibles, no por registros.

## Qué ocurrió
Prevent Senior confirmó que un ataque hacker resultó en acceso no autorizado a datos de beneficiarios. Según CISO Advisor (3 de diciembre de 2026), el comunicado enviado a los clientes dice que pueden haber sido accedidos datos personales, información de boletos de pago y datos relacionados con la atención, como prescripciones, exámenes e información de asistencia. La empresa afirma que bloqueó el acceso, reforzó la seguridad, que el incidente está contenido y que no hay evidencia de divulgación pública ni de uso indebido. Se comunicó a la policía y a la ANPD. La operadora no informó la fecha del ataque ni el número de beneficiarios afectados.

## Por qué importa
El dato de salud es dato personal sensible en la LGPD y no se puede cambiar después de expuesto. El público de la operadora es mayor, blanco preferido de la estafa del boleto falso y del falso agente de atención, y el comunicado ya orienta a desconfiar de cobros. Es el segundo caso reciente entre operadoras orientadas al público mayor, después de MedSênior.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso a datos de atención (prescripciones, exámenes) | Comunicado a los clientes citado por CISO Advisor | Alta |
| Fraude con boleto y contacto falso en nombre de la operadora | Alerta de la propia empresa a los beneficiarios | Alta |
| Alcance desconocido (sin número de afectados ni fecha) | Ausencia de datos en el comunicado | Media |

## Qué hacer esta semana
1. Mapear qué sistemas guardan prescripciones, exámenes y datos de cobro y quién tiene acceso a cada uno — responsable: DPO con el equipo de datos.
2. Ensayar la respuesta "qué registros de este titular estaban en el sistema X" en menos de 24 horas — responsable: seguridad de la información.
3. Señal de que funcionó: la notificación a los titulares sale con campos por persona, no con una lista genérica de categorías.

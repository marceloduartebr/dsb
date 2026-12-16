---
title: "Redsys confirma un ataque a tarjetas tecleadas online y dice que no avisará a los titulares"
description: "La empresa habla de 500.000 tarjetas, los bancos hablan de hasta 3 millones, y la decisión de no notificar depende de qué cifra es la correcta."
pubDate: 2026-12-16T17:02:00-03:00
sourceName: "Xataka"
sourceUrl: "https://www.xataka.com/seguridad/redsys-confirma-ciberataque-unas-500-000-tarjetas-bancarias-potencialmente-afectadas-espana"
cover: "https://covers.duarte.top/covers/20261215-redsys-cartoes-ataque-1214.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "cartoes", "pagamentos", "espanha", "gdpr"]
---

**En una línea:** Redsys usó el GDPR para no avisar a los titulares de tarjetas expuestas, pero el propio recuento del incidente todavía va de 500.000 a 3 millones.

## Qué ocurrió
Redsys, procesadora de pagos con tarjeta que da servicio a la mayor parte de los bancos y cajas de ahorro de España, confirmó el 14 de diciembre de 2026 un ciberataque a su plataforma de comercio electrónico. Según la empresa, la intrusión se detectó y neutralizó el 30 de noviembre y afectó a compras online en las que el cliente tecleó manualmente los datos de la tarjeta.

- Datos expuestos, según Redsys: número completo de la tarjeta, fecha de caducidad y CVV. La empresa niega que se expusieran los nombres de los titulares.
- Escala: unas 500.000 tarjetas, menos del 0,34% de las que operan en el sistema, según Redsys. Fuentes bancarias consultadas por El Confidencial hablan de 2 a 3 millones.
- Fuera del alcance, según la empresa: pagos presenciales en datáfono, Bizum y compras online con tarjeta guardada.
- Redsys dice no haber identificado operaciones fraudulentas consumadas vinculadas al caso y aplica reglas antifraude al rango de tarjetas afectado.
- Se informó a la AEPD, al Banco de España, al CNPIC y a la Oficina de Coordinación de Ciberseguridad. La empresa citó el artículo 34.3.b del GDPR para no notificar directamente a los titulares.

## Por qué importa
Redsys es infraestructura central de pagos de todo un país. Un ataque en el flujo de tecleo manual alcanza a clientes de varios bancos a la vez, y quienes pagan la reemisión y el antifraude son los emisores. La diferencia entre la cifra oficial y la de las fuentes bancarias muestra que el alcance aún no está cerrado dos semanas después de la contención.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Captura de datos en el checkout de e-commerce | Redsys confirma número, caducidad y CVV de tarjetas tecleadas a mano | Alta |
| Alcance incierto | 500.000 (Redsys) frente a 2 a 3 millones (fuentes bancarias, El Confidencial) | Alta |
| Fraude posterior sin tarjeta presente | Redsys dice no tener fraude consumado; aplica reglas antifraude al rango afectado | Media |
| Notificación a los titulares | Redsys invoca el art. 34.3.b del GDPR para no avisar individualmente | Media |

## Qué hacer esta semana
1. Mapear todos los flujos en los que se teclean datos de tarjeta (checkout, call center, formularios) y qué sistemas y terceros los tocan — responsable: arquitectura de pagos.
2. Garantizar que los logs de transacción permitan reconstruir, por ventana de tiempo, qué tarjetas pasaron por cada flujo — responsable: seguridad y operaciones de pagos.
3. Señal de que funcionó: en un simulacro, el equipo entrega la lista de tarjetas de una ventana de 48 horas en un flujo concreto en menos de un día.

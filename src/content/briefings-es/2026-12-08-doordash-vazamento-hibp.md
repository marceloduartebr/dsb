---
title: "DoorDash: HIBP confirma 273,9 millones de correos y la empresa aún no dice cuántos fueron afectados"
description: "Un servicio externo dimensionó la filtración antes que la propia empresa, que solo avisó a sus socios."
pubDate: 2026-12-08T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/doordash-hack-allegedly-exposed-274-million-email-addresses/"
cover: "https://covers.duarte.top/covers/20261207-doordash-vazamento-hibp-1815.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "doordash", "eua", "notificacao"]
---

**En una línea:** el tamaño de la filtración de DoorDash lo reveló un servicio de notificación, no la empresa.

## Qué ocurrió
El 3 de diciembre de 2026, DoorDash informó que atacantes usaron herramientas de IA para explotar una falla y acceder a nombres, correos electrónicos, teléfonos, direcciones de entrega y puntos de recogida. El 4 de diciembre, el grupo The Cabal reivindicó el ataque, publicó una muestra de 6,9 millones de líneas y dice tener más de 300 millones de registros. El 7 de diciembre, Have I Been Pwned confirmó 273,9 millones de correos únicos vinculados al incidente, de los cuales unos 120,5 millones eran nuevos en su base. DoorDash no informó el número de afectados ni comentó la reivindicación; los avisos reportados hasta ahora se enviaron a socios, no a clientes.

## Por qué importa
Cuando un tercero dimensiona la filtración antes que la empresa, la notificación se vuelve reacción. Reguladores y clientes empiezan a comparar la cifra pública con el silencio oficial.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Phishing con contexto (nombre, teléfono, dirección) | Tipos de datos confirmados por DoorDash | Alta |
| Volumen de cuentas expuestas | 273,9 millones de correos verificados por HIBP | Alta |
| Notificación incompleta a clientes | Avisos reportados solo a socios | Media |

## Qué hacer esta semana
1. Confirmar cuántos registros de clientes existen en cada sistema expuesto a internet — responsable: equipo de datos.
2. Tener listo el modelo de notificación por tipo de titular (cliente, socio, repartidor) — responsable: legal y privacidad.
3. Señal de que funcionó: la empresa puede decir el número de afectados en hasta 72 horas tras la detección.

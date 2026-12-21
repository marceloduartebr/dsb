---
title: "Renfe confirma el robo de datos de usuarios: extracción el día 13, detección el día 14"
description: "La operadora ferroviaria española perdió correos, teléfonos, contraseñas cifradas y números de Más Renfe, y aún no sabe cuántos clientes fueron afectados."
pubDate: 2026-12-21T08:35:00-03:00
sourceName: "Xataka"
sourceUrl: "https://www.xataka.com/seguridad/renfe-confirma-robo-datos-usuarios-detectar-ciberataque-pasado-lunes"
cover: "https://covers.duarte.top/covers/20261221-renfe-vazamento-dados-0718.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "transporte", "espanha", "gdpr"]
---

**En una línea:** Renfe solo detectó la intrusión cuando los datos ya habían salido, y tres días después de confirmarlo todavía no sabe cuántos usuarios quedaron expuestos.

## Qué ocurrió
Renfe Viajeros confirmó el 18 de diciembre de 2026 el robo de datos de usuarios registrados en su web. Según las conclusiones preliminares divulgadas por la empresa, el ataque comenzó el 11 de diciembre, los datos se extrajeron el 13 de diciembre y el acceso no autorizado a los sistemas corporativos se detectó el 14 de diciembre.

Se vieron afectados correos electrónicos, teléfonos, contraseñas protegidas con hash y números de la tarjeta de fidelización Más Renfe. La empresa afirma que no hay constancia de que se hayan comprometido datos de tarjetas bancarias ni números de documentos de identidad. No se informó el número de afectados.

Renfe cambió contraseñas, aplicó correcciones, restringió conexiones, abrió una investigación forense con especialistas externos, denunció el caso ante la Guardia Civil y lo notificó a la AEPD. También recomienda a los usuarios que cambien sus contraseñas.

## Por qué importa
El orden de las fechas muestra el problema: la exfiltración ocurrió antes de la detección. Sin un mapa de qué datos personales había en cada sistema, la empresa tiene que reconstruir el alcance después del hecho, lo que retrasa la notificación a los titulares y la respuesta a la AEPD. El caso se suma a una serie de incidentes confirmados en España en diciembre (Redsys, Agencia Tributaria, Aena).

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso no autorizado a sistemas corporativos | Confirmado por Renfe; vector no divulgado | Alta |
| Reutilización de contraseñas por clientes | Hashes de contraseñas robados; algoritmo no informado | Alta |
| Phishing con datos de contacto y del programa de fidelización | Correos, teléfonos y números Más Renfe expuestos | Media |

## Qué hacer esta semana
1. Mapear dónde están los correos, teléfonos e identificadores de fidelización de los clientes y qué sistemas tienen acceso a ellos. Responsable: DPO con arquitectura de datos.
2. Verificar el algoritmo de hash de las contraseñas de clientes y el tiempo de detección de exportaciones voluminosas. Responsable: CISO.
3. Señal de que funcionó: la empresa puede listar, en horas, qué titulares estaban en una base concreta.

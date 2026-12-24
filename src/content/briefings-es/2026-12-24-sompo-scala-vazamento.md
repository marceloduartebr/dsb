---
title: "Sompo: el mismo proveedor, dos incidentes, 27,57 millones de registros"
description: "Un sistema de encuestas guardaba pólizas, fechas de nacimiento y respuestas libres que pueden contener datos de salud."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/insurance-giant-sompo-warns-of-breach-exposing-276-million-records/"
cover: "https://covers.duarte.top/covers/20261223-post-348-1252.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "terceiros", "seguros", "dados-de-saude", "japao"]
---

**En una línea:** una herramienta de encuestas a clientes acumuló datos de una aseguradora, y el proveedor tuvo su segundo incidente en dos meses.

## Qué ocurrió
Sompo Japan informó que hasta 27,57 millones de registros pueden haber quedado expuestos tras un acceso no autorizado, el 4 de diciembre de 2026, a los servidores de "i-entry", sistema de encuestas operado por Scala Communications. El primer aviso salió el 7 de diciembre. Según SecurityWeek, los invasores tuvieron acceso durante cerca de 15 horas.

Son 11,62 millones de registros con nombre, contacto, fecha de nacimiento y número de póliza, además de otros 4,67 millones con nombre, contacto y póliza de asegurados y titulares. Hay 960 mil respuestas en texto libre, que pueden incluir información de salud, y 9,7 millones de registros que solo identifican a alguien si se cruzan con la base de Sompo. La cifra cuenta registros, no personas.

La empresa dice que los datos bancarios, de tarjeta y el número nacional de identificación no quedaron expuestos, que sus sistemas internos no fueron comprometidos y que no hay señales de publicación o uso indebido. El 7 de octubre, Sompo ya había anunciado un incidente en otro sistema de Scala, "i-ask".

## Por qué importa
Sompo afirma que pidió a Scala un refuerzo de seguridad después de octubre. El segundo incidente ocurrió de todos modos. Pedir un refuerzo no reduce el volumen guardado en el proveedor, y el campo de texto libre recibe lo que el cliente decide escribir, incluso datos sensibles que nadie planeó recopilar.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Servidores de i-entry accedidos en el proveedor | Comunicado de Sompo, citado por la prensa | Alta |
| Respuestas libres con posibles datos de salud | Comunicado de Sompo, citado por la prensa | Alta |
| Segundo incidente en Scala en dos meses | Avisos del 7/10 y de diciembre | Alta |

## Qué hacer esta semana
1. Identificar las herramientas de encuestas y formularios operadas por terceros y el plazo de retención de las respuestas — responsable: privacidad.
2. Buscar datos sensibles en campos de texto libre y borrar lo que superó el plazo — responsable: el dueño de cada encuesta.
3. Señal de que funcionó: el proveedor demuestra la eliminación, y el volumen guardado baja en la medición siguiente.

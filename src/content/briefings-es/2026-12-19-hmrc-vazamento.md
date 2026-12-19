---
title: "La Hacienda británica conocía la falla meses antes y no avisó a 8,5 millones de contribuyentes"
description: "Un apercibimiento de la ICO muestra que el HMRC aceptó el riesgo de una falla de 2017 en un centro de datos heredado, y los intrusos copiaron datos de contacto de 8,5 millones de personas."
pubDate: 2026-12-19T08:50:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/british-tax-agency-hacked-and-never-told-victims"
cover: "https://covers.duarte.top/covers/20261218-hmrc-vazamento-1826.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "reino-unido", "ico", "setor-publico", "gestao-de-vulnerabilidades"]
---

**En una línea:** la política de parches existía, pero el sistema que iba a apagarse quedó fuera de ella, y 8,5 millones de registros salieron por una falla de 2017.

## Qué ocurrió
La ICO publicó el 18/12/2026 un apercibimiento formal (reprimand) contra el HMRC, la Hacienda del Reino Unido. Según la ICO y la respuesta oficial del HMRC en gov.uk, hubo acceso no autorizado a finales de 2023 a registros de contacto de clientes guardados en un centro de datos heredado: nombres, direcciones y fechas en que cada persona contactó al organismo, un total de 8,5 millones de registros.

La entrada fue la CVE-2017-10271, una falla de Oracle WebLogic divulgada en 2017. Según The Record, un tercero avisó al HMRC en marzo de 2023; el organismo consideró el riesgo aceptable porque planeaba salir de ese centro de datos. La migración se retrasó, los intrusos extrajeron datos en varias ocasiones hasta al menos el 25/10/2023, el NCSC alertó al HMRC en enero de 2024 y la corrección se hizo entre febrero y diciembre de 2024. El HMRC dice que no se accedió a ninguna cuenta tributaria, que no hay evidencia de fraude y que los afectados no necesitan ponerse en contacto.

## Por qué importa
La política interna del HMRC exigía corregir las fallas de alto riesgo en 30 días, y Cyber Essentials, citado por la ICO como mínimo, exige 14 días. El sistema heredado no pasó por escaneo de vulnerabilidades ni por pruebas de intrusión. La ICO concluyó que la filtración podía haberse evitado y que hubo infracción de la ley de protección de datos entre 2018 y 2024. Es el segundo apercibimiento al HMRC desde enero de 2022.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Falla antigua sin corregir en un sistema heredado | CVE-2017-10271 explotada; aviso en marzo de 2023 | Alta |
| Excepción de riesgo sin plazo de revisión | Riesgo "aceptable" mientras la migración se retrasaba | Alta |
| Titulares no informados | El HMRC dice que no contactará a los afectados | Media |

## Qué hacer esta semana
1. Listar los sistemas marcados para desactivación y los datos personales que todavía guardan — responsable: arquitectura de datos.
2. Asignar plazo y responsable a cada excepción de riesgo abierta para sistemas heredados — responsable: CISO.
3. Señal de que funcionó: ninguna excepción de parche crítico supera los 30 días sin una nueva aprobación registrada.

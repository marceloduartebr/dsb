---
title: "Ataques a sistemas de seguro de desempleo alcanzan al menos 17 estados de EE. UU."
description: "Siete estados sacaron sus portales de línea mientras crecían las solicitudes a nombre de fallecidos y los cambios de datos bancarios de beneficiarios."
pubDate: 2026-12-11T12:35:00-03:00
sourceName: "SecurityWeek (Associated Press)"
sourceUrl: "https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/"
cover: "https://covers.duarte.top/covers/20261210-eua-seguro-desemprego-ataque-1449.jpg"
tipo: incidente
pais: us
tags: ["fraude", "setor-publico", "ia", "eua"]
---

**En una línea:** sacar el portal de línea contiene el ataque, pero no dice qué registros fueron adulterados.

## Qué ocurrió
Según un funcionario del gobierno consultado por Associated Press, ataques contra sistemas de seguro de desempleo alcanzaron al menos 17 estados de EE. UU. en seis días, a partir de un viernes, y al menos siete sacaron sus portales de línea. El miércoles (9), AP encontró portales caídos en al menos nueve estados: Kansas, Maryland, Misuri, Nueva Jersey, Pensilvania, Carolina del Sur, Dakota del Sur, Texas y Wisconsin; la agencia advierte que no está claro si todas las caídas tienen relación con los ataques. Texas y Maryland confirmaron incidentes, según BleepingComputer.

La fuente relató picos de solicitudes a nombre de personas fallecidas y un número inusual de cambios de correo electrónico y de datos bancarios de beneficiarios. Wisconsin dijo que sacó el portal de línea para proteger la información de los solicitantes. El Departamento de Trabajo fue informado en una reunión con los estados. La fuente describe los ataques como hechos con IA, sin detallar cómo.

## Por qué importa
El daño está en registros alterados que parecen legítimos. Para revertir pagos indebidos, el organismo necesita saber, registro por registro, qué cambió, cuándo y desde qué sesión.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Alteración de correo y datos bancarios de beneficiarios | Relato de una fuente a AP | Alta |
| Solicitudes fraudulentas a nombre de personas fallecidas | Relato de una fuente a AP | Alta |
| Automatización a escala (descrita como IA) | Fuente a AP, sin detalle técnico | Media |

## Qué hacer esta semana
1. Activar una alerta para cambios de dato bancario y correo en la misma sesión o en secuencia corta — responsable: antifraude.
2. Guardar el valor anterior de cada campo sensible alterado, con fecha y origen — responsable: ingeniería de datos.
3. Señal de que funcionó: listar en una hora todos los registros con dato bancario alterado en las últimas 72 horas.

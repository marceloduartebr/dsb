---
title: "Ransomware en una computadora obliga a reprogramar tres días de radioterapia en la Unicamp"
description: "El Caism restauró el sistema del acelerador lineal con una copia de seguridad, pero el origen del ataque sigue en investigación."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "CBN Campinas"
sourceUrl: "https://cbncampinas.com.br/2026/12/ataque-cibernetico-suspende-temporariamente-radioterapia-no-caism-em-campinas/"
cover: "https://covers.duarte.top/covers/20261224-post-356-1218.jpg"
tipo: incidente
pais: br
tags: ["ransomware", "saude", "brasil"]
---

**En una línea:** bastó una computadora conectada al acelerador lineal para suspender el tratamiento de pacientes con cáncer.

## Qué ocurrió
El Hospital de la Mujer de la Unicamp (Caism), en Campinas, identificó el domingo 20 de diciembre un ransomware en una de las computadoras que integran el sistema de un acelerador lineal, equipo usado en radioterapia. Las sesiones programadas entre los días 21 y 23 se suspendieron y se están reprogramando.

El equipo de TI restauró la computadora con copias de seguridad, y el equipo volvió a funcionar. La Unicamp afirma que no hubo pérdida de archivos ni filtración, y que el cambio en el calendario no compromete la planificación clínica. No se divulgó el número de pacientes afectadas. El origen del ataque está bajo investigación.

## Por qué importa
El Caism atiende por el SUS, el sistema público de salud de Brasil, a una región de 42 municipios y cerca de 5 millones de habitantes, con un promedio histórico de 40 mil sesiones de radioterapia por año. En ese contexto, una sola computadora es parte del tratamiento.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Computadora del acelerador lineal | Ransomware confirmado por la Unicamp | Alta |
| Continuidad del tratamiento | Sesiones del 21 al 23 de diciembre reprogramadas | Alta |
| Datos de pacientes | La Unicamp dice que no hubo filtración; origen aún en investigación | En investigación |

## Qué hacer esta semana
1. Listar las computadoras que controlan equipos clínicos o industriales, con dueño y sistema operativo — Ingeniería clínica y TI.
2. Separar esos equipos de la red administrativa y revisar el acceso remoto de proveedores — Redes y Seguridad.
3. Probar la restauración completa de uno de ellos, midiendo el tiempo hasta volver al uso — TI.
4. Señal de que funcionó: el tiempo de restauración medido cabe en el retraso que el área clínica acepta.

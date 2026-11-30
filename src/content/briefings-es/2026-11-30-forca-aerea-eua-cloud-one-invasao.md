---
title: "La Fuerza Aérea de EE. UU. no lo confirma, pero Reuters informa de una intrusión en la nube Cloud One"
description: "La plataforma que aloja sistemas de operaciones militares, personal y logística fue invadida, según Reuters, y aún nadie sabe qué se leyó."
pubDate: 2026-11-30T17:02:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/"
cover: "https://covers.duarte.top/covers/20261129-forca-aerea-cloud-one-invasao-0754.jpg"
tipo: incidente
pais: us
tags: ["invasao", "nuvem", "governo", "estados-unidos"]
---

**En una línea:** la intrusión se descubrió durante una actualización, no por una alerta, y eso ya dice mucho sobre lo que todavía no se sabe.

## Qué ocurrió
El 27 de noviembre de 2026, Reuters informó, con base en fuentes, que hackers invadieron Cloud One, la plataforma en la nube de la Fuerza Aérea de EE. UU. creada en 2017 para alojar aplicaciones de operaciones militares, gestión de personal, logística y mantenimiento. La noticia fue recogida por BleepingComputer, CNBC y Federal News Network. La intrusión se habría descubierto en el último mes, durante una actualización de la plataforma; una fuente dijo que los atacantes explotaron una vulnerabilidad de software no identificada. La migración de aplicaciones y las actualizaciones de software se interrumpieron y se activó al US Cyber Command para evaluar el impacto.

La Fuerza Aérea afirmó que no comenta la postura de seguridad ni el estado operativo de redes y sistemas específicos. No hay confirmación sobre la autoría, el alcance ni sobre si se robaron datos. El caso se suma a informes recientes de accesos no autorizados a sistemas federales, como el del FinCEN, sin que se sepa si hay relación entre ellos.

## Por qué importa
Las plataformas compartidas reúnen datos de varios sistemas y dueños en un solo lugar. Que el hallazgo ocurriera durante una actualización indica que la detección no vino del monitoreo, lo que deja abierta la pregunta de cuánto tiempo existía el acceso. Sin saber qué datos sensibles había en la plataforma y quién podía leerlos, la organización no puede dimensionar el incidente ni responder con hechos.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Explotación de una falla de software en el plano de control de la nube | Fuente citada por Reuters; falla no identificada | Alta |
| Exposición de datos de personal y logística | La plataforma aloja esos sistemas; robo no confirmado | Por confirmar |
| Detección tardía | Intrusión hallada durante una actualización de la plataforma | Alta |
| Interrupción de operaciones de TI | Migraciones y actualizaciones suspendidas | Media |

## Qué hacer esta semana
1. Inventariar qué datos sensibles guarda cada plataforma compartida en la nube y de qué áreas provienen — Seguridad de la información con los dueños de los datos.
2. Revisar quién tiene acceso administrativo al plano de control de la nube y retirar permisos sin uso — Ingeniería de nube.
3. Señal de que funcionó: ante una intrusión, la empresa enumera en horas los conjuntos de datos expuestos, en lugar de "no comentamos".

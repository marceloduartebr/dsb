---
title: "Orlando Health dice haber contenido el ataque con ARTEX, pero no informa si se accedió a datos"
description: "La red de 28 hospitales volvió al papel desde el 20 de diciembre y aún valida los sistemas antes de reconectar la historia clínica electrónica."
pubDate: 2026-12-28T17:02:52-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/orlando-health-confirms-ai-powered-artex-cyberattack/"
cover: "https://covers.duarte.top/covers/20261227-orlando-health-ataque-artex-1808.jpg"
tipo: incidente
pais: us
tags: ["incidente", "saude", "inteligencia artificial", "estados unidos"]
---

**En una línea:** contener el ataque cierra la emergencia técnica; saber qué datos fueron tocados es otra investigación.

## Qué ocurrió

Orlando Health comenzó a apagar sistemas de TI la noche del 20 de diciembre de 2026. Días después, atribuyó la interrupción a un ciberataque con ARTEX, herramienta que usa agentes de IA para automatizar etapas de una intrusión. El grupo opera 28 hospitales y 15 salas de emergencia independientes en Florida, Alabama y Puerto Rico, según The Next Web.

Los equipos pasaron a usar papel, parte de las cirugías se retrasó y algunas consultas quedaron para enero. Las salas de emergencia de Florida siguieron abiertas. El portal MyChart volvió en parte el día 24, todavía sin programación de citas, pagos ni renovación de recetas. El día 26, la red dijo creer que el incidente está contenido y que valida los sistemas antes de reconectar la historia clínica electrónica de Epic.

La organización no informó el punto de entrada ni si se accedió a datos de pacientes o empleados. Tampoco publicó evidencia técnica del vínculo con ARTEX.

Hay tres propuestas de acción colectiva. Dos citan una alegación anterior: el 19 de noviembre, el grupo de extorsión Vortex incluyó a Orlando Health en su lista de víctimas y dijo tener 10,91 GB de archivos. La red no lo confirmó, y no hay evidencia pública que vincule a Vortex con el ataque de esta semana.

## Por qué importa

En noviembre, el FBI alertó de que varios grupos usan ARTEX contra sectores como salud, gobierno y finanzas. Este mes recomendó automatizar la respuesta a incidentes para acompañar la velocidad de esos ataques.

El tiempo de respuesta no depende solo de la detección. Sin un inventario de los datos clínicos y de quién accede a ellos, la pregunta sobre los pacientes afectados puede tardar semanas.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ataque automatizado con ARTEX | Atribución de la propia Orlando Health, sin detalles técnicos | Alta |
| Continuidad asistencial | Uso de papel, cirugías retrasadas y consultas reprogramadas | Alta |
| Datos de pacientes y empleados | Acceso no confirmado ni descartado | En investigación |
| Estafas contra pacientes | La red alertó sobre falsos empleados | Media |

## Qué hacer esta semana

1. Probar el modo de contingencia en papel, con recetas y órdenes de exámenes, durante un turno — operaciones clínicas y continuidad.
2. Mapear dónde están los datos de pacientes fuera de la historia clínica: carpetas compartidas, informes y exportaciones — gobernanza de datos.
3. Definir qué contenciones pueden ser automáticas, como aislar un servidor y revocar una sesión — SOC.
4. Señal de que funcionó: el equipo lista en menos de un día los repositorios clínicos que alcanza un servidor comprometido.

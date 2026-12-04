---
title: "DoorDash dice que los atacantes usaron IA para explotar una falla y aún no sabe decir si los clientes fueron afectados"
description: "Cinco semanas de sondeo automatizado expusieron datos de contacto de repartidores; el alcance entre clientes y restaurantes sigue abierto."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/"
cover: "https://covers.duarte.top/covers/20261204-doordash-ataque-ia-0727.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "inteligencia-artificial", "estados-unidos"]
---

**En una línea:** la ventana de sondeo tiene fechas, el alcance no tiene número.

## Qué ocurrió
DoorDash reveló el 3 de diciembre de 2026 que los atacantes usaron herramientas automatizadas de IA para explotar una vulnerabilidad y acceder a datos de la plataforma. Según BleepingComputer, el sondeo ocurrió entre el 22 de octubre y el 25 de noviembre; la empresa descubrió la actividad en noviembre, cortó el acceso, corrigió los sistemas, avisó a la policía y contrató a una firma independiente. Los datos expuestos son sobre todo de contacto (nombre, correo electrónico, teléfono, dirección de entrega y punto de recogida) y, para parte de los repartidores, número de entregas, fecha de la primera entrega y bono por referidos. La empresa dice que no se accedió a contraseñas, datos bancarios completos, tarjetas, documentos ni licencias de conducir de repartidores. Confirmó impacto en repartidores, pero no dijo si clientes y restaurantes fueron alcanzados ni cuántas personas.

## Por qué importa
Los ataques automatizados acortan el tiempo entre encontrar una falla y llevarse datos. La respuesta sigue siendo manual: saber qué perfiles de usuario estaban en los sistemas alcanzados exige un inventario que muchas plataformas de tres lados (cliente, repartidor, comercio) no mantienen por sistema.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Explotación automatizada de vulnerabilidad con IA | Confirmación de DoorDash a BleepingComputer | Alta |
| Phishing con dirección y punto de recogida reales | Tipos de dato expuestos | Media |
| Alcance indefinido entre clientes y comercios | La empresa no lo informó | Media |

## Qué hacer esta semana
1. Listar, por sistema expuesto a internet, qué perfiles de usuario (cliente, socio, proveedor) tienen datos en él — responsable: arquitectura con el equipo de datos.
2. Revisar las alertas de escaneo automatizado contra APIs públicas y el tiempo hasta la clasificación — responsable: SOC.
3. Señal de que funcionó: ante un acceso, el equipo dice en horas qué grupos de titulares fueron alcanzados.

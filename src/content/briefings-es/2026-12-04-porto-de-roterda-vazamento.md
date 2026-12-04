---
title: "El Puerto de Róterdam confirma robo de datos de empleados y deja abierto el alcance"
description: "La autoridad del mayor puerto de Europa dice que los clientes no fueron afectados, pero no informa cuántos empleados ni cuándo detectó el ataque."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/port-of-rotterdam-authority-investigates-data-breach-exposing-employee-info/"
cover: "https://covers.duarte.top/covers/20261204-porto-roterda-funcionarios-0727.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "infraestrutura-critica", "gdpr", "europa"]
---

**En una línea:** los datos corporativos de empleados de infraestructura crítica son materia prima de phishing dirigido.

## Qué ocurrió
La Autoridad del Puerto de Róterdam (Havenbedrijf Rotterdam), controlada por el municipio de Róterdam y el Estado neerlandés, informó que los atacantes accedieron a datos personales de empleados en un ciberataque reciente, según BleepingComputer (3/12/2026), que cita un comunicado de la propia autoridad. Quedaron expuestos nombres, cargos, teléfonos y correos corporativos. La empresa dice que protegió los sistemas poco después de la detección, avisó a los afectados, que el tráfico de buques no se vio afectado y que no hay indicios de acceso a datos de clientes, proveedores u otras empresas del puerto. No divulgó la fecha de la detección, el número de empleados afectados (la autoridad tiene más de 1.400) ni la autoría.

## Por qué importa
El puerto es infraestructura crítica europea. Un directorio con nombre, cargo y contacto de quienes operan el puerto facilita el phishing, el fraude por voz y la ingeniería social contra la cadena de socios.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso a sistema con datos de empleados | Comunicado de la autoridad | Media |
| Phishing dirigido a partir del directorio | Inferencia a partir de los datos expuestos | Media |
| Alcance a datos de clientes | Negado por la autoridad, sin detalle técnico | Por confirmar |

## Qué hacer esta semana
1. Mapear qué sistemas guardan el directorio de empleados y a quién más se puede alcanzar desde ellos — seguridad y RR. HH.
2. Avisar a socios y proveedores sobre posibles contactos fraudulentos en nombre de la empresa — comunicación y compras.
3. Señal de que funcionó: la empresa puede probar, con logs e inventario, qué datos no alcanzó el intruso.

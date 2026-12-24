---
title: "Trellix HX: un zero-day da control de la consola de seguridad sin login"
description: "Se corrigieron tres fallas críticas; el fabricante confirma explotación, pero no dice cuál de ellas se usó."
pubDate: 2026-12-24T08:32:38-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/critical-trellix-vulnerabilities-linked-to-zero-day-attacks/"
cover: "https://covers.duarte.top/covers/20261223-trellix-hx-zero-day-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["zero-day", "perimetro", "endpoint", "trellix", "cve"]
---

**En una línea:** la consola de seguridad tiene acceso amplio y debe tratarse como activo crítico, no solo como herramienta de defensa.

## Qué ocurrió
Trellix corrigió tres fallas críticas en HX, plataforma de seguridad de endpoints usada para monitorear máquinas e investigar incidentes. La empresa confirmó el 5 de diciembre de 2026 la explotación de un zero-day, tras reportes de un pequeño número de clientes. Según Trellix, la falla puede explotarse de forma remota, sin autenticación, para tomar el control de appliances HX accesibles desde internet.

La primera corrección salió el 7 de diciembre, la actualización automática comenzó el día 12 y el comunicado se publicó el día 14. Las fallas son CVE-2026-13403 (CVSS 4.0 de 10,0, ejecución de comandos sin login), CVE-2026-107105 (9,2, carga de archivos arbitrarios) y CVE-2026-107101 (9,2, exposición de información protegida). Trellix no informó cuál fue explotada. El NCSC de los Países Bajos indicó explotación de más de una, y ENISA listó las tres como explotadas. Según SecurityWeek, aún no estaban en el KEV de CISA.

## Por qué importa
La consola HX se comunica con los agentes instalados en los endpoints de la empresa. Un invasor con ese control gana una posición privilegiada. Los appliances desconectados o sin acceso a la actualización automática pueden seguir vulnerables, y el parche no elimina a quien ya entró.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Toma del appliance sin login | Trellix confirma zero-day explotado | Crítica |
| HX expuesto a internet | Condición descrita por Trellix | Alta |
| Compromiso anterior al parche | Explotación confirmada antes de la corrección | Alta |

## Qué hacer esta semana
1. Confirmar en cada appliance HX, incluido HX-DMZ, la versión del paquete de corrección, sin suponer que la actualización automática llegó — responsable: operaciones de seguridad.
2. Pedir los indicadores de compromiso a Trellix y verificar los appliances que estaban expuestos a internet; si hay señales, cambiar claves y reinstalar los agentes — responsable: respuesta a incidentes.
3. Señal de que funcionó: ninguna consola HX responde directamente a internet, y todas tienen corrección y verificación registradas.

---
title: "PaperCut avisa de ataques antes de la corrección y pide sacar los servidores de internet"
description: "Ya hay explotación en servidores NG/MF expuestos; las versiones corregidas salen el 28 de diciembre, a las 20:00 de Brasilia."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "PaperCut"
sourceUrl: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
cover: "https://covers.duarte.top/covers/20261224-post-359-1218.jpg"
tipo: vulnerabilidades
pais: global
tags: ["zero-day", "impressao", "edge"]
---

**En una línea:** el ataque ya existe, la corrección tiene hora fijada y, hasta entonces, la defensa principal es bloquear el acceso desde internet.

## Qué ocurrió
PaperCut, empresa de software de gestión de impresión, avisó que servidores PaperCut NG y MF accesibles desde internet están siendo explotados en ataques dirigidos. La empresa habla de ataques complejos, de varias etapas, generados con IA, y dice haber sido informada por grupos de inteligencia y por el laboratorio de investigación en seguridad de Anthropic.

Las versiones 26.0.8 y 25.0.15 salen el 28 de diciembre, a las 23:00 UTC (20:00 de Brasilia). El aviso vale también para quienes actualizaron tras el boletín del 10 de diciembre. Según BleepingComputer, las correcciones no se llevarán a la versión 24 ni a las anteriores.

El fabricante aún no publicó CVE, puntuación ni detalles técnicos de las fallas.

## Por qué importa
PaperCut considera probable que el ataque se haya programado para esta época, de equipos reducidos. Y recuerda que las correcciones vienen siendo analizadas y convertidas en ataque por robots en 24 a 48 horas.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Servidor NG/MF expuesto a internet | Explotación dirigida confirmada por el fabricante | Crítica |
| Período sin corrección | Hasta el 28 de diciembre, 20:00 de Brasilia | Alta |
| Versión 24 o anterior | Sin corrección prevista, según BleepingComputer | Alta |

## Qué hacer esta semana
1. Bloquear hoy las conexiones de internet hacia el servidor, incluso por proxy inverso — Redes.
2. Buscar señales de intrusión: administradores desconocidos, plugins extraños en `server/lib-ext`, `server.log` ausente o cortado, reinicios sin explicación — Seguridad.
3. Reservar ventana y responsable para la noche del 28 de diciembre — TI.
4. Señal de que funcionó: el servidor no responde desde fuera de la red y la versión corregida está instalada en hasta 24 horas tras la publicación.

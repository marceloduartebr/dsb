---
title: "PaperCut corrige fallas ya usadas en ataques y recomienda sacar los servidores de internet"
description: "Servidores NG/MF expuestos fueron blanco de ataques dirigidos; las versiones 26.0.8 y 25.0.15 ya están disponibles y deben instalarse cuanto antes."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "PaperCut"
sourceUrl: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
cover: "https://covers.duarte.top/covers/20261224-post-359-1218.jpg"
tipo: vulnerabilidades
pais: global
tags: ["zero-day", "impressao", "edge"]
---

**En una línea:** el ataque ya existe, la corrección salió y, hasta instalarla, la defensa principal es mantener bloqueado el acceso desde internet.

**Actualización (29/12/2026):** las versiones corregidas 26.0.8 y 25.0.15 ya están disponibles. El [boletín de PaperCut](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/) enumera siete CVE, dos con puntuación 9,2 (CVE-2026-160619 y CVE-2026-160620), y confirma que la combinación de varias fallas permite ejecutar código de forma remota en el servidor. Los ataques conocidos son pocos y apuntaron a servidores expuestos a internet. No hay corrección para la versión 24 ni las anteriores: en esos casos, la indicación es migrar a la 26.0.8.

## Qué ocurrió
El 24 de diciembre, PaperCut, empresa de software de gestión de impresión, avisó que servidores PaperCut NG y MF accesibles desde internet están siendo explotados en ataques dirigidos. La empresa habla de ataques complejos, de varias etapas, generados con IA, y dice haber sido informada por grupos de inteligencia y por el laboratorio de investigación en seguridad de Anthropic.

El lanzamiento de las versiones 26.0.8 y 25.0.15 se fijó para el 28 de diciembre, a las 23:00 UTC (20:00 de Brasilia), y ya están disponibles. Quienes actualizaron tras el boletín del 10 de diciembre deben actualizar de nuevo. La versión 24 y las anteriores no tienen corrección.

El boletín incluye CVE, puntuación e indicadores de compromiso. Según el fabricante, los ataques encadenaron hasta cuatro vulnerabilidades.

## Por qué importa
PaperCut considera probable que el ataque se haya programado para esta época, de equipos reducidos. Y recuerda que las correcciones vienen siendo analizadas y convertidas en ataque por robots en 24 a 48 horas.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Servidor NG/MF expuesto a internet | Explotación dirigida confirmada por el fabricante | Crítica |
| Servidor aún sin la actualización | Correcciones públicas, que pueden analizarse para crear nuevos ataques | Alta |
| Versión 24 o anterior | Sin corrección, según el fabricante; hay que migrar a la 26.0.8 | Alta |

## Qué hacer esta semana
1. Mantener bloqueadas las conexiones de internet hacia el servidor, incluso por proxy inverso, hasta actualizar y verificar señales de intrusión — Redes.
2. Buscar señales de intrusión: administradores desconocidos, plugins extraños en `server/lib-ext`, `server.log` ausente o cortado, reinicios sin explicación — Seguridad.
3. Leer la lista de verificación de la actualización e instalar ya la 26.0.8 o la 25.0.15, con el servidor de aplicación y los Site Servers juntos — TI.
4. Señal de que funcionó: el servidor no responde desde fuera de la red y la página About muestra la versión corregida.

---
title: "Cacti 4HTTP2ROOT: RCE sin login en el servidor de monitoreo"
description: "Cuatro solicitudes vía cuenta guest llegan a ejecutar comandos en el servidor que guarda credenciales de la red."
pubDate: 2026-12-01T08:35:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/11/unpatched-cacti-zero-day-enables-rce-in.html"
cover: "https://covers.duarte.top/covers/20261129-cacti-4http2root-vulnerabilidade-1909.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "cacti", "rce", "monitoramento", "patch"]
---

**En una línea:** el servidor de monitoreo guarda credenciales de casi toda la red y rara vez entra en el inventario de datos sensibles.

## Qué ocurrió
Según The Hacker News, la cadena 4HTTP2ROOT/4HTTP2SHELL permite la ejecución remota de código sin autenticación en Cacti 1.2.31 cuando la cuenta guest está habilitada (desactivada por defecto desde la 0.8.7). El ataque escribe texto en una configuración numérica, lo convierte en una inyección SQL de segundo orden y hace que el poller ejecute un comando guardado en la base de datos. Todavía no hay CVE. El equipo de Cacti integró correcciones en las ramas 1.2.31, 1.2.x y develop, y la versión 1.2.32 debe traer el fix oficial.

## Por qué importa
Cacti guarda credenciales y datos de conexión de routers, switches y servidores. Comprometerlo da visibilidad de la red y permite suprimir alertas.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
|---|---|---|
| RCE preautenticación vía guest | PoC público, The Hacker News | Alta |
| Credenciales de red en Cacti | Advisory de watchTowr | Alta |
| Precondición: guest habilitado | Desactivado por defecto | Media |

## Qué hacer esta semana
1. Verificar si la cuenta guest está activa en alguna instancia de Cacti y desactivarla — operaciones de red.
2. Aplicar los commits de corrección o la 1.2.32 cuando salga, y restringir el acceso a la interfaz web — infraestructura.
3. Señal de que funcionó: ninguna instancia con guest activo ni interfaz expuesta fuera de la red de gestión.

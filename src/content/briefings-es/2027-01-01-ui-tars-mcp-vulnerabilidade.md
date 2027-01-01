---
title: "UI-TARS: los servidores MCP del agente de IA de ByteDance aceptan comandos sin contraseña y ya son atacados"
description: "La falla, con CVSS 10, se corrigió en GitHub en julio, pero los paquetes de npm solo recibieron una nueva versión el 30 de diciembre."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "Cloud Security Alliance"
sourceUrl: "https://labs.cloudsecurityalliance.org/research/csa-research-note-ui-tars-mcp-server-cve-2026-81735-npm-unpa/"
cover: "https://covers.duarte.top/covers/20261231-ui-tars-mcp-vulnerabilidade-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["inteligencia-artificial", "mcp", "cve", "supply-chain", "shadow-ai"]
---

**En una línea:** la corrección existía desde julio, pero no llegaba a quien instalaba el paquete, y el número de versión no delataba el problema.

## Qué ocurrió

La CVE-2026-81735 (CVSS 10) afecta a servidores MCP distribuidos con UI-TARS-desktop, proyecto abierto de agente de IA de ByteDance. En modo HTTP, la biblioteca `mcp-http-server` escuchaba en todas las interfaces de red y no exigía autenticación. Quien alcanzara el puerto podía ejecutar comandos con los privilegios del usuario que inició el servidor.

Cronología, según la Cloud Security Alliance (CSA) y el registro de npm:

- **24/06/2025:** la escucha predeterminada cambia de local a todas las interfaces; la ayuda del programa sigue diciendo que es local.
- **01/07/2026:** la corrección entra en GitHub, sin nueva versión en npm.
- **27/08/2026:** se publica la CVE.
- **09/11/2026:** el repositorio se archiva.
- **26/12/2026:** VulnCheck incluye la falla en su lista de vulnerabilidades explotadas, tras intentos contra sus servidores señuelo.
- **30/12/2026:** npm pasa a listar `mcp-http-server` 1.2.5 y los servidores `@agent-infra` 1.2.30, con escucha predeterminada en 127.0.0.1.

La nota de la CSA, también del 30 de diciembre, aún describe la corrección como ausente de npm. Las nuevas versiones aparecen en el registro en la misma fecha.

Están afectadas las versiones 1.2.0 a 1.2.4 de `mcp-http-server` y 1.2.0 a 1.2.29 de los servidores de comandos, archivos y navegador. La CSA observa que la evidencia de explotación viene de una única fuente y que no hay víctimas divulgadas. La falla no constaba en el catálogo KEV de la CISA en la versión del 29 de diciembre.

Una segunda debilidad, de DNS rebinding, fue reportada en el código ya corregido: una página web podría enviar comandos a un servidor que escucha solo en la máquina local.

## Por qué importa

Los servidores MCP dan al agente acceso a comandos, archivos y navegador. En una máquina de desarrollo, eso suele incluir código fuente, claves SSH y credenciales de nube.

El código corregido y el paquete vulnerable tenían el mismo número de versión, 1.2.4. Un inventario basado solo en la versión no distinguía uno del otro.

La mayoría de los clientes MCP usa el modo stdio, que no abre un puerto de red y no se ve afectado por esta falla. El riesgo se concentra en quienes iniciaron los servidores en HTTP, y esa proporción no se conoce.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ejecución de comandos sin contraseña | CVE-2026-81735, CVSS 10; intentos en servidores señuelo | Crítica |
| Corrección fuera del canal de instalación | Julio en GitHub, 30/12 en npm | Alta |
| DNS rebinding | Reportado en el código corregido; sin CVE pública | Alta |
| Proyecto archivado | Repositorio de solo lectura desde el 09/11 | Alta |

## Qué hacer esta semana

1. Buscar `mcp-http-server` y `@agent-infra/mcp-server-*` en máquinas, contenedores, CI y en la caché de npx — Ingeniería y Seguridad.
2. Pasar los servidores a stdio o eliminarlos; la nueva versión reduce la exposición, pero no añade contraseña de forma predeterminada — Responsables de las herramientas.
3. Tratar como comprometida la máquina cuyo servidor quedó accesible por la red y cambiar claves SSH, tokens y credenciales de nube — Respuesta a incidentes.
4. Crear un inventario de agentes de IA y servidores MCP, con responsable y datos alcanzados — Gobernanza de IA.
5. Señal de que funcionó: ningún puerto de servidor MCP responde en la red sin autenticación.

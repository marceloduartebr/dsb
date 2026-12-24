---
title: "CatDV: un zero-day crea un administrador sin login y entra en el KEV"
description: "Actualizar a la 10.8.1 cierra la falla, pero no responde si alguien ya creó una cuenta."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "Quantum (boletim de segurança)"
sourceUrl: "https://www.quantum.com/en/service-support/security-bulletins/december-2026-zero-day-catdv-vulnerability"
cover: "https://covers.duarte.top/covers/20261224-post-354-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "zero-day", "catdv"]
---

**En una línea:** corregir la falla y verificar si ya fue usada son dos tareas distintas.

## Qué ocurrió
Quantum informó que vulnerabilidades hasta entonces desconocidas en CatDV Server fueron explotadas en un incidente confirmado, en un cliente con la versión 10.8.0. Los atacantes crearon cuentas de administrador no autorizadas, entraron en la aplicación y usaron la función de informes para escribir archivos en el servidor. La empresa dice no tener evidencia confirmada de eliminación o corrupción de datos.

Son dos fallas. La CVE-2026-156441 (CVSS 9,1) permite la creación de cuentas por un atacante remoto sin login. La CVE-2026-156442 (CVSS 7,7) es una inyección de SQL que exige un usuario autenticado con privilegios altos. Las dos afectan a versiones anteriores a la 10.8.1, que trae la corrección.

El 23 de diciembre de 2026, CISA incluyó ambas en el catálogo de vulnerabilidades explotadas (KEV), con plazo hasta el 26 de diciembre para las agencias federales civiles de EE. UU.

## Por qué importa
CatDV organiza acervos de video y otros archivos multimedia. Según Quantum, la explotación puede dar acceso a credenciales disponibles en el servidor, ejecución de comandos y alteración de datos y configuraciones.

La explotación conocida se limita a un cliente. Aun así, la falla no pide contraseña ni acción de un usuario, y el plazo de CISA cae el día siguiente a Navidad, con equipos reducidos.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Creación de administrador sin login (CVE-2026-156441) | Boletín de Quantum y KEV; CVSS 9,1 | Crítica |
| Inyección de SQL con usuario privilegiado (CVE-2026-156442) | KEV; CVSS 7,7 | Alta |
| Escritura de archivos por la función de informes | Boletín de Quantum | Alta |

## Qué hacer esta semana
1. Actualizar CatDV Server a la 10.8.1 o retirarlo de servicio hasta lograrlo, y bloquear el acceso directo desde internet — responsable: infraestructura.
2. Revisar cuentas de administrador, logs y ejecutables inesperados, y cambiar las credenciales accesibles al servidor si hay señales de intrusión — responsable: respuesta a incidentes.
3. Señal de que funcionó: toda cuenta de administrador tiene dueño y fecha de creación conocidos, y ningún servidor CatDV responde directamente en internet.

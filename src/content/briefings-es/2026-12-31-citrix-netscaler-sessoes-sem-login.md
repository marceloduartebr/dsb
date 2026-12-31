---
title: "Citrix NetScaler: 94 sesiones sin iniciar sesión en ocho segundos, con una falla corregida en agosto"
description: "Una carpeta que un invasor dejó abierta muestra un escaneo en 69 países; terceros ya descargaron la lista de equipos vulnerables."
pubDate: 2026-12-31T17:03:21-03:00
sourceName: "SOCRadar"
sourceUrl: "https://socradar.io/blog/cve-2026-19490-netscaler-mass-exploitation/"
cover: "https://covers.duarte.top/covers/20261230-citrix-netscaler-sessoes-sem-login-1726.jpg"
tipo: vulnerabilidades
pais: global
tags: ["citrix", "netscaler", "perimetro", "kev"]
---

**En una línea:** actualizar el NetScaler cierra la falla, pero no termina las sesiones que ya se abrieron a través de ella.

## Qué ocurrió

SOCRadar publicó el 29 de diciembre de 2026 el análisis de una carpeta de trabajo que un invasor dejó expuesta en internet. Los archivos muestran que, el día 24, verificó 9.337 direcciones de Citrix NetScaler en 69 países. Encontró 98 vulnerables a la CVE-2026-19490 y, en una ejecución de ocho segundos, obtuvo una sesión válida en 94.

La falla permite eludir la autenticación y tiene CVSS 9,3 en la puntuación del fabricante (9,8 en el NVD). Citrix publicó la corrección el 19 de agosto, y la CISA incluyó la CVE en el catálogo KEV el 9 de septiembre.

El invasor intentó además obtener el control total de seis equipos con otra falla, la CVE-2026-88771. Los scripts tenían un error de sintaxis, y no hay registro de respuesta de los objetivos. SOCRadar recomienda un análisis forense de todos modos.

Las cifras provienen de los archivos del invasor y no fueron confirmadas por las víctimas. El material no muestra robo de datos. La autoría es desconocida, y la empresa atribuye confianza media a la hipótesis del uso de un agente de IA en parte del trabajo.

## Por qué importa

La carpeta contenía la lista de los equipos vulnerables, descargada por al menos 34 direcciones IP. Quien estaba sin la corrección el 24 de diciembre debe suponer que otros grupos lo saben.

El NetScaler suele ser la entrada a aplicaciones internas. Una sesión aceptada como legítima no genera una alerta de contraseña incorrecta, y el alcance depende de lo que el equipo autoriza por defecto.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| NetScaler sin la corrección de agosto | 94 sesiones obtenidas en 98 equipos vulnerables, según SOCRadar; en el KEV desde el 9/9 | Crítica |
| Sesiones abiertas antes de la actualización | La corrección no las invalida | Alta |
| Lista de objetivos en circulación | Descargada por al menos 34 direcciones IP | Alta |
| Control total del equipo | Intentado en seis equipos, sin confirmación de éxito | Por verificar |

## Qué hacer esta semana

1. Actualizar a 14.1-73.64, 13.1-64.43 o posterior; las versiones 12.1 y 13.0 no tienen corrección y deben reemplazarse — infraestructura.
2. Terminar todas las sesiones activas después de la actualización y confirmar que la autorización por defecto está en DENY — redes e identidad.
3. Buscar, desde el 24 de diciembre, accesos a `/cgi/samlauth` con RelayState que empiece por `Y3R4P`, sesiones `anonymous` y reinicios sin explicación — operaciones de seguridad.
4. Si hay indicios de intrusión, preservar la imagen del equipo antes de reconstruirlo y cambiar credenciales, claves y certificados — respuesta a incidentes.
5. Señal de que funcionó: cada NetScaler tiene registro de la versión, de la fecha de cierre de las sesiones y del resultado de la búsqueda de indicios.

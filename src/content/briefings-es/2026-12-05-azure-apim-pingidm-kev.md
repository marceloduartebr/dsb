---
title: "Azure API Management Classic y PingIDM: tres fallas explotadas entran al KEV, y la corrección de Microsoft no invalida secretos ya expuestos"
description: "CVE-2026-139934 permite operaciones administrativas sin inicio de sesión; cambiar credenciales es parte de la corrección."
pubDate: 2026-12-05T08:35:00-03:00
sourceName: "CISA"
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261205-azure-apim-pingidm-kev-0803.jpg"
tipo: vulnerabilidades
pais: global
tags: ["kev", "cve", "apis", "identidade", "segredos"]
---

**En una línea:** aplicar la corrección no basta cuando la falla daba acceso a secretos; hay que saber cuáles estaban allí y cambiarlos.

## Qué ocurrió
El 4 de diciembre de 2026, la CISA agregó al catálogo KEV tres vulnerabilidades con explotación activa:

- **CVE-2026-139934**, Microsoft Azure API Management (autorización incorrecta). Según Atlabyte, puntuación CVSS 9,8: un atacante remoto sin autenticación envía solicitudes falsificadas a instancias del nivel Classic y ejecuta operaciones administrativas, incluida la gestión de secretos. Los niveles v2 y Consumption no se ven afectados. Microsoft corrigió el servicio el 19 de noviembre y advirtió que la corrección no invalida credenciales expuestas antes; recomienda cambiar las credenciales y secretos guardados en APIM y los secretos de Azure Key Vault referenciados por él. La NSM, autoridad de seguridad de Noruega, informó el uso de la falla contra empresas de energía poco más de una semana antes de su inclusión en el KEV.
- **CVE-2026-80325**, Ping Identity PingIDM (permiso incorrecto para recurso crítico): un usuario autenticado ejecuta scripts arbitrarios en el servidor mediante la validación de objetos de política. Puntuación 9,3 según Atlabyte.
- **CVE-2026-80326**, Ping Identity PingIDM (preservación indebida de permisos): un usuario de menor privilegio elude controles de acceso por campo al copiar objetos gestionados. Puntuación 9,3 según Atlabyte (otras fuentes citan 8,8).

El plazo para las agencias civiles federales de EE. UU. es el 7 de diciembre de 2026. Ni la CISA ni Ping Identity publicaron indicadores de compromiso.

## Por qué importa
Los gateways de API y las plataformas de identidad concentran credenciales de sistemas de backend y de socios. Cuando la falla expone secretos, la superficie de riesgo sigue abierta después del parche hasta que cada credencial se cambie.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Operaciones administrativas sin inicio de sesión en APIM Classic | KEV de la CISA; informe de la NSM sobre el sector energético | Crítica |
| Ejecución de scripts en PingIDM por usuario autenticado | KEV de la CISA | Alta |
| Escalada por evasión del control por campo en PingIDM | KEV de la CISA | Alta |

## Qué hacer esta semana
1. Identificar instancias de APIM en el nivel Classic y listar todos los secretos, named values y referencias a Key Vault — responsable: equipo de plataforma/nube.
2. Cambiar esas credenciales y revisar los registros de operaciones administrativas desde antes del 19 de noviembre; actualizar PingIDM a la versión corregida de Ping Identity — responsable: seguridad e IAM.
3. Señal de que funcionó: cada secreto listado tiene fecha de rotación posterior a la corrección y ningún uso desde un origen desconocido.

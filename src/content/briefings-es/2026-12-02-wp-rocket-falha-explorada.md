---
title: "WP Rocket: falla CVSS 9,8 explotada sin login y una actualización que no limpia el servidor"
description: "Campañas automatizadas explotan desde el 25 de noviembre la CVE-2026-125812 en WP Rocket, y la corrección no elimina archivos ya plantados."
pubDate: 2026-12-02T08:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-wordpress-wp-rocket-flaw-to-breach-sites/"
cover: "https://covers.duarte.top/covers/20261130-wp-rocket-falha-explorada-1715.jpg"
tipo: vulnerabilidades
pais: global
tags: ["wordpress", "wp-rocket", "rce", "cve-2026-125812", "exploracao-ativa"]
---

**En una línea:** quien actualice WP Rocket recién ahora cierra la falla, pero puede seguir con código del atacante ejecutándose en el servidor.

## Qué ocurrió
La CVE-2026-125812 afecta a WP Rocket, plugin de caché de WP Media usado en más de 5,6 millones de sitios, en todas las versiones anteriores a la 3.24.2. Una validación insuficiente en un endpoint público permite que un atacante sin autenticación escriba y ejecute código PHP descargado de una fuente externa. La explotación exige que la opción "LazyLoad for CSS background images" o "Host Fonts Locally" esté activa; ninguna de las dos viene encendida por defecto. WP Media publicó la corrección el 19 de noviembre de 2026. Patchstack, que es la CNA de la falla, le asigna CVSS 9,8, nota que consta en el registro del NVD, y la marca como explotada.

Según Patchstack, los primeros intentos manuales comenzaron el 25 de noviembre, a las 15:27 UTC, y las campañas automatizadas al día siguiente. La plataforma de la empresa bloqueó más de 25 mil solicitudes maliciosas de varios atacantes, con cargas alojadas en IPs directas, nombres nip.io, túneles trycloudflare.com y, probablemente, otros sitios WordPress comprometidos. No se divulgó el número de sitios invadidos. Hasta el 30 de noviembre la falla no figuraba en el catálogo KEV de la CISA; el EPSS era de 1,3%.

## Por qué importa
El sitio institucional suele quedar fuera del inventario de datos, pero recibe formularios de contacto, inscripciones a eventos, currículums y leads, muchas veces guardados en la base del propio WordPress o enviados al CRM mediante integración con clave de API. La ejecución remota de código en ese servidor da acceso a esos registros y a esas credenciales. Y como la actualización no elimina archivos plantados antes, quien solo aplicó el parche puede seguir comprometido sin saberlo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| RCE sin autenticación vía endpoint público de WP Rocket < 3.24.2 | Advisory de Patchstack, CVSS 9,8 en el NVD | Crítica |
| Explotación activa masiva | Más de 25 mil solicitudes bloqueadas por Patchstack desde el 26/11 | Alta |
| Persistencia tras la actualización | WP Media y Patchstack advierten que actualizar no elimina archivos ya escritos | Alta |
| Datos de formularios y claves de integración en el servidor | Inferencia a partir de la función típica del sitio; no hay filtración confirmada | Media |

## Qué hacer esta semana
1. Actualizar WP Rocket a la 3.24.2 o posterior en todos los sitios; donde no sea posible, desactivar las dos opciones afectadas y bloquear las IPs publicadas por Patchstack — responsable: equipo web/marketing con infraestructura.
2. Revisar logs desde el 25 de noviembre en busca de solicitudes sospechosas al endpoint y de conexiones salientes inusuales, buscar archivos PHP nuevos y cambiar claves de API y contraseñas de base de datos usadas por el sitio — responsable: seguridad/SOC.
3. Señal de que funcionó: inventario actualizado de qué datos personales recoge cada sitio, dónde se guardan y a qué sistemas van, con retención definida — responsable: DPO con el equipo web.

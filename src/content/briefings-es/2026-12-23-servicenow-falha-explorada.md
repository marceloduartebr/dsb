---
title: "ServiceNow: una falla 9,3 fue explotada antes de la corrección y no requiere login"
description: "La CVE-2026-138442 permite ejecutar código en la instancia; quien la aloja por cuenta propia debe aplicar la actualización."
pubDate: 2026-12-23T08:32:12-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/critical-servicenow-ai-platform-bug.html"
cover: "https://covers.duarte.top/covers/20261222-servicenow-falha-explorada-0735.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "servicenow", "saas", "itsm"]
---

**En una línea:** la instancia alojada ya fue corregida, pero la corrección no dice a qué se accedió antes de ella.

## Qué ocurrió
ServiceNow publicó el 17 de diciembre de 2026 la CVE-2026-138442, una falla en ServiceNow AI Platform que permite a un usuario sin login escapar de la sandbox de scripts y ejecutar código en la instancia. La propia empresa, como CNA, asigna un CVSS 4.0 de 9,3 (crítica).

En el registro de la CVE, ServiceNow afirma que detectó "explotación limitada" antes de la corrección y que avisó directamente a los clientes identificados como afectados. No informó cuántos fueron, cuándo comenzaron los ataques ni quién los realizó. Las instancias alojadas por ServiceNow recibieron la actualización; los socios y clientes con instalación propia deben aplicarla. Hay correcciones para las versiones Yokohama, Zurich, Australia y Brazil, detalladas en el aviso KB3241765.

En la versión del 18 de diciembre, consultada para esta nota, el catálogo KEV de la CISA no incluía la falla. El EPSS del 21 de diciembre era del 1,58 %, cifra que convive con la explotación ya admitida por el fabricante.

## Por qué importa
Las plataformas de ITSM concentran tickets con adjuntos, datos de empleados, inventario de activos e integraciones con otros sistemas. Mucho de eso entra como texto libre, sin clasificación. Actualizar cierra la falla; dimensionar el impacto exige saber qué datos sensibles había en la instancia y qué credenciales de integración guardaba.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ejecución de código sin login | CVE-2026-138442, CVSS 9,3 (ServiceNow) | Crítica |
| Explotación anterior a la corrección | Registro de la CVE, texto de ServiceNow | Crítica |
| Instalaciones propias sin actualizar | La corrección depende del cliente o del socio | Alta |

## Qué hacer esta semana
1. Confirmar la versión de cada instancia, incluidas las de prueba, y aplicar la corrección del KB3241765 en las instalaciones propias. Responsable: equipo de la plataforma.
2. Verificar si llegó un aviso directo de ServiceNow y revisar logs, cuentas nuevas y credenciales de integración. Responsable: SOC.
3. Señal de que funcionó: todas las instancias en una versión corregida y una lista de los datos sensibles presentes en tickets y adjuntos.

---
title: "F5 BIG-IP APM: falla sin login explotada entra en el KEV con un plazo de tres días"
description: "La CVE-2026-145717 da ejecución de código en el gateway de acceso remoto, y el parche no dice qué ya fue alcanzado."
pubDate: 2026-12-11T08:38:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html"
cover: "https://covers.duarte.top/covers/20261210-f5-big-ip-apm-kev-1449.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "kev", "f5", "acesso-remoto"]
---

**En una línea:** el gateway de acceso remoto se volvió blanco, y corregir no responde qué estaba a su alcance.

## Qué ocurrió
F5 confirmó la explotación de la CVE-2026-145717 (CVSS v3 9,8; v4 9,3) en BIG-IP APM. Según The Hacker News, un atacante remoto sin autenticación puede hacer que el Traffic Management Microkernel (TMM) ejecute código cuando el APM está aprovisionado y hay un perfil de VDI configurado. Hay hotfixes para 21.1.0, 17.5.0 a 17.5.1 y 17.1.0 a 17.1.3 (aviso K000163963).

La CISA incluyó la falla en el catálogo KEV el 9 de diciembre, con plazo hasta el 12 de diciembre para los organismos federales. En la misma fecha entró la CVE-2026-144435 (CVSS v3 6,5), en F5 AI Guardrails y AI Red Team, que exige acceso administrativo y una configuración no estándar; plazo hasta el 23 de diciembre. F5 no detalló actores ni escala.

## Por qué importa
El APM está en el borde e intermedia VPN y VDI. Un appliance comprometido ve sesiones y credenciales y alcanza los sistemas internos que abren los usuarios. Después del parche, el tamaño del incidente depende de saber qué era alcanzable.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| RCE sin login en BIG-IP APM con perfil VDI | CVE-2026-145717, KEV 9/12, CVSS 9,8 | Crítica |
| Acceso a servicios de la red local mediante AI Guardrails | CVE-2026-144435, KEV 9/12, configuración no estándar | Media |
| Movimiento lateral desde el gateway | Inferencia del papel del APM; sin detalle de F5 | Alta |

## Qué hacer esta semana
1. Aplicar el hotfix en todo BIG-IP con APM y perfil VDI y revisar los registros del TMM desde inicios de diciembre — responsable: redes/seguridad perimetral.
2. Listar las bases y carpetas compartidas alcanzables por las sesiones de VDI y clasificar los datos sensibles en ellas — responsable: seguridad de datos.
3. Señal de que funcionó: inventario de versiones de BIG-IP sin ningún appliance vulnerable y lista de destinos del VDI con responsable definido.

---
title: "Veeam Service Provider Console: fallos corregidos en agosto entran en el KEV y exponen el backup de clientes de MSP"
description: "La CISA confirma la explotación de dos fallos críticos de la consola que los MSP usan para administrar backups, cuatro meses después de la corrección."
pubDate: 2026-12-18T08:31:00-03:00
sourceName: "heise online"
sourceUrl: "https://heise.de/en/news/Attacks-target-22-flaws-in-Cisco-ASA-FortiWeb-Veeam-and-SAP-11563973.html"
cover: "https://covers.duarte.top/covers/20261218-veeam-service-provider-console-kev-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "backup", "msp", "kev", "veeam"]
---

**En una línea:** cuando la consola del proveedor de backup es invadida, el atacante hereda de una vez el acceso a las copias de datos de todos los clientes de ese proveedor.

## Qué ocurrió
El 16 de diciembre de 2026, la CISA añadió al catálogo Known Exploited Vulnerabilities (KEV) dos fallos críticos de Veeam Service Provider Console (VSPC), la consola que usan los proveedores de servicios gestionados (MSP) para administrar el backup de sus clientes:

- **CVE-2026-58073** (CVSS 4.0: 9,5): un atacante sin autenticación puede hacerse pasar por un agente gestionado y obtener sus credenciales.
- **CVE-2026-58072** (CVSS 4.0: 9,0): escritura de archivos arbitrarios en el servidor de gestión mediante path traversal, con posible ejecución de código.

Veeam corrigió ambos fallos en agosto de 2026, en la versión 9.3.0.35057; las versiones 9.2.1.33875 y anteriores de la rama 9 están afectadas y no hay solución alternativa. El Centro Canadiense de Ciberseguridad actualizó su alerta a principios de diciembre para indicar explotación. No se ha divulgado ninguna víctima, grupo ni número de consolas afectadas.

## Por qué importa
La VSPC concentra el acceso a los agentes de backup de varios clientes. Una sola consola comprometida da al atacante credenciales de agentes y, a través de ellas, un camino hacia copias de datos de decenas de empresas. Según un análisis de Field Effect citado por la prensa, los certificados de agentes obtenidos antes de la corrección pueden seguir siendo válidos después, así que aplicar el parche no elimina el riesgo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Suplantación de agente sin inicio de sesión (CVE-2026-58073) | KEV de la CISA, 16/12/2026 | Crítica |
| Escritura de archivos y ejecución de código (CVE-2026-58072) | KEV de la CISA, 16/12/2026 | Crítica |
| Certificados de agentes robados siguen válidos tras el parche | Análisis de Field Effect | Alta |
| Consolas sin actualizar desde agosto | Corrección disponible hace cuatro meses | Alta |

## Qué hacer esta semana
1. Preguntar formalmente al MSP qué versión de VSPC administra sus backups y pedir evidencia de la actualización a 9.3.0.35057 o posterior — gestión de terceros.
2. Pedir al proveedor la reemisión de los certificados de agentes y la revisión de los accesos desde agosto, y mapear qué bases sensibles están en las copias que administra — seguridad de la información y privacidad.
3. Señal de que funcionó: el contrato y el inventario registran el proveedor, la versión de la consola, los certificados renovados y la lista de datos personales presentes en los backups.

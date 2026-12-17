---
title: "vCenter: una falla sin inicio de sesión entra en el KEV y el atacante se lleva la clave SAML en 69 segundos"
description: "La CVE-2026-123903 (CVSS 9,8) da administrador del SSO sin contraseña; el robo de la clave de firma sobrevive al parche."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html"
cover: "https://covers.duarte.top/covers/20261216-vmware-vcenter-falha-explorada-1302.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vmware", "kev", "cve", "sso", "golden-saml"]
---

**En una línea:** corregir vCenter cierra la puerta, pero una clave SAML robada sigue abriendo todas las demás.

## Qué ocurrió
El 15 de diciembre de 2026 la CISA incluyó en el catálogo KEV la CVE-2026-123903 (CVSS 9,8), una falla de autenticación en el servicio de directorio (vmdir) de VMware vCenter Server. Un atacante remoto, sin credenciales y con acceso de red, elude la autenticación y ejecuta operaciones privilegiadas en el directorio, como crear administradores y leer información del SSO. La corrección salió en noviembre de 2026. Las agencias federales civiles de EE. UU. tienen hasta el 18 de diciembre para aplicarla.

Según The Hacker News, con datos de Hive Pro, un atacante asistido por IA explotó la falla cinco días después de la divulgación en un vCenter Server 8.0.0 expuesto a internet en Japón, usando una prueba de concepto pública. En menos de un segundo obtuvo la administración del directorio SSO; en 69 segundos creó un administrador persistente ("Service Monitor") y extrajo más de 1.500 entradas (usuarios, grupos, certificados y claves de licencia), la clave maestra de Kerberos, verificadores de contraseña de 28 cuentas y la clave privada de firma SAML. BleepingComputer informa que la CISA también señala el uso de la falla por grupos de ransomware.

## Por qué importa
La clave de firma SAML permite falsificar autenticaciones válidas (Golden SAML), y el acceso sobrevive al parche y al restablecimiento de contraseñas. Quien actualizó vCenter después de haber estado expuesto debe tratar el entorno como comprometido hasta demostrar lo contrario.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| vCenter expuesto a internet | Explotación cinco días después de la divulgación, PoC pública | Crítica |
| Robo de la clave SAML | Golden SAML persiste tras el parche y el cambio de contraseña | Crítica |
| Administrador persistente | Cuenta "Service Monitor" (svcmon) en el grupo Administrators | Alta |
| Ransomware | La CISA señala el uso por grupos de ransomware | Alta |

## Qué hacer esta semana
1. Aplicar la corrección de noviembre y sacar vCenter de la exposición directa a internet — responsable: infraestructura.
2. Buscar cuentas nuevas en el grupo Administrators del SSO (como svcmon) y, si hubo exposición, rotar la clave de firma SAML y la de Kerberos — responsable: IAM y respuesta a incidentes.
3. Señal de que funcionó: ninguna cuenta administrativa desconocida en el SSO y la lista de aplicaciones y datos que confían en el SSO de vCenter documentada.

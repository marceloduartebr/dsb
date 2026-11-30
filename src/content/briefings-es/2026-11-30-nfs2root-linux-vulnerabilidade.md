---
title: "NFS2ROOT: una falla de 12 años en el nfsd de Linux da root remoto"
description: "CVSS 9.8 sin autenticación en el servidor NFS del kernel, presente desde Linux 3.16."
pubDate: 2026-11-30T08:32:00-03:00
sourceName: "DUPIN Noticias"
sourceUrl: "https://noticias.dupin.com.ar/2026/11/nfs2root-falla-critica-en-el-servidor-nfs-de-linux-permite-acceso-root-remoto"
cover: "https://covers.duarte.top/covers/20261129-nfs2root-linux-vulnerabilidade-1909.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "linux", "nfs", "cve", "patch"]
---

**En una línea:** un servidor NFS olvidado puede ser la puerta de entrada como root a los recursos compartidos más sensibles.

## Qué ocurrió
La CVE-2026-99362 (NFS2ROOT), publicada el 19 de noviembre de 2026, es un desbordamiento de heap en nfsd, el servidor NFS del kernel Linux. Antes de la autenticación, un cliente puede reducir a cero la caché de respuestas de NFSv4.1/4.2 y forzar al kernel a escribir más allá del buffer, hasta lograr ejecución como root. El NVD registra un CVSS 3.1 de 9.8 (fuente secundaria). Según DUPIN Noticias, la falla existe desde Linux 3.16 (2014), fue descubierta por Jérémy Jean, de la ANSSI, y su explotación exige nfsd activo, NFSv4.1 o 4.2 habilitado y acceso al puerto TCP 2049. No figura en el KEV de la CISA al 29 de noviembre.

## Por qué importa
NFS corre en appliances de almacenamiento y servidores de archivos con ciclos de actualización lentos, justamente donde están los recursos compartidos con datos sensibles.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
|---|---|---|
| Desbordamiento de heap previo a la autenticación en nfsd | NVD, CVSS 9.8 | Crítica |
| Appliances de almacenamiento con kernel antiguo | Falla presente desde 3.16 | Alta |
| Explotación activa | No listada en el KEV | Media |

## Qué hacer esta semana
1. Inventariar servidores y appliances con nfsd y NFSv4.1/4.2 activos — infraestructura.
2. Aplicar el kernel corregido o bloquear el puerto 2049 fuera de las redes de confianza — operaciones.
3. Señal de que funcionó: ningún nfsd vulnerable alcanzable desde redes de usuarios.

---
title: "NemesIIS: falla sin login en ASP.NET clásico es atacada horas después del parche"
description: "CVE-2026-142748 tiene CVSS 9,8 y ya suma intentos de explotación contra millones de servidores IIS expuestos."
pubDate: 2026-12-10T08:37:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-draws.html"
cover: "https://covers.duarte.top/covers/20261209-nemesiis-iis-vulnerabilidade-1211.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "microsoft", "iis", "aspnet"]
---

**En una línea:** el alcance de una RCE en una aplicación web es el alcance de los datos que esa aplicación puede leer.

## Qué ocurrió
En el Patch Tuesday de diciembre de 2026, Microsoft corrigió la CVE-2026-142748 (CVSS 9,8), llamada NemesIIS por Searchlight Cyber, que la descubrió. La falla permite ejecución remota de código sin autenticación en ASP.NET clásico sobre .NET Framework, en aplicaciones con compilación en tiempo de ejecución; .NET 5+ y .NET Core no están afectados. En menos de 24 horas, Previdian registró 126 intentos de explotación desde 16 IPs, watchTowr confirmó explotación activa y Defused Cyber vio ataques a honeypots de SharePoint y Exchange. No se ha confirmado ninguna intrusión exitosa. VulnCheck estima al menos 2,2 millones de hosts expuestos con IIS, ASP.NET, Exchange o SharePoint. Advisory: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748

## Por qué importa
El código se ejecuta con los permisos de la aplicación web. En sistemas heredados, esos permisos suelen incluir bases de datos enteras y recursos compartidos de archivos que nadie revisa hace años.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| RCE sin autenticación | CVSS 9,8, advisory de Microsoft | Crítica |
| Explotación en curso | Previdian, watchTowr y Defused Cyber | Alta |
| Superficie expuesta | 2,2 millones de hosts, según VulnCheck | Alta |

## Qué hacer esta semana
1. Aplicar el parche de diciembre en los servidores IIS expuestos y reiniciarlos — responsable: infraestructura.
2. Listar las aplicaciones ASP.NET clásicas en internet y las cuentas de servicio y bases a las que accede cada una — responsable: CISO con los dueños de las aplicaciones.
3. Señal de que funcionó: ninguna aplicación expuesta sin parche y cada cuenta de servicio con acceso solo a los datos que necesita.

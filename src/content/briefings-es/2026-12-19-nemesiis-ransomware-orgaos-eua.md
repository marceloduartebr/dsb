---
title: "NemesIIS se convierte en puerta de entrada al ransomware, y el parche no dice qué salió antes de él"
description: "La CVE-2026-142748 ya instala ransomware y, según registros del atacante, alcanzó a decenas de organismos públicos de EE. UU.; las machine keys robadas sobreviven al parche."
pubDate: 2026-12-19T08:50:00-03:00
sourceName: "The Register"
sourceUrl: "https://www.theregister.com/cyber-crime/2026/12/14/microsofts-nemesiis-nightmare-deepens-as-ransomware-crews-pile-in/5316408"
cover: "https://covers.duarte.top/covers/20261214-nemesiis-ransomware-orgaos-eua-1727.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "microsoft", "iis", "ransomware"]
---

**En una línea:** en una RCE explotada de forma masiva, corregir es solo el comienzo; el trabajo real es saber qué podía leer la aplicación comprometida.

## Qué ocurrió
La CVE-2026-142748 (NemesIIS, CVSS 9,8), una RCE sin autenticación en ASP.NET clásico corregida en el Patch Tuesday de diciembre de 2026, empezó a usarse para ransomware, según The Register (14/12). La Unit 42 registró dos despliegues del ransomware Sorry, uno de ellos en un servidor Exchange sin parche usado como honeypot. SOCRadar, a partir de registros del propio atacante, señaló 64 organismos públicos de EE. UU. aparentemente comprometidos (44 locales, 10 estatales y 10 federales, incluidas unidades de tribunales federales y sistemas de los Departamentos de Energía y del Interior); una actualización elevó el recuento a 92 hosts con webshell en 78 organizaciones, 38 con ejecución como SYSTEM. Estas cifras provienen de los registros del atacante y no se verificaron de forma independiente. Huntress contó 1.579 servidores IIS comprometidos en 1.437 organizaciones hasta el 9 de diciembre. La CISA incluyó la falla en el catálogo KEV. Los atacantes también están robando machine keys de ASP.NET, que permiten recuperar el acceso después del parche.

## Por qué importa
Las aplicaciones ASP.NET clásicas suelen guardar cadenas de conexión y credenciales de base de datos en el web.config. Un intruso con ejecución como SYSTEM lee ese archivo y, a partir de él, los datos a los que llega la aplicación. Un parche sin rotación de claves y credenciales deja la puerta trasera abierta.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| RCE sin login en ASP.NET clásico | CVE-2026-142748, CVSS 9,8, en el KEV | Crítica |
| Ransomware tras la explotación | Unit 42: dos despliegues de Sorry | Alta |
| Persistencia mediante machine keys | Robo de claves observado; el acceso sobrevive al parche | Alta |

## Qué hacer esta semana
1. Corregir todos los servidores IIS con ASP.NET clásico y buscar webshells en los expuestos desde principios de diciembre — responsable: infraestructura.
2. Rotar las machine keys de ASP.NET y las credenciales de base de datos usadas por las aplicaciones afectadas — responsable: equipos de aplicaciones y DBA.
3. Señal de que funcionó: para cada servidor expuesto existe la lista de bases de datos a las que accede y la confirmación de que las credenciales se rotaron.

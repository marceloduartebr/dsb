---
title: "TeamViewer corrige una cadena de fallas CVSS 10 que permite ejecutar código sin iniciar sesión"
description: "Una falla en los clientes Remote, Tensor y ONE da ejecución remota sin credencial ni clic; aún no hay explotación conocida, pero el inventario define la exposición."
pubDate: 2026-12-09T08:35:00-03:00
sourceName: "TeamViewer (boletim TV-2026-1017)"
sourceUrl: "https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/"
cover: "https://covers.duarte.top/covers/20261208-teamviewer-falha-critica-1723.jpg"
tipo: vulnerabilidades
pais: global
tags: ["teamviewer", "acesso-remoto", "cve", "msp", "patch"]
---

**En una línea:** la corrección existe desde el 7 de diciembre; el riesgo ahora está en las instalaciones que nadie recuerda que existen.

## Qué ocurrió
El 7 de diciembre de 2026, TeamViewer publicó el boletín TV-2026-1017, clasificado como crítico, sobre una cadena de vulnerabilidades en los clientes TeamViewer Remote, Tensor y ONE, registrada como CVE-2026-125690. El vector informado por la empresa es CVSS 3.1 10,0 (AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H): explotación por red, sin privilegios y sin interacción del usuario, con posibilidad de ejecución de código en el equipo. La falla llegó por el programa de bug bounty, y los detalles técnicos se divulgarán cuando los usuarios hayan tenido tiempo de actualizar.

Las versiones corregidas incluyen 15.84.7 para Windows, Linux, macOS y Windows ARM (Full Client, Host, Quick Support y Portable), builds específicos para Android e iOS y las líneas heredadas 15.64.12 (Windows 7 y 8), 14.7.48883 y 13.2. Los productos DEX, Frontline y Engage no están afectados. La empresa dice que no hay indicios de explotación hasta la publicación.

## Por qué importa
El acceso remoto es una puerta de entrada clásica para el ransomware y para proveedores de servicios con acceso amplio. Con la publicación futura de los detalles técnicos, la ventana entre el boletín y la explotación tiende a acortarse. La protección del lado del servidor, que solo acepta conexiones de socios que ya se conectaron antes al equipo, según la propia TeamViewer no sustituye la actualización.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ejecución remota sin inicio de sesión en los clientes | Boletín TV-2026-1017, CVSS 10,0 | Crítica |
| Instalaciones olvidadas o fuera de la gestión de parches | Orientación del fabricante de detener el servicio cuando no sea posible actualizar | Alta |
| Socios ya conocidos aún pueden conectarse a versiones vulnerables | Descripción de la mitigación en el servidor | Media |

## Qué hacer esta semana
1. Inventariar todas las instalaciones de TeamViewer, incluidas Quick Support y Portable, y actualizar a la versión corregida — TI y endpoint.
2. Detener el servicio donde no se pueda actualizar y revisar qué proveedores usan TeamViewer para acceder al entorno — seguridad y gestión de terceros.
3. Señal de que funcionó: ninguna versión por debajo de la corregida aparece en el inventario de software y cada máquina con acceso remoto tiene un dueño y una lista de los datos que alcanza.

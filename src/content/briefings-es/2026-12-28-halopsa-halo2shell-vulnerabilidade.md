---
title: "HaloPSA queda fuera de línea en todo el mundo tras un exploit público que no requiere inicio de sesión"
description: "La nube de Halo volvió corregida en menos de ocho horas; los proveedores con servidor propio deben instalar la nueva versión y buscar señales de acceso."
pubDate: 2026-12-28T08:32:56-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/halo-takes-its-entire-hosted-psa.html"
cover: "https://covers.duarte.top/covers/20261228-halopsa-execucao-codigo-0746.jpg"
tipo: vulnerabilidades
pais: global
tags: ["halopsa", "msp", "exploit", "terceiros", "api"]
---

**En una línea:** el sistema de tickets del proveedor de TI puede guardar claves de los clientes, y ahora existe un exploit público contra uno de ellos.

## Qué ocurrió

El investigador Sean Bales publicó el 27 de diciembre Halo2Shell, una cadena de explotación con código funcional contra HaloPSA, plataforma usada por proveedores de servicios gestionados (MSP) y equipos de TI.

La cadena parte del endpoint `/api/tickets`, donde una consulta SQL insegura puede alcanzarse sin iniciar sesión y usarse para crear una aplicación de API con privilegio de administrador. Las etapas siguientes graban archivos y ejecutan código en el servidor. Bales relató haber llegado a privilegios SYSTEM en pruebas con la versión 2.250.112, resultado que depende de la configuración del servidor.

Halo desconectó todas las instancias alojadas a las 22:37 UTC del día 27 (19:37 en Brasilia). A las 6:25 UTC del día 28 (3:25 en Brasilia), informó de que todas estaban corregidas y de vuelta, y de que había puesto a disposición archivos con la nueva versión para clientes con servidor propio. El incidente sigue abierto para investigación y monitoreo.

No hay CVE asignado ni lista oficial de versiones afectadas. Halo dijo no haber encontrado evidencia de invasión en los registros de su firewall de aplicaciones, y Huntress no observó explotación en los entornos que monitorea.

## Por qué importa

HaloPSA puede almacenar credenciales de acceso a los sistemas de los clientes. Un servidor comprometido en el proveedor abre camino a varios entornos al mismo tiempo.

La corrección no elimina el acceso obtenido antes de ella. Según Field Effect, aplicaciones de API no autorizadas, credenciales comprometidas y archivos maliciosos pueden sobrevivir a la actualización.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ejecución de código sin iniciar sesión | Exploit funcional publicado el 27/12 | Crítica |
| Servidor propio sin la nueva versión | La corrección exige instalación manual | Crítica |
| Credenciales de clientes en el sistema de tickets | La plataforma puede almacenarlas | Alta |

## Qué hacer esta semana

1. Instalar la nueva versión en los servidores propios. Hasta entonces, bloquear en el firewall de aplicaciones las solicitudes POST a `/api/tickets` y `/api/kbarticle/vote` o desconectar el servidor. Dueño: operaciones del MSP.
2. Buscar aplicaciones de API desconocidas con perfil de administrador, contraseñas de administrador restablecidas y archivos extraños en las carpetas de adjuntos. No usar el exploit público como prueba, porque restablece una contraseña de administrador. Dueño: seguridad.
3. Preguntar al proveedor de TI si usa HaloPSA, en qué modelo, y qué credenciales de la empresa están allí. Dueño: gestión de proveedores.
4. Señal de que funcionó: versión corregida confirmada, revisión de accesos documentada y credenciales cambiadas donde hubo dudas.

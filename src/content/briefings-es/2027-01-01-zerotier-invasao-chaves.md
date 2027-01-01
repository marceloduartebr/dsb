---
title: "ZeroTier confirma una intrusión y pide a sus clientes que recreen sus redes virtuales"
description: "Un supuesto zero-day dio acceso a sistemas internos; la empresa no puede confirmar si se accedió a las claves de los controladores."
pubDate: 2027-01-01T17:03:52-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/zerotier-discloses-breach-linked-to.html"
cover: "https://covers.duarte.top/covers/20261231-zerotier-invasao-chaves-1743.jpg"
tipo: incidente
pais: us
tags: ["terceiros", "redes", "zero-day", "chaves"]
---

**En una línea:** sin poder confirmar si se accedió a las claves, el proveedor pide que el cliente trate su propia red como expuesta y la recree.

## Qué ocurrió

ZeroTier, proveedor de redes virtuales, confirmó un acceso no autorizado a sus sistemas entre el 18 y el 22/12/2026. La entrada se atribuyó a un supuesto zero-day en la plataforma Legacy Central. No se divulgó la naturaleza del fallo.

El ataque tuvo como objetivo la red interna, bases de datos y datos limitados de facturación, y posiblemente repositorios de código. La empresa dice que cambió todas las credenciales y claves, corrigió el fallo, desplegó servidores nuevos y reforzó la monitorización.

El punto más sensible son las claves de los controladores alojados por ZeroTier. Con ellas, un atacante podría cambiar la configuración de la red de un cliente e incluir dispositivos no autorizados. La empresa dice que no puede confirmar si se accedió a las claves y que no tiene evidencia de que eso haya ocurrido.

Los controladores mantenidos por el propio cliente y el software ZeroTier One no se vieron afectados, según la empresa. No informó cuántos clientes pueden haber sido alcanzados.

## Por qué importa

Una red virtual suele conectar justamente lo que no debería estar en internet: servidores internos, acceso remoto, equipos de campo. Un dispositivo de más en esa red ya está del lado de dentro.

La orientación de recrear las redes traslada al cliente un trabajo que solo es viable para quien sabe qué dispositivos están conectados.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Claves de controladores alojados | Acceso posible; sin confirmación ni evidencia | Alta |
| Sistemas internos y facturación | Acceso no autorizado confirmado; datos de facturación limitados | Media |
| Dispositivos incluidos sin autorización | Escenario descrito por la empresa; los clientes deben auditar | Alta |

## Qué hacer esta semana

1. Averiguar si la empresa o algún proveedor usa ZeroTier con controlador alojado, recrear las redes y migrar los dispositivos — Redes.
2. Rehacer el registro de MFA y revisar administradores, dispositivos y configuraciones desconocidas — Identidad y Seguridad.
3. Señal de que funcionó: cada dispositivo de la red nueva tiene un responsable identificado, y la red antigua fue desactivada.

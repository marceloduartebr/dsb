---
title: "Ivanti desconecta su ITSM tras el acceso a credenciales de clientes"
description: "Secretos guardados en el service desk en la nube se usaron para entrar en el Microsoft 365 de clientes, sin contraseña ni MFA."
pubDate: 2026-12-22T08:32:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/ivanti-takes-cloud-itsm-offline-after.html"
cover: "https://covers.duarte.top/covers/20261221-ivanti-itsm-credenciais-integracao-1741.jpg"
tipo: incidente
pais: global
tags: ["ivanti", "terceiros", "credenciais", "microsoft-365", "identidade"]
---

**En una línea:** la herramienta de tickets guardaba las llaves de otros sistemas, y quien se llevó las llaves no necesitó contraseña de usuario ni MFA.

## Qué ocurrió
Ivanti suspendió el servicio de ITSM en la nube el 21 de diciembre de 2026, a las 03:22 UTC, según la página de estado de la empresa. El comunicado a clientes, citado por The Hacker News, dice que los atacantes accedieron a una base con credenciales que los clientes compartieron con la plataforma y que estas se usaron contra un número limitado de entornos.

Nomios UK, socia de Ivanti, detectó el uso indebido hacia las 01:38 UTC del 20 de diciembre: intentos de inicio de sesión, fallidos y exitosos, en aplicaciones de Microsoft Entra vinculadas al ITSM, seguidos de consultas a Microsoft Graph. La primera actividad sospechosa es del 17 de diciembre.

Ivanti afirma conocer solo a algunos clientes cuyos datos pueden haberse visto afectados. No está establecido si hubo copia de datos ni cómo entró el atacante. La empresa no cree, por ahora, que se trate de una falla de día cero y atribuye la acción a herramientas automatizadas con IA, entre ellas ARTEX, sin publicar evidencias. No hay previsión de restablecimiento.

## Por qué importa
Una integración entra como aplicación, con su propio secreto. Quien tiene un secreto válido se autentica sin usuario y sin segundo factor, y alcanza todo lo que esa aplicación ya podía leer. El tamaño del incidente en cada cliente depende de los permisos que se le concedieron, a veces años atrás.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Secretos de integración accedidos en el proveedor | Comunicado de Ivanti | Crítica |
| Inicio de sesión de aplicación en Microsoft 365 sin MFA | Informe de Nomios UK | Alta |
| Service desk fuera de servicio sin previsión | Página de estado de Ivanti | Alta |

## Qué hacer esta semana
1. Listar y cambiar los secretos, claves de API y cuentas de servicio compartidos con el ITSM, empezando por correo e identidad. Responsable: equipo de identidad.
2. Revisar los inicios de sesión de aplicaciones y la actividad de Microsoft Graph desde el 17 de diciembre, con foco en Mail.ReadWrite, Mail.Send, User.Read.All y Directory.Read.All. Responsable: SOC.
3. Señal de que funcionó: los secretos antiguos fallan en la prueba y cada integración tiene responsable, permiso mínimo y lista de los datos que alcanza.

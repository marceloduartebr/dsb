---
title: "Phishing por código de dispositivo planta equipos falsos en 305 tenants de Entra ID"
description: "Una campaña de noviembre registró 468 dispositivos intrusos y obtuvo tokens que sobreviven al cambio de contraseña, con foco en OneDrive, SharePoint y Exchange."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/device-code-phishing-campaign-plants-rogue-devices-in-305-entra-tenants/"
cover: "https://covers.duarte.top/covers/20261204-entra-device-code-phishing-0727.jpg"
tipo: noticia
pais: global
tags: ["phishing", "microsoft-365", "identidade", "entra-id"]
---

**En una línea:** el MFA funcionó, el atacante entró de todos modos, y el acceso continúa después del restablecimiento de la contraseña.

## Qué ocurrió
Huntress, empresa de detección y respuesta gestionadas, identificó una campaña de phishing por código de dispositivo (device code) activa durante todo noviembre de 2026, según un reportaje de BleepingComputer del 3 de diciembre. Se lleva a la víctima a escribir, en la página legítima de autenticación de Microsoft, un código generado por el atacante. Con los tokens de acceso y de actualización obtenidos, el intruso registra un dispositivo propio en Entra ID y recibe un Primary Refresh Token (PRT), que garantiza un inicio de sesión único persistente.

Las cifras: 468 registros de dispositivos, 326 identidades y 305 organizaciones. En las dos primeras semanas del mes hubo 276 dispositivos en 168 organizaciones, en días hábiles. Los equipos usan el prefijo "MH-" seguido de 16 caracteres hexadecimales e informan el build 10.0.19041.928 de Windows, patrón del kit ROADtools, lo que lleva a Huntress a sospechar del uso de esa herramienta. Algunos nombres de dispositivo se repitieron en hasta 24 organizaciones sin relación entre sí y permanecieron activos hasta 10 días. Las organizaciones afectadas no fueron nombradas.

## Por qué importa
Según Huntress, el objetivo aparente es el robo de datos de OneDrive, SharePoint y Exchange. El PRT sobrevive al cambio de contraseña: sin eliminar el dispositivo intruso de Entra ID, el restablecimiento de la credencial no termina el acceso. La técnica se asocia a operaciones de phishing como servicio como Tycoon2FA, Greatness y Kali365, lo que indica que no depende de un grupo sofisticado.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Código de dispositivo escrito en la página legítima de Microsoft | 326 identidades en 305 organizaciones (Huntress) | Alta |
| Dispositivo intruso registrado en Entra ID con PRT | 468 registros; equipos activos hasta 10 días | Alta |
| Acceso a archivos y correo de Microsoft 365 | Objetivo aparente: OneDrive, SharePoint y Exchange | Alta |

## Qué hacer esta semana
1. Listar los dispositivos registrados en Entra ID en noviembre y diciembre, buscar el prefijo "MH-" y el build 10.0.19041.928, y eliminar los intrusos antes de restablecer credenciales — responsable: equipo de identidad.
2. Bloquear la autenticación por código de dispositivo mediante Acceso Condicional donde no sea necesaria y mapear qué carpetas y buzones alcanzaban las cuentas afectadas — responsable: CISO con el equipo de datos.
3. Señal de que funcionó: ningún registro nuevo de dispositivo sin dueño conocido y un inventario de los datos accesibles por cada cuenta comprometida.

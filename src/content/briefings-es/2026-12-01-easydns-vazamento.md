---
title: "easyDNS confirma una intrusión que se llevó datos de clientes, hashes de correo y claves de AWS guardadas en el panel"
description: "El atacante entró por un sistema de monitoreo interno; los clientes notaron el uso indebido de las claves antes que la empresa."
pubDate: 2026-12-01T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://bleepingcomputer.com/news/security/easydns-data-breach-exposes-customer-personal-info-aws-keys"
cover: "https://covers.duarte.top/covers/20261130-easydns-vazamento-1236.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "terceiros", "aws", "segredos", "dns"]
---

**En una línea:** un proveedor que guarda secretos de sus clientes se convirtió en el atajo hacia la nube de esos clientes.

## Qué ocurrió
El registrador de dominios canadiense easyDNS confirmó que un intruso obtuvo acceso el 25/11/2026 a través de un sistema interno de monitoreo que permitía ejecutar comandos en varios servidores. Ese mismo día, el atacante copió tablas de la base de clientes y leyó claves de API de AWS almacenadas en el panel de control. La empresa detectó el caso el 26/11, tras un inicio de sesión indebido en su cuenta de AWS y reportes de clientes sobre uso indebido de claves (BYOK). Cerca de 550 clientes (aproximadamente 600 claves BYOK y 150 claves de subcuentas) fueron avisados ese día; el 27/11, unos 100 mil usuarios activos fueron notificados.

Los datos expuestos varían por cliente: nombres, correos, direcciones, teléfonos y fax; datos limitados de facturación (últimos cuatro dígitos y vencimiento de la tarjeta, código postal); hashes de contraseña de 28.941 buzones de easyMail en 14.780 dominios (SHA-256 sin sal, según BleepingComputer); un archivo heredado con 6.413 contraseñas SMTP de cuentas inactivas; y claves de AWS y BYOK. Según la empresa, no se llevaron números completos de tarjeta, contraseñas de cuenta ni claves de la API REST de easyDNS. El sistema de monitoreo fue apagado, todas las contraseñas del panel serán restablecidas y se orientó a los clientes a rotar las claves de AWS de inmediato.

## Por qué importa
Las claves de nube guardadas en proveedores quedan fuera del inventario de secretos de la mayoría de las empresas. Cuando el proveedor es invadido, el acceso del atacante no se detiene en él: sigue hacia las cuentas de los clientes. Y el vector aquí fue una herramienta de monitoreo con poder de ejecución, el tipo de sistema que suele tener más privilegios de los que necesita.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Sistema de monitoreo con ejecución de comandos | Confirmado por el CEO de easyDNS | Alta |
| Claves de AWS de clientes legibles en el proveedor | Uso indebido reportado por clientes | Crítica |
| Hashes de contraseña sin sal | Reportado por BleepingComputer | Alta |
| Datos personales y de facturación parciales | Confirmado por la empresa | Media |

## Qué hacer esta semana
1. Listar los proveedores que almacenan claves de nube o tokens de la empresa y rotar las que no tienen alcance mínimo — responsable: equipo de cloud.
2. Revisar herramientas de monitoreo y observabilidad con permiso de ejecución remota — responsable: CISO.
3. Señal de que funcionó: toda clave de nube en un tercero tiene responsable, alcance y fecha de rotación conocidos.

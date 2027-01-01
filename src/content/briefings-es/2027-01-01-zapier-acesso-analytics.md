---
title: "Zapier: un intruso consultó datos de clientes durante casi cuatro meses en una herramienta de análisis"
description: "Las claves escritas directamente en las automatizaciones deben cambiarse, incluidas las de flujos pausados o eliminados."
pubDate: 2027-01-01T17:03:52-03:00
sourceName: "Zapier"
sourceUrl: "https://help.zapier.com/hc/en-us/articles/51564498263181-Security-Bulletin-December-31-2026-Unauthorized-access-to-internal-analytics-tool"
cover: "https://covers.duarte.top/covers/20270101-zapier-acesso-interno-0804.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "credenciais", "saas", "terceiros"]
---

**En una línea:** la copia de los datos usada para análisis interno guardaba claves de clientes, y eliminar la automatización no eliminó el riesgo.

## Qué ocurrió

En un boletín publicado el 31/12/2026, Zapier informó de que un tercero no autorizado usó la cuenta de un integrante del equipo para entrar en Looker, su herramienta interna de análisis. Con los permisos de esa cuenta, consultó registros de clientes y configuraciones de automatizaciones (Zaps) entre el 30/03 y el 27/07/2026.

Las consultas incluyeron nombres, correos electrónicos, hashes de contraseñas y parte del contenido de tickets de soporte. El alcance exacto sigue en investigación.

El punto más sensible son las credenciales escritas directamente en los pasos de las automatizaciones, como claves de API, tokens y contraseñas en Webhooks, Code by Zapier o URL. La empresa no puede confirmar qué valores fueron retenidos o usados y recomienda tratarlas todas como expuestas. Los Zaps pausados y eliminados también estaban en la base consultada.

Zapier dice no tener evidencia de impacto en las credenciales guardadas en las conexiones estándar (App Connections) ni en los datos procesados durante la ejecución de los Zaps, ni de acceso directo a las cuentas de clientes.

La empresa suspendió la cuenta, revocó las sesiones, pasó a exigir SSO y MFA sin excepciones en las herramientas de análisis y lanzó un recurso para localizar credenciales en texto plano.

## Por qué importa

Las herramientas de análisis reciben copias de datos de producción y rara vez tienen el mismo nivel de control. Aquí bastó una única cuenta con permiso legítimo.

Para el cliente, el riesgo sale de Zapier: una clave expuesta abre el sistema de destino, sea CRM, ERP o base de datos.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Credenciales en pasos de automatización | Zapier recomienda tratarlas como expuestas; incluye Zaps eliminados | Crítica |
| Cuenta interna con acceso amplio | Uso de los permisos existentes durante casi cuatro meses | Alta |
| Tickets de soporte | Parte del contenido fue consultada | Media |

## Qué hacer esta semana

1. Ejecutar la herramienta de limpieza de credenciales de Zapier y cambiar toda clave escrita alguna vez en pasos, incluso de Zaps antiguos — Automatización y TI.
2. Revisar, desde el 30/03/2026, los logs de los servicios vinculados a esas claves — Seguridad.
3. Señal de que funcionó: ninguna credencial en texto plano en las automatizaciones y las claves antiguas revocadas en el origen.

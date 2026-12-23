---
title: "Click sale de línea tras el abuso de secretos de aplicación de clientes"
description: "Huntress observó el abuso en 18 entornos; en uno de ellos, el invasor creó seis secretos nuevos para mantener el acceso."
pubDate: 2026-12-23T17:02:40-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/clickdimensions-takes-platform-offline.html"
cover: "https://covers.duarte.top/covers/20261222-clickdimensions-incidente-1226.jpg"
tipo: incidente
pais: us
tags: ["clickdimensions", "entra-id", "terceiros", "crm", "identidade"]
---

**En una línea:** la integración de marketing tenía la llave del CRM, y borrar el secreto original puede no bastar para sacar al invasor.

## Qué ocurrió
Click, antes ClickDimensions, retiró de línea su plataforma de automatización de marketing el 21 de diciembre de 2026, a las 15:53 UTC, según su página de estado. La empresa habla de una medida de precaución mientras investiga "actividad inusual".

Huntress informó que, desde el 18 de diciembre, un invasor abusa de secretos de aplicación de clientes de Click. El patrón apareció en 18 entornos que monitorea, cifra que no representa el total de afectados. Los secretos se usaron para obtener tokens de Dataverse, Azure Resource Manager y Microsoft Graph.

En uno de los entornos, el invasor asumió la identidad del propietario de la aplicación, protegida solo por contraseña, y añadió seis secretos en tres aplicaciones. Huntress revocó los secretos de los clientes en los que detectó la actividad.

Click indicó a los clientes en línea que eliminen el secreto asociado a la aplicación en Microsoft Entra ID y que no registren un sustituto hasta nuevo aviso. Para instalaciones locales, recomienda cambiar la contraseña de la cuenta de servicio. Hasta el 22 de diciembre, no había una causa raíz publicada ni confirmación de Click de que su infraestructura hubiera sido vulnerada.

## Por qué importa
Un secreto de aplicación autentica a un sistema, sin persona y sin aprobación en el celular. El alcance del incidente es el de los permisos concedidos en la implementación. Según Rescana, la guía de la propia Click indica asignar al usuario de la aplicación el rol de administrador del sistema en Dynamics 365. Cada cliente debe verificar lo que concedió en realidad.

Tampoco hay confirmación pública de qué datos se leyeron. Para el cliente, eso significa investigar sus propios registros, sin esperar el informe del proveedor.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Uso de secretos de aplicación de clientes | Huntress, 18 entornos | Alta |
| Persistencia con nuevos secretos | Seis secretos en tres aplicaciones, en un entorno | Alta |
| Lectura de datos del CRM | Tokens de Dataverse obtenidos; lectura no confirmada públicamente | Media |

## Qué hacer esta semana
1. Eliminar el secreto de Click en Entra ID, sin crear un sustituto, y buscar secretos añadidos desde el 18 de diciembre en todas las aplicaciones del mismo propietario — responsable: identidad.
2. Revisar los inicios de sesión de la aplicación y los accesos a Dataverse en el período y enumerar las tablas con datos personales que podía leer — responsable: seguridad y administrador del CRM.
3. Señal de que funcionó: ninguna aplicación tiene un secreto sin responsable, los propietarios usan MFA y existe la lista de registros al alcance de la integración.

---
title: "Blackboard quedó fuera de línea en todo el mundo tras un acceso no autorizado"
description: "La proveedora dice que pocos clientes fueron afectados directamente, pero la plataforma de enseñanza se apagó para todos."
pubDate: 2026-12-28T17:02:52-03:00
sourceName: "Blackboard (página de status)"
sourceUrl: "https://status.blackboard.com/incidents/c35ypdd8l8zq"
cover: "https://covers.duarte.top/covers/20261227-blackboard-incidente-lms-1808.jpg"
tipo: incidente
pais: global
tags: ["incidente", "educacao", "terceiros", "saas"]
---

**En una línea:** el acceso alcanzó a pocos clientes, según la proveedora, pero la contención detuvo a todos.

**Actualización (29/12/2026):** Blackboard informó el 28 de diciembre, a las 8:35 hora de la costa este de EE. UU. (10:35 en Brasilia), que la plataforma fue restablecida para todos los clientes, excepto el número limitado afectado directamente por el incidente. La empresa atribuye el acceso no autorizado a un problema de configuración en el inicio de sesión único (SSO) y dice que los datos de esas instituciones pueden haber sido afectados. Fuera de ese grupo, afirma, no hubo acceso indebido a datos. El análisis forense independiente continúa. Fuente: [página de actualizaciones de Blackboard](https://www.blackboard.com/outage-updates).

## Qué ocurrió

A las 4:47 del 26 de diciembre de 2026, hora de la costa este de EE. UU., Blackboard informó que investigaba un incidente de seguridad y que pondría su plataforma de enseñanza fuera de línea por precaución. La página de estado registró una interrupción total en las Américas, Europa, Oriente Medio, Asia-Pacífico y África.

El día 27, la empresa dijo haber concluido la primera fase de la investigación y estar cerca de terminar la corrección. El restablecimiento comenzaría ese mismo día y llevaría de 24 a 36 horas para la mayoría de los clientes. Una parte de ellos tendría que cambiar configuraciones antes de recuperar el acceso, aunque no hubiera sido afectada directamente.

Blackboard habla de acceso no autorizado y de un número limitado de clientes afectados directamente. La causa señalada es un problema de configuración en el inicio de sesión único. La empresa no informó la autoría, los nombres de las instituciones ni qué tipos de datos pueden haber sido afectados. Dice que ya contactó a las instituciones que considera afectadas directamente.

En Bélgica, KU Leuven y otras instituciones quedaron sin la plataforma en el período de estudio para los exámenes de enero. La Universidad China de Hong Kong también reportó la indisponibilidad.

## Por qué importa

En una plataforma compartida, la contención puede exigir desconectar a todos los clientes. La continuidad de quien no fue vulnerado pasa a depender de la investigación del proveedor.

Está además la obligación de notificar. En general, la universidad es la responsable del tratamiento de los datos, y el proveedor, el encargado. Sin saber qué está almacenado en la plataforma, la institución solo puede evaluar el riesgo cuando el proveedor responde.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso no autorizado | Confirmado por Blackboard; atribuido a un problema de configuración en el SSO | Alta |
| Indisponibilidad global | Servicio restablecido el 28/12, excepto para los clientes afectados directamente | Media |
| Datos de alumnos y profesores | Pueden haber sido afectados en un número limitado de instituciones; tipos de datos no informados | En investigación |
| Configuraciones de clientes | Cambio exigido a una parte de ellos; hay instrucciones de Blackboard para actualizar el SAML | Media |

## Qué hacer esta semana

1. Listar los datos, integraciones y cuentas de servicio vinculados a la plataforma de enseñanza — TI académica y delegado de protección de datos.
2. Pedir al proveedor confirmación por escrito sobre la institución y los cambios de configuración exigidos — gestión de terceros.
3. Mantener una copia del material esencial y un canal alternativo para exámenes y entregas — área académica.
4. Señal de que funcionó: la institución sabe qué categorías de datos evaluar antes de la respuesta final del proveedor.

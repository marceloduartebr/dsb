---
title: "IKEA: una filtración en su proveedor de reseñas afecta a 935 mil belgas"
description: "Datos de invitaciones para valorar productos, enviadas hasta agosto de 2024, seguían en el proveedor en diciembre de 2026."
pubDate: 2026-12-22T08:32:00-03:00
sourceName: "ITdaily"
sourceUrl: "https://itdaily.com/blogs/security/yotpo-data-breach-belgian-ikea-customers/"
cover: "https://covers.duarte.top/covers/20261221-ikea-yotpo-vazamento-1741.jpg"
tipo: incidente
pais: eu
tags: ["ikea", "yotpo", "terceiros", "retencao", "gdpr"]
---

**En una línea:** la invitación para valorar un producto venció en 2024, pero el nombre y el correo del cliente siguieron en el proveedor.

## Qué ocurrió
Ingka Group, la mayor franquiciada de IKEA, confirmó el 17 de diciembre de 2026 una filtración de datos originada en Yotpo, que gestiona las reseñas de productos de la cadena. En Bélgica, a cerca de 935 mil clientes de IKEA Family les sustrajeron nombre, apellido y correo electrónico, según la portavoz de IKEA Bélgica a VRT NWS, citada por ITdaily. Son personas invitadas a valorar un producto antes del 31 de agosto de 2024.

En Singapur, el aviso incluye también número y fecha de pedidos, según Cyber Security News. IKEA Bélgica dice que no se expusieron datos de tarjetas. Ingka no informó el total de afectados ni la lista completa de países.

Yotpo avisó a sus clientes el 10 de diciembre de que un tercero alegaba haber accedido a datos y declaró contenido el acceso el día 14. La empresa no ha explicado públicamente cómo entró el atacante.

## Por qué importa
El dato expuesto parece simple, y la portavoz belga dijo que la información no es sensible. Pero nombre, correo y, en algunos mercados, número de pedido bastan para un falso reembolso convincente. La cuestión central es la retención: por qué los contactos de una campaña cerrada en 2024 seguían en el entorno del proveedor.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso no autorizado al proveedor de reseñas | Aviso de Yotpo y confirmación de Ingka | Alta |
| Contactos antiguos conservados después de su uso | Invitaciones anteriores al 31/08/2024, según IKEA Bélgica | Alta |
| Phishing con datos reales de pedidos | Aviso de IKEA Singapur | Media |

## Qué hacer esta semana
1. Identificar qué proveedores de marketing y reseñas reciben datos de clientes y desde cuándo. Responsable: marketing y DPO.
2. Pedir la eliminación de los registros sin uso y la evidencia de esa eliminación. Responsable: DPO y compras.
3. Señal de que funcionó: para cada proveedor existe un plazo de retención definido y el registro más antiguo respeta ese plazo.

---
title: "Decathlon confirma acceso a datos de clientes a través de un proveedor externo, con pedidos desde 2021"
description: "Cerca de 137,5 mil correos y 255 mil líneas de pedido se filtraron vía un proveedor no nombrado; la base de cuentas no fue afectada, pero el dato antiguo estaba allí."
pubDate: 2026-12-02T08:36:00-03:00
sourceName: "Cyber Security News"
sourceUrl: "https://cybersecuritynews.com/decathlon-data-breach"
cover: "https://covers.duarte.top/covers/20261201-decathlon-vazamento-prestador-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "terceiros", "varejo", "franca", "gdpr"]
---

**En una línea:** el proveedor guardaba datos de entrega de pedidos de hasta cinco años atrás, y fue a través de él que los clientes de decathlon.fr quedaron expuestos.

## Qué ocurrió
Decathlon confirmó a Ouest-France un acceso malicioso a datos personales de clientes de decathlon.fr, ocurrido el 22 de noviembre de 2026, en un proveedor de servicios externo que no fue nombrado. Un archivo fue publicado en un foro criminal el mismo día. El análisis de FrenchBreaches contó 163.646 registros de contacto y entrega, con 137.550 correos distintos, y 255.011 líneas de pedido; Have I Been Pwned añadió cerca de 137,5 mil direcciones el 29 de noviembre. Los campos incluyen nombre, correo, teléfono, dirección, referencia y estado del pedido, fecha de entrega y seguimiento, con registros desde 2021. La empresa dice que no hubo contraseñas ni datos bancarios, que bloqueó el acceso, que avisará a los clientes y notificará a la CNIL.

## Por qué importa
La base principal de cuentas no fue afectada, pero eso no redujo la exposición: el proveedor tenía copia suficiente para identificar al cliente, qué compró y dónde vive. Registros de 2021 indican que la retención en el tercero no acompañó el fin del servicio prestado.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Proveedor externo con copia de datos de clientes | Confirmación de Decathlon a Ouest-France | Alta |
| Retención larga en el tercero | Registros desde 2021 (FrenchBreaches, HIBP) | Alta |
| Phishing de entrega con contexto real | Pedido, fecha y dirección en el archivo | Media |
| Proveedor no nombrado | Ninguna divulgación hasta el 30/11 | Media |

## Qué hacer esta semana
1. Listar los proveedores de logística, atención y marketing que reciben datos de pedidos y cuánto tiempo retiene cada uno — responsable: DPO con Compras.
2. Exigir evidencia de eliminación (no solo cláusula) de datos de pedidos cerrados más allá del plazo contractual — responsable: Jurídico y gestión de terceros.
3. Señal de que funcionó: para cada proveedor, un inventario fechado de lo que guarda y la fecha más antigua del registro.

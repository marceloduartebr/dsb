---
title: "Zoho: dos empleados engañados y registros de clientes copiados"
description: "Los datos dentro de las aplicaciones quedaron fuera, pero las facturas y los contratos bastan para una estafa convincente."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "Zoho"
sourceUrl: "https://www.zoho.com/blog/general/security-notice.html"
cover: "https://covers.duarte.top/covers/20261231-zoho-engenharia-social-0853.jpg"
tipo: incidente
pais: global
tags: ["zoho", "engenharia-social", "vazamento", "saas", "fraude"]
---

**En una línea:** el invasor no necesitó llegar a las aplicaciones de los clientes; el registro comercial del proveedor ya tenía valor.

## Qué ocurrió
Zoho publicó el 30 de diciembre de 2026, y actualizó el día 31, un aviso sobre un incidente con información que mantiene sobre sus clientes. Dos empleados en Estados Unidos, ambos en funciones de contacto directo con clientes, cayeron en un engaño de ingeniería social y entregaron sus credenciales de Zoho. El invasor usó el acceso para copiar registros de la relación de la empresa con los clientes.

El material puede incluir nombre, cargo, correo electrónico, teléfono, nombre y dirección de la empresa, detalles de suscripciones, renovaciones, facturas, pagos y contratos, además del historial de interacciones con ventas y soporte.

Según Zoho, no quedaron expuestos los datos almacenados en las aplicaciones, los números de tarjeta y de cuenta bancaria ni las credenciales, como hashes de contraseñas y tokens. Los clientes de ManageEngine y de otras marcas de Zoho Corp. no se vieron afectados, porque están en sistemas separados.

La empresa dice haber protegido las dos cuentas, avisado a las autoridades policiales de EE. UU. y estar notificando a los clientes afectados. El aviso no informa cuántos son ni cuándo ocurrió el acceso. La investigación continúa.

## Por qué importa
Un cobro falso que cita la factura correcta y la fecha real de renovación supera muchas verificaciones. La propia Zoho alerta sobre pedidos de pago en otra cuenta bancaria. Y el historial de soporte suele ser texto libre: saber que fue copiado no dice qué escribió allí cada cliente.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Credenciales de dos empleados obtenidas por ingeniería social | Aviso de Zoho | Alta |
| Copia de contactos, facturas, pagos y contratos | Aviso de Zoho | Alta |
| Estafas de cobro con datos reales | Alerta de Zoho a los clientes | Alta |
| Total de afectados y fecha del acceso desconocidos | Ausentes del aviso | Media |

## Qué hacer esta semana
1. Si la empresa es cliente de Zoho, avisar a finanzas y confirmar cualquier cambio de cuenta o forma de pago por un contacto ya conocido — responsable: finanzas.
2. Identificar qué funciones de atención y ventas pueden consultar o exportar la base completa de clientes y reducir ese alcance — responsable: seguridad y CRM.
3. Señal de que funcionó: para cada cuenta de atención, la empresa sabe a cuántos registros llega y recibe una alerta de copia en volumen.

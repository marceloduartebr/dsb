---
title: "Intrusión en APEXX expone a 500 mil pasajeros de Ryanair y 75 mil clientes de Jet2"
description: "Un proveedor de pagos fue atacado y las aerolíneas heredaron la notificación de cientos de miles de clientes."
pubDate: 2026-12-14T17:05:00-03:00
sourceName: "The Irish Times"
sourceUrl: "https://irishtimes.com/business/2026/12/11/personal-details-of-half-a-million-ryanair-passengers-compromised-in-data-breach"
cover: "https://covers.duarte.top/covers/20261214-apexx-ryanair-jet2-vazamento-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "terceiros", "pagamentos", "aviacao", "gdpr"]
---

**En una línea:** cuando el proveedor de pagos es atacado, quien responde al cliente es la marca que lo contrató.

## Qué ocurrió

El 11 de diciembre de 2026, Ryanair informó que APEXX, proveedor británico de orquestación de pagos, sufrió un acceso no autorizado a su base de datos alrededor del 3 de diciembre. Según la aerolínea, quedaron expuestos nombres, datos de contacto y códigos de reserva de unos 500 mil pasajeros, sin datos de pago, y los sistemas de la propia Ryanair no se vieron afectados. Ryanair suspendió el procesamiento de pagos a través de APEXX y notificó a las autoridades de protección de datos.

Jet2, que también usa APEXX, informó a la BBC que unos 75 mil clientes tuvieron datos personales limitados expuestos y que, en 23 casos, también se accedió a datos de pago. APEXX dijo que especialistas independientes confirmaron que el incidente está contenido.

## Por qué importa

Los orquestadores de pagos concentran datos de varias marcas al mismo tiempo. Un único acceso indebido se convierte en incidente para cada cliente del proveedor, y cada uno necesita averiguar qué registros suyos estaban allí para notificar a titulares y autoridades dentro del plazo del GDPR. Nombre, contacto y código de reserva juntos permiten estafas de phishing muy convincentes en nombre de la aerolínea.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso no autorizado a la base del proveedor | Las notificaciones de Ryanair citan acceso alrededor del 3/12 | Alta |
| Datos de reserva usados en phishing | Nombre, contacto y código de reserva expuestos | Alta |
| Datos de pago | 23 clientes de Jet2, según la BBC | Media |

## Qué hacer esta semana

1. Listar cada proveedor de pagos y qué campos personales recibe y conserva — responsable: Privacidad/DPO con Compras.
2. Revisar los contratos en cuanto al plazo de aviso de incidentes y el derecho de auditoría del proveedor — responsable: Jurídico.
3. Señal de que funcionó: poder decir, en horas, cuántos clientes estarían afectados si ese proveedor fuera atacado hoy.

---
title: "Estapar avisa a sus clientes que la base heredada de la app Vaga Inteligente guardaba la tarjeta completa con CVV y fue accedida"
description: "El ataque del 4 de octubre recién se convirtió en aviso a los clientes el 1 de diciembre, y la empresa no dice cuántos fueron afectados."
pubDate: 2026-12-03T08:35:00-03:00
sourceName: "Olhar Digital"
sourceUrl: "https://olhardigital.com.br/2026/12/01/seguranca/ataque-hacker-a-estapar-compromete-dados-de-cartoes-e-documentos-de-clientes"
cover: "https://covers.duarte.top/covers/20261202-estapar-vazamento-cartoes-0802.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "cartao", "dados-legados", "lgpd", "brasil"]
---

**En una línea:** la base afectada era de una app antigua y aún guardaba el código de seguridad de las tarjetas, un dato que ni siquiera debería estar almacenado.

## Qué ocurrió
El 4 de octubre de 2026, un tercero accedió sin autorización a parte de la base de datos heredada de la antigua aplicación Vaga Inteligente, de Estapar. Según el comunicado oficial de la empresa y los correos enviados a los clientes, citados por Olhar Digital el 1 de diciembre, el 26 de octubre Estapar concluyó que datos personales de clientes podían haber sido afectados: número completo de la tarjeta, código de seguridad (CVV), fecha de vencimiento, nombre del titular y número de documento de identidad.

La empresa dice que no pudo confirmar si los datos fueron copiados o transferidos fuera de sus sistemas y que no encontró evidencia de divulgación pública. Bloqueó el acceso, cambió credenciales, aisló y apagó el sistema comprometido y contrató especialistas externos. La ANPD y los emisores de las tarjetas aún válidas fueron notificados, y los clientes están siendo avisados individualmente. Estapar no informa cuántos clientes fueron afectados; uno de los avisos mencionaba una tarjeta registrada en enero de 2019.

## Por qué importa
Tarjeta completa con CVV y documento de identidad es el conjunto que permite fraude inmediato. Y PCI DSS prohíbe almacenar el código de seguridad después de la autorización de la transacción. El dato estaba en una base heredada, de una aplicación antigua, el tipo de entorno que suele quedar fuera del inventario y del monitoreo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Base heredada con datos de tarjeta | Comunicado de Estapar cita la base de la antigua app Vaga Inteligente | Alta |
| Almacenamiento de CVV | El correo a los clientes incluye el código de seguridad entre los datos | Alta |
| Tiempo hasta el aviso | Ataque el 4/10, conclusión el 26/10, aviso a los clientes el 1/12 | Media |
| Alcance desconocido | La empresa no informa número de afectados ni si hubo copia | Media |

## Qué hacer esta semana
1. Listar las bases de datos de sistemas y apps discontinuados que aún existen y qué guardan — responsable: CISO con arquitectura.
2. Buscar datos de tarjeta y CVV fuera del entorno PCI, incluso en bases heredadas y backups — responsable: equipo de datos y compliance PCI.
3. Señal de que funcionó: cada base heredada tiene responsable, finalidad y fecha de descarte registrados, y ninguna guarda CVV.

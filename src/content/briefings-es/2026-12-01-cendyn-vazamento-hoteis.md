---
title: "Cendyn: fallo en una API de CRM expone a huéspedes de cadenas hoteleras"
description: "El hotel no fue invadido; el proveedor que guarda a sus huéspedes sí, y las estafas ya comenzaron."
pubDate: 2026-12-01T08:35:00-03:00
sourceName: "Rosewood Hotel Group"
sourceUrl: "https://www.rosewoodhotels.com/en/cendyn-data-security-incident"
cover: "https://covers.duarte.top/covers/20261129-cendyn-vazamento-hoteis-1909.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "terceiros", "hotelaria", "api", "phishing"]
---

**En una línea:** un proveedor con una copia completa de los huéspedes se convirtió en el punto único de falla de varias cadenas hoteleras.

## Qué ocurrió
Según un aviso de Rosewood Hotel Group, Cendyn, proveedor de CRM y software para hotelería, comunicó el 25 de noviembre de 2026 que una vulnerabilidad en una de sus interfaces de aplicación permitió el acceso no autorizado a datos de huéspedes y reservas entre el 20 y el 23 de noviembre. El 26 de noviembre, Cendyn confirmó que había reservas de Rosewood incluidas. Los datos pueden incluir nombre, contactos, dirección, número de confirmación, fechas, tipo y tarifa de la habitación y, para algunos huéspedes, fecha de nacimiento, género y nacionalidad. No hubo tarjetas, contraseñas ni documentos involucrados. Rosewood informa que otros hoteles del sector fueron afectados y que huéspedes ya recibieron mensajes fraudulentos.

## Por qué importa
Los datos de reserva hacen que las estafas de pago sean extremadamente creíbles. Y el incidente muestra que el perímetro de datos del hotel incluye a todos los proveedores que guardan copias de los huéspedes.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
|---|---|---|
| Vulnerabilidad en API de proveedor | Aviso de Rosewood | Alta |
| Datos de reserva usados en fraude de pago | Mensajes ya recibidos por huéspedes | Alta |
| Concentración de varios clientes en un proveedor | Otros hoteles afectados | Media |

## Qué hacer esta semana
1. Listar los proveedores que guardan datos de clientes y los campos de cada uno — gestión de terceros.
2. Avisar a los clientes sobre los canales oficiales de cobro y contacto — atención y comunicación.
3. Señal de que funcionó: responder en un día qué clientes están en un proveedor afectado.

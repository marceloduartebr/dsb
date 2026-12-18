---
title: "APCOA UK: ataque a proveedor expone datos de titulares del Blue Badge"
description: "Direcciones, matrículas y detalles de autorizaciones de estacionamiento para personas con discapacidad se filtraron a través de un proveedor de tecnología; la operadora dice que los pagos quedaron fuera."
pubDate: 2026-12-18T17:05:00-03:00
sourceName: "The Register"
sourceUrl: "https://www.theregister.com/security/2026/12/18/blue-badge-holders-personal-details-exposed-in-parking-supplier-breach/5317266"
cover: "https://covers.duarte.top/covers/20261218-apcoa-blue-badge-vazamento-1400.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "terceiros", "reino-unido", "dados-sensiveis", "gdpr"]
---

**En una línea:** el dato que se filtró no es financiero, y precisamente por eso no se puede cambiar.

## Qué ocurrió
APCOA UK, operadora de estacionamientos, informó esta semana a titulares del Blue Badge (autorización de estacionamiento para personas con discapacidad en el Reino Unido) que datos de su portal Blue Badge quedaron expuestos en un presunto ciberataque a Mobile Worker Plus Limited, proveedora de tecnología para operadores de estacionamiento. Según The Register (18 de diciembre de 2026), los datos incluyen nombres, títulos, correos electrónicos, direcciones de domicilio, teléfonos, nombres de usuario, perfiles y estado de cuenta, fechas de creación de cuenta, matrículas de vehículos, detalles de las autorizaciones Blue Badge e historiales de transacciones. APCOA afirma que no se expusieron datos bancarios, de pago ni contraseñas, que tomó medidas inmediatas con especialistas en seguridad y que notificó al ICO. No se divulgaron el número de afectados ni la fecha del ataque.

## Por qué importa
La autorización Blue Badge indica una condición de discapacidad; combinada con dirección y matrícula, permite estafas dirigidas a un público vulnerable. Es un dato que no se cambia. Y estaba en manos de un proveedor, no de la operadora que responde ante los titulares.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ataque a proveedor de tecnología (Mobile Worker Plus) | Aviso de APCOA citado por The Register | Alta |
| Dato que revela condición de salud junto con dirección y matrícula | Lista de campos expuestos informada por APCOA | Alta |
| Phishing dirigido a los titulares | Alerta de APCOA sobre correos, llamadas y SMS | Media |

## Qué hacer esta semana
1. Identificar a los proveedores que guardan datos que revelan condición de salud o discapacidad y reclasificarlos como de alto riesgo — responsable: DPO.
2. Exigir a esos proveedores inventario de campos, retención mínima y plazo contractual de aviso de incidentes — responsable: compras con jurídico.
3. Señal de que funcionó: la lista de proveedores de alto riesgo incluye a quien guarda datos sensibles, no solo a quien toca pagos.

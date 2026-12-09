---
title: "Mooney confirma robo de datos, rechaza el rescate y deja que el atacante cuente el alcance"
description: "La empresa italiana de pagos admite exfiltración, pero no dice cuántos ni qué registros salieron; el grupo habla de 66 GB."
pubDate: 2026-12-09T08:35:00-03:00
sourceName: "Cybersecurity360"
sourceUrl: "https://www.cybersecurity360.it/nuove-minacce/mooney-conferma-lattacco-informatico-e-il-furto-di-dati-cosa-sappiamo/"
cover: "https://covers.duarte.top/covers/20261208-mooney-vazamento-0711.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "pagamentos", "italia", "gdpr"]
---

**En una línea:** no pagar el rescate cierra la negociación, no la obligación de saber qué salió.

## Qué ocurrió
En una nota del 5 de diciembre de 2026, Mooney S.p.A. y Mooney Servizi S.p.A., empresa italiana de pagos del grupo Intesa Sanpaolo, confirmaron una intrusión con exfiltración de datos. Dicen haber identificado y bloqueado el acceso sin impacto en la operación, que no cedieron a los intentos de extorsión, que informaron a las autoridades en plazo y que avisaron a los afectados y a los proveedores potencialmente afectados.

El grupo h4x0r LAaB reivindica unos 66 GB, con fecha de exfiltración el 10 de julio de 2026, y afirma tener registros de más de 100 mil personas y comercios: 80.484 códigos fiscales, 37.241 IBAN y 29.787 documentos antilavado. La empresa no confirmó esas cifras; son afirmaciones del grupo, no verificadas.

## Por qué importa
Mooney atiende una red de decenas de miles de puntos de venta para pago de facturas, recargas y transferencias. Los documentos de identidad y los expedientes KYC/antilavado permiten fraude de identidad durante años y no se pueden cambiar.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Exfiltración de datos de clientes y comercios | Confirmada por la empresa, sin volumen | Alta |
| Documentos KYC e IBAN | Afirmación del grupo, no confirmada | Alta |
| Posible intervalo entre intrusión y detección | El grupo cita julio; la empresa no informa fecha | Media |

## Qué hacer esta semana
1. Identificar dónde hay copias de documentos KYC y antilavado fuera del sistema principal (carpetas, exportaciones, entornos de prueba) — DPO y cumplimiento.
2. Preparar la capacidad de confirmar o refutar, por registro, una lista publicada por un atacante — dueño de datos y respuesta a incidentes.
3. Señal de que funcionó: una comunicación al regulador con volumen y categorías de titulares en hasta 72 horas.

---
title: "Interac confirma una intrusión asistida por IA en herramientas de informes y dice que se accedió a datos de menos de 8.000 personas"
description: "Los pagos no se vieron afectados, pero el comunicado público y la carta a los participantes clasifican de forma distinta la misma información."
pubDate: 2026-12-08T08:35:00-03:00
sourceName: "Interac"
sourceUrl: "https://www.interac.ca/en/content/news/interac-statement-on-data-security-incident-payment-and-verification-services-not-affected/"
cover: "https://covers.duarte.top/covers/20261207-interac-invasao-ferramentas-relatorio-0801.jpg"
tipo: incidente
pais: global
tags: ["incidente", "servicos-financeiros", "ia", "canada"]
---

**En una línea:** la intrusión no tocó los pagos, pero expuso el punto ciego de toda organización: lo que vive dentro de las herramientas de informes.

## Qué ocurrió
El 5 de diciembre de 2026, Interac, operadora de la red de débito y transferencias de Canadá, publicó un comunicado sobre un incidente detectado el 23 de noviembre. Según la empresa, una parte no autorizada, usando métodos asistidos por IA, accedió a herramientas administrativas de informes no críticas, usadas por instituciones financieras asociadas para tareas de back-office. Interac dice que el incidente se contuvo en 24 horas, lo que confirmó una empresa independiente de ciberseguridad.

La información accedida corresponde a menos de 3.600 clientes y menos de 4.300 empleados de instituciones financieras: nombres y correos electrónicos, además de números de tarjeta que, según la empresa, no estaban asociados a nombres ni incluían lo necesario para una compra. Interac Debit, Interac e-Transfer, Interac Verified, Konek, Interac Direct y el Real-Time Rail no se vieron afectados. La empresa afirma que los afectados no necesitan tomar ninguna acción específica y recomienda atención a contactos inesperados.

Según The Globe and Mail, la carta enviada a los participantes habla de información personal o sensible accedida, mientras que el comunicado público describe los datos como no sensibles.

## Por qué importa
Las herramientas de informes y exportación suelen quedar fuera del inventario de datos sensibles porque no procesan transacciones. En la práctica, concentran datos de varios orígenes (empleados, clientes, fragmentos de tarjeta) y reciben acceso amplio de socios. La divergencia entre el comunicado y la carta muestra lo difícil que es clasificar, después del hecho, lo que estaba expuesto.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso a herramienta administrativa de informes | Comunicado de Interac (5/12) | Media |
| Datos de empleados de bancos (base para phishing dirigido) | Menos de 4.300 empleados afectados | Media |
| Clasificación divergente de la información | Comunicado público vs. carta citada por The Globe and Mail | Alta para la confianza |
| Doce días entre detección y divulgación | Del 23/11 al 5/12 | Media |

## Qué hacer esta semana
1. Listar las herramientas de informes, BI y exportación que contienen datos personales y quién de fuera (socios, proveedores) accede a cada una — responsable: CISO con el área de datos.
2. Clasificar los campos presentes en esos informes (contacto, documento, tarjeta) y revisar si la misma clasificación aparece en comunicados y contratos — responsable: DPO.
3. Señal de que funcionó: en un incidente simulado, el equipo responde en horas, no en días, qué personas y qué campos había en cada informe accedido.

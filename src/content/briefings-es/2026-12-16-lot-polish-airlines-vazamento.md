---
title: "LOT sufre la descarga de datos por un intruso que entró con el login de un proveedor del sistema de reclamaciones"
description: "La aerolínea polaca confirmó el robo de parte de los datos a través de un proveedor externo, pero no dice cuáles ni de cuántos pasajeros."
pubDate: 2026-12-16T08:37:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/poland-airline-cyberattack-europe"
cover: "https://covers.duarte.top/covers/20261215-lot-polish-airlines-vazamento-0759.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "terceiros", "aviacao", "polonia", "gdpr"]
---

**En una línea:** el intruso entró en LOT por la puerta de la atención tercerizada, y la empresa aún no sabe decir qué salió.

## Qué ocurrió
El 12 de diciembre de 2026, Polska Grupa Lotnicza (PGL), controladora de LOT Polish Airlines, informó de un ataque a un proveedor externo que opera los sistemas de reclamaciones de la compañía. Según la investigación preliminar, los atacantes usaron credenciales de inicio de sesión robadas a ese proveedor para acceder a parte de los datos de LOT. PGL afirma que sus sistemas detectaron y bloquearon el acceso rápidamente, pero parte de los datos se descargó. El comunicado no informa las categorías de datos, el número de pasajeros afectados ni si habrá notificación individual, y solo menciona "instituciones estatales responsables de ciberseguridad". El mismo día, Ryanair, Wizz Air y Jet2 reportaron incidentes que, según PGL, no tienen relación con el de LOT.

## Por qué importa
Los sistemas de reclamaciones y reembolsos concentran datos enviados por el propio pasajero, a menudo fuera del inventario de sistemas considerados críticos. Cuando los operan terceros, el acceso depende de credenciales que la compañía no controla directamente.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Credencial de proveedor robada | Comunicado de PGL del 12/12/2026 | Alta |
| Datos descargados antes del bloqueo | Comunicado de PGL | Alta |
| Alcance desconocido (datos y titulares) | Ninguna cifra divulgada | Media |

## Qué hacer esta semana
1. Listar los proveedores que operan sistemas de atención, reclamaciones o reembolsos y qué datos personales guardan — Privacidad (DPO).
2. Exigir MFA y revisar las cuentas de acceso de terceros a esos sistemas, revocando las que no tienen uso reciente — Seguridad / IAM.
3. Señal de que funcionó: para cada sistema tercerizado, la empresa puede decir en una hora qué categorías de datos y cuántos titulares contiene.

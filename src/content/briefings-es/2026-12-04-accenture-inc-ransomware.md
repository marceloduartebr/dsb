---
title: "Accenture dice que la reivindicación del grupo INC afecta solo al entorno de un cliente"
description: "El grupo afirma haberse llevado 35 GB con documentos de clientes y amenaza con filtrar credenciales S3; Accenture investiga y no confirma volumen ni datos personales."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/accenture-responds-to-inc-ransomware-groups-data-theft-claims/"
cover: "https://covers.duarte.top/covers/20261204-accenture-inc-alegacao-0727.jpg"
tipo: incidente
pais: us
tags: ["ransomware", "terceiros", "nuvem", "eua"]
---

**En una línea:** cuando se ataca el entorno de entrega de un proveedor, el dato expuesto es del cliente.

## Qué ocurrió
El grupo de ransomware INC incluyó a Accenture en su sitio de filtraciones el 1 de diciembre de 2026, alegando haber robado más de 35 GB, incluidos archivos de clientes, y publicó capturas de documentos marcados como confidenciales con planes de evaluación de seguridad y detalles de redes, servidores, bases de datos y productos de seguridad. También amenaza con divulgar credenciales de almacenamiento S3 supuestamente vinculadas a un workspace de Accenture. A SecurityWeek (3/12), la empresa dijo que está investigando y que el caso se refiere "solo a un entorno de entrega de servicios para un cliente", sin vínculo con sistemas que atienden a otros clientes. Accenture no nombró al cliente ni confirmó el volumen, el cifrado de archivos o la exposición de datos personales. Las alegaciones del grupo no se han verificado de forma independiente.

## Por qué importa
Las consultoras e integradores operan entornos con acceso privilegiado a datos e infraestructura de los clientes. Documentación de seguridad y credenciales de nube en manos de un atacante acortan el camino hacia un segundo ataque, ahora contra el cliente.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso al entorno de entrega de un cliente | Declaración de Accenture a SecurityWeek | Alta |
| Documentos de evaluación de seguridad y topología | Capturas publicadas por el grupo (no confirmadas) | Alta |
| Credenciales S3 con amenaza de divulgación | Alegación del grupo (no confirmada) | Alta |

## Qué hacer esta semana
1. Listar qué datos y credenciales de nube mantiene cada proveedor de servicios — gestión de terceros y seguridad.
2. Garantizar que las credenciales compartidas puedan revocarse y rotarse en horas — equipo de nube.
3. Señal de que funcionó: para cada proveedor crítico existe un inventario actualizado de los datos y claves bajo su custodia.

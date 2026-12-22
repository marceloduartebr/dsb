---
title: "PingAM: una falla 9,5 explotada permite convertirse en identidad reservada con un simple registro"
description: "La CVE-2026-133146 entró en el KEV el 17/12; las instalaciones propias con autorregistro expuesto en el realm principal dan acceso elevado a quien no tiene login."
pubDate: 2026-12-22T08:32:00-03:00
sourceName: "CISA"
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261221-pingam-falha-explorada-0718.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "kev", "identidade", "ping-identity"]
---

**En una línea:** en PingAM instalado con la configuración predeterminada, el autorregistro abierto se convierte en una vía hacia el acceso elevado, y la falla ya se está explotando.

## Qué ocurrió
El 17 de diciembre de 2026, la CISA añadió la CVE-2026-133146, de Ping Identity PingAM, al catálogo Known Exploited Vulnerabilities, con base en evidencia de explotación activa y con plazo federal de corrección el 20 de diciembre. Ping Identity, como CNA, asigna un CVSS 4.0 de 9,5 (crítica), sin necesidad de privilegios ni de interacción del usuario, y marca la madurez de explotación como "Attacked".

Según el registro de la CVE, la falla afecta a instalaciones propias (incluido PingAM con PingIDM y ForgeOps) con la configuración predeterminada y el autorregistro de usuarios expuesto en el realm de nivel superior: el atacante registra un nombre de usuario que colisiona con una identidad reservada y obtiene acceso elevado temporal. Versiones afectadas: 7.0.0–7.0.2, 7.1.0–7.1.4, 7.2.0–7.2.2, 7.3.0–7.3.3, 7.4.0–7.4.2, 7.5.0–7.5.3, 8.0.0–8.0.2 y 8.1.0–8.1.1. El aviso de Ping (SECADV202609) exige login de soporte, y la versión corregida de cada línea no se ha confirmado públicamente. No había puntuación EPSS publicada hasta el momento de la verificación; no se divulgaron víctimas ni autores.

## Por qué importa
El proveedor de identidad emite los tokens en los que confían aplicaciones, API y bases de datos. Una identidad elevada falsa hereda ese alcance. Saber qué datos sensibles son accesibles para cada rol administrativo es lo que permite medir el daño después de una explotación así.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Autorregistro en el realm principal con nombre reservado | CVE-2026-133146, CVSS 9,5 (Ping) | Crítica |
| Explotación activa | KEV de la CISA el 17/12/2026 | Crítica |
| Corrección poco transparente | Aviso restringido; versión corregida no confirmada públicamente | Alta |

## Qué hacer esta semana
1. Desactivar el autorregistro en el realm de nivel superior de PingAM y mantener el registro público solo en sub-realms. Responsable: equipo de IAM.
2. Preservar los logs y revisar los registros recientes en el realm principal, las cuentas parecidas a las administrativas y los nuevos clientes OAuth 2.0. Responsable: SOC.
3. Señal de que funcionó: ningún flujo de creación de identidad en el realm principal y la versión corregida confirmada con Ping.

---
title: "Yale New Haven Health pagará US$ 7 millones después de que una excepción de MFA abriera paso a un invasor"
description: "El acuerdo con tres estados de EE. UU. cubre la violación que alcanzó a 5,83 millones de pacientes."
pubDate: 2026-12-30T08:30:02-03:00
sourceName: "New York Attorney General"
sourceUrl: "https://ag.ny.gov/press-release/2026/attorney-general-james-secures-7-million-yale-new-haven-health-failing-protect"
cover: "https://covers.duarte.top/covers/20261229-post-392-1221.jpg"
tipo: noticia
pais: us
tags: ["mfa", "saude", "regulacao"]
---

**En una línea:** el control frenó al invasor hasta que alguien desactivó parte de él por un tiempo.

## Qué ocurrió
Yale New Haven Health, red de salud de Connecticut, pagará US$ 7 millones a Nueva York, Connecticut y Massachusetts. El acuerdo se anunció el 28/12/2026.

Según la investigación de los estados:

- Un invasor intentó repetidamente entrar en la VPN usando 28 direcciones IP y credenciales de 561 cuentas comprometidas.
- En octubre de 2024, un ingeniero de firewall desactivó temporalmente ciertos procedimientos de autenticación multifactor, y el invasor entró.
- En 48 horas, comprometió otras cuentas e instaló ransomware, que cifró 20 servidores.
- La base de datos a la que accedió tenía datos de unos 5,83 millones de pacientes: nombre, fecha de nacimiento, contactos, número de Social Security y un indicador usado para identificar pacientes con cáncer.

El acuerdo exige controles de acceso y autenticación, monitoreo, cifrado, segmentación, retención y eliminación de datos, detección de intrusiones, pruebas de penetración y evaluaciones anuales durante cinco años.

A The Record, la red dijo que notificó a todos los pacientes afectados y que el incidente no comprometió la atención.

## Por qué importa
La excepción temporal es un riesgo con dueño, plazo y monitoreo, o es solo un control desactivado. Los intentos anteriores muestran que había alguien probando la puerta.

El otro punto es el alcance. Un acceso por la VPN llevó, en dos días, a una base con millones de registros sensibles. Por eso el acuerdo trata también de segmentación y de eliminación de datos.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Excepción de MFA en la VPN | Constatada en la investigación de los estados | Crítica |
| Credenciales comprometidas | 561 cuentas usadas en los intentos | Alta |
| Base única de pacientes | Unos 5,83 millones de personas afectadas | Crítica |

## Qué hacer esta semana
1. Relevar todas las excepciones de MFA activas, con responsable y fecha de fin — identidad.
2. Crear expiración automática y alerta reforzada mientras dure la excepción — seguridad de red.
3. Señal de que funcionó: ninguna excepción sin plazo, y otra persona verifica la reversión.

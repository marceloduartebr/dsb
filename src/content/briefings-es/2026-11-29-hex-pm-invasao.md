---
title: "Hex: 13 minutos de intrusión y ningún registro de lo que se leyó"
description: "El registro de paquetes de Elixir y Erlang bloqueó el ataque en 17 minutos, pero no puede decir qué datos salieron."
pubDate: 2026-11-29T17:02:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/hex-package-manager-warns-of-potential-data-breach/"
cover: "https://covers.duarte.top/covers/20261128-hex-pm-invasao-1246.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "cve", "registro-de-pacotes", "logs"]
---

**En una línea:** detectar en minutos no basta cuando las lecturas de la base de datos no dejan rastro.

## Qué ocurrió
El 23 de noviembre de 2026, un atacante explotó una falla de deserialización sin autenticación en hex.pm (CVE-2026-129514, CVSS 10), que permitía ejecutar comandos mediante un cuerpo de solicitud en formato Erlang manipulado. Entre las 18:16 y las 18:29 UTC hubo 69 solicitudes maliciosas contra seis servidores web. A las 18:30 los servidores fueron reemplazados por versiones corregidas y a las 18:33 una regla de firewall bloqueó el tráfico. Hex dice no haber encontrado alteración de paquetes, cambios en la base de datos ni acceso persistente.

## Por qué importa
Hex no descarta que la base de datos haya sido leída: correos electrónicos, hashes de contraseñas y de claves de API, sesiones, secretos de 2FA y registros de auditoría. Las lecturas de la base de datos y de la documentación privada no se registraban, y las lecturas hechas desde un servidor comprometido parecen legítimas. Todas las credenciales de servidor fueron cambiadas, todos los usuarios fueron desconectados y la recomendación es cambiar la contraseña y restablecer el 2FA. Fallas de la misma clase fueron corregidas en Ash Framework (CVE-2026-124283), db_connection (CVE-2026-133555) y flop (CVE-2026-130411).

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
|---|---|---|
| RCE sin autenticación en hex.pm | CVE-2026-129514, CVSS 10 | Crítica |
| Lectura de secretos y hashes | No descartada por Hex | Alta |
| Paquetes manipulados | Sin evidencia, según Hex | Baja |
| Phishing con correos expuestos | Alerta del propio Hex | Media |

## Qué hacer esta semana
1. Cambiar contraseñas y 2FA de cuentas en hex.pm y rotar las claves de API usadas en CI — ingeniería de plataforma.
2. Obtener paquetes solo de repo.hex.pm y actualizar Ash, db_connection y flop — equipos de desarrollo Elixir.
3. Señal de que funcionó: las bases críticas de la empresa registran quién leyó qué datos, y no solo quién los modificó.

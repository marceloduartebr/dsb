---
title: "Jagex confirma la exposición de correos de jugadores de RuneScape y restablece todos los tokens de autenticación"
description: "La intrusión dejó el login fuera de servicio el sábado; hashes de contraseña y datos del autenticador pueden haber sido accedidos, y la empresa aún no dice cuántas cuentas."
pubDate: 2026-12-01T08:35:00-03:00
sourceName: "Jagex"
sourceUrl: "https://secure.runescape.com/m=news/november-28-downtime"
cover: "https://covers.duarte.top/covers/20261130-jagex-runescape-invasao-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "mfa", "reino-unido", "games"]
---

**En una línea:** cuando la información del autenticador está en el mismo perímetro que la base de usuarios, una intrusión se lleva la contraseña y el segundo factor de una sola vez.

## Qué ocurrió
El 28 de noviembre de 2026, Jagex, desarrolladora británica de RuneScape y Old School RuneScape, detectó un acceso no autorizado a parte de sus sistemas. Como precaución, apagó los servidores de login de los dos juegos, restableció todos los tokens de autenticación y luego restauró el acceso.

Según el aviso oficial, pueden haber sido accedidos direcciones de correo electrónico, hashes de contraseña e información de tokens del autenticador. En una actualización posterior, la empresa confirmó que los correos fueron expuestos y alertó sobre phishing. La investigación inicial no encontró exposición de datos de pago, de juego ni de otra información sensible. Jagex no informó cuántas cuentas fueron afectadas ni cómo entró el atacante.

Los jugadores deben cambiar la contraseña (y cualquier contraseña reutilizada) y volver a configurar el autenticador, ya que las apps dejaron de funcionar tras el restablecimiento. Once días antes, el 17 de noviembre, la empresa había hecho obligatoria la Jagex Account, que concentra hasta 50 personajes en un único login.

## Por qué importa
El MFA suele tratarse como el control que compensa contraseñas débiles o reutilizadas. Cuando el material que genera los códigos (la semilla del autenticador) está accesible en el mismo entorno que los correos y los hashes, el control cae junto con todo lo demás. El restablecimiento masivo resuelve el riesgo inmediato, pero muestra que no había forma de aislar a quién se afectó.

Los correos expuestos alimentan phishing dirigido, y la propia empresa advirtió que no se confíe en nada "a primera vista". Los hashes de contraseña, según el algoritmo, pueden romperse offline y probarse en otros servicios.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Exposición de correos | Confirmada por Jagex en la actualización | Alta (phishing dirigido) |
| Hashes de contraseña | "Pueden haber sido accedidos", según el aviso | Alta si el algoritmo es débil; riesgo de reutilización |
| Datos del autenticador (2FA) | "Pueden haber sido accedidos"; todos los tokens restablecidos | Alta |
| Datos de pago | No encontrados en la investigación inicial | Baja, según la empresa |
| Alcance | Número de cuentas no divulgado | Indefinido |

## Qué hacer esta semana
1. Mapear dónde están las semillas de MFA (TOTP) y quién tiene lectura sobre ellas, separándolas de la base de usuarios — responsable: arquitectura de identidad.
2. Ensayar un restablecimiento masivo de factores con comunicación lista para usuarios y soporte — responsable: IAM y atención.
3. Señal de que funcionó: ante un incidente, el equipo puede decir en horas qué cuentas tenían correo, hash y semilla en el entorno afectado.

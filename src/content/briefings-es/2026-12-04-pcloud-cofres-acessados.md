---
title: "pCloud admite que el atacante vio una copia cifrada de las bóvedas de pCloud Pass"
description: "Cinco días después de hablar de pocos correos expuestos, la empresa amplió el alcance del ataque a todas las bóvedas del gestor de contraseñas."
pubDate: 2026-12-04T12:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/pcloud-confirms-hackers-accessed-encrypted-password-vaults/"
cover: "https://covers.duarte.top/covers/20261203-pcloud-cofres-acessados-0801.jpg"
tipo: incidente
pais: eu
tags: ["gerenciador-de-senhas", "vazamento", "resposta-a-incidentes", "criptografia"]
---

**En una línea:** el cifrado protege la bóveda hoy; el alcance que cambia entre una nota y otra cambia las decisiones de quien confió en la primera.

## Qué ocurrió
pCloud actualizó el aviso sobre el ataque del 27 de noviembre a pCloud Pass. En el primer comunicado, la empresa hablaba de correos de un pequeño número de usuarios expuestos y de intentos de inicio de sesión que dispararon alertas de autenticación en dos factores. En la actualización, publicada por BleepingComputer el 2 de diciembre, pCloud dice que el atacante llegó a los sistemas de pCloud Pass y pudo ver los correos de las cuentas en texto legible y una copia totalmente cifrada de los datos de la bóveda de cada usuario. Según la empresa, las bóvedas se cifran en el dispositivo con una contraseña maestra que ella nunca recibe, el incidente se contuvo en horas, la falla fue corregida, todas las sesiones se cerraron y se notificó a las autoridades. No se informó el número de usuarios afectados.

## Por qué importa
Una bóveda cifrada sustraída puede atacarse offline, sin límite de intentos y sin alertas. En el caso LastPass, en 2022, bóvedas robadas fueron descifradas cuando la contraseña maestra era débil o repetida. Y el cambio de alcance entre las dos notas muestra que la primera comunicación salió antes de que la empresa supiera qué había sido visto.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Descifrado offline de bóvedas cifradas | Confirmación de acceso a copias de las bóvedas | Alta para contraseñas maestras débiles o repetidas |
| Phishing dirigido con los correos expuestos | Correos vistos en texto legible | Media |
| Alcance comunicado de forma incompleta | La primera nota hablaba solo de pocos correos | Media |

## Qué hacer esta semana
1. Si la empresa usa pCloud Pass, cambiar las contraseñas maestras y las contraseñas críticas guardadas en las bóvedas — Seguridad con TI.
2. Revisar el plan de comunicación de incidentes para que la primera nota diga lo que ya se midió y lo que aún está en investigación — DPO con Jurídico.
3. Señal de que funcionó: el inventario de qué sistemas guardan secretos y datos personales permite medir el alcance antes de la primera comunicación.

---
title: "Pluxee cancela tarjetas virtuales tras un acceso indebido que expuso CPF, nombre y número de tarjeta"
description: "El incidente se detectó el 25/11 y se anunció el 29/11; la empresa aún no dice cuántos titulares fueron afectados."
pubDate: 2026-12-01T17:05:00-03:00
sourceName: "Agência Brasil"
sourceUrl: "https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/pluxee-cancela-cartoes-virtuais-apos-incidente-de-seguranca"
cover: "https://covers.duarte.top/covers/20261130-pluxee-vazamento-1236.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "cartoes", "beneficios", "anpd", "brasil"]
---

**En una línea:** Pluxee contiene el incidente cancelando tarjetas en bloque, pero aún no dice el alcance; sin ese número, el aviso al titular queda genérico.

## Qué ocurrió
Pluxee, operadora de beneficios de alimentación y comidas, identificó el miércoles (25/11/2026) un acceso no autorizado a parte de su entorno tecnológico en Brasil y anunció el caso el domingo (29/11). Según la empresa, los datos accedidos incluyen CPF, nombre del titular y número de tarjeta. Contraseñas, datos biométricos y credenciales de autenticación no habrían sido accedidos.

Como medidas, la empresa canceló de forma preventiva parte de las tarjetas virtuales potencialmente afectadas, reforzó el monitoreo y suspendió temporalmente algunas operaciones en plataformas digitales asociadas, ya restablecidas. Saldos, créditos y tarjetas físicas no se modificaron. Pluxee informó que comunicó el incidente a la ANPD y afirmó no haber identificado transacciones indebidas ni intentos de fraude. El número de titulares afectados no se divulgó.

## Por qué importa
CPF, nombre y número de tarjeta juntos son materia prima para estafas de ingeniería social y para fraude en comercio electrónico. La cancelación en bloque muestra una contención rápida, pero también sugiere que la empresa aún no tenía, al momento del anuncio, la lista exacta de los registros expuestos. La LGPD y la regulación de la ANPD exigen comunicar al titular afectado, y eso depende de saber quién es.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso no autorizado al entorno tecnológico | Comunicado de la empresa (29/11) | Alta |
| Exposición de CPF, nombre y número de tarjeta | Confirmada por la empresa | Alta |
| Estafas de phishing y falsa central usando los datos | Alerta de la propia empresa a los usuarios | Media |
| Fraude con tarjeta virtual | Tarjetas canceladas; sin fraude identificado hasta ahora | Media |

## Qué hacer esta semana
1. Mapear qué bases guardan documento (CPF) junto con datos de tarjeta o de pago y justificar cada combinación — responsable: DPO con el equipo de datos.
2. Probar si es posible generar, en horas, la lista de titulares de un entorno comprometido — responsable: CISO.
3. Señal de que funcionó: la lista de titulares afectados sale antes de la decisión de cancelar "todos los potencialmente afectados".

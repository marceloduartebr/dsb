---
title: "GOL confirma acceso a datos de pasajeros y los estafadores ya usan las reservas"
description: "La intrusión detectada el 10/12 expuso CPF y localizadores de vuelos futuros; los cobros falsos llegaron antes del aviso oficial."
pubDate: 2026-12-16T08:35:00-03:00
sourceName: "Metrópoles"
sourceUrl: "https://www.metropoles.com/brasil/gol-confirma-acesso-indevido-a-dados-de-passageiros-e-alerta-para-golpes"
cover: "https://covers.duarte.top/covers/20261216-gol-vazamento-dados-0802.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "aviacao", "golpe", "brasil", "lgpd"]
---

**En una línea:** un dato de reserva filtrado se convierte en estafa en días, y sin saber cuántos registros había en el entorno invadido la empresa solo puede dar un aviso genérico.

## Qué ocurrió
GOL Linhas Aéreas confirmó el 15 de diciembre de 2026 un acceso no autorizado a un entorno tecnológico de la compañía, identificado el 10 de diciembre. Según la empresa, quedaron expuestos datos de registro y de reserva de pasajeros con vuelos futuros: nombre, CPF, teléfono, localizador, fecha, origen y destino del viaje (algunos medios citan también fecha de nacimiento, correo electrónico y pasaporte). GOL afirma que contraseñas, tarjetas y datos de pago no fueron comprometidos, que no hubo alteración de reservas, que comunica el caso a la ANPD y que contrató especialistas independientes. No se divulgó el número de afectados.

Antes del aviso, los clientes ya recibían mensajes falsos, sobre todo por WhatsApp, que cobraban una "tasa de embarque" con datos reales del viaje.

## Por qué importa
Localizador, ruta y fecha le dan credibilidad total a un fraude. El daño al pasajero no depende de una tarjeta filtrada: basta el mensaje correcto en el momento correcto. Para la empresa, sin saber cuántos registros y qué titulares estaban en el entorno, la notificación exigida por la Resolución CD/ANPD nº 15/2024 queda incompleta.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso no autorizado a entorno con datos de reserva | Nota de GOL (detección el 10/12) | Alta |
| Uso de los datos en estafas por WhatsApp | Relatos de clientes y alerta de la propia GOL | Alta |
| Alcance desconocido (sin número de afectados) | La empresa no divulgó el volumen | Media |

## Qué hacer esta semana
1. Mapear qué entornos guardan el CPF junto con datos de reserva, pedido o agenda del cliente — responsable: equipo de datos/privacidad.
2. Preparar el texto de alerta antifraude antes de un incidente, con los canales oficiales de cobro — responsable: atención al cliente y comunicación.
3. Señal de que funcionó: poder responder en horas cuántos titulares y qué campos existen en cada entorno crítico.

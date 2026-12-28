---
title: "Coinbase: una falla en el procesamiento de depósitos permite el desvío de fondos de la empresa"
description: "La plataforma habla de una pequeña cantidad; los rastreadores señalan retiros sospechosos por US$ 85,6 millones."
pubDate: 2026-12-28T12:32:49-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html"
cover: "https://covers.duarte.top/covers/20261225-coinbase-falha-depositos-1719.jpg"
tipo: incidente
pais: us
tags: ["coinbase", "criptomoedas", "fraude", "logica-de-negocio"]
---

**En una línea:** la empresa dice que nadie entró en los sistemas, y aun así el dinero salió.

## Qué ocurrió
Coinbase informó el 25 de diciembre de 2026 de que atacantes explotaron una falla en el procesamiento de depósitos para llevarse recursos propios de la plataforma. Jeff Lunglhofer, jefe de seguridad de la empresa, habló de una "pequeña cantidad" de la caja corporativa.

Según Coinbase, la falla fue corregida, no hubo acceso a sistemas ni cuentas y los fondos de los clientes no se vieron afectados. La empresa dice que busca a los responsables e intenta recuperar el dinero. No explicó cómo se usó la falla.

Rastreadores de blockchain habían señalado retiros inusuales horas antes. MLM Onchain contó cerca de US$ 80 millones retirados por una misma entidad. Lookonchain llegó a US$ 85,6 millones, ya convertidos en ether y DAI. Coinbase no divulgó el monto de la pérdida ni confirmó que esos retiros tengan relación con la falla.

## Por qué importa
El servicio de depósitos decide cuándo una entrada se convierte en saldo. Un error en esa regla puede generar pérdidas sin contraseñas robadas ni cuentas invadidas, y los controles orientados a detectar intrusiones pueden no ver nada anormal.

Las alertas públicas salieron antes de la declaración de la empresa. Eso no prueba que tardara en darse cuenta: Coinbase dice que detectó la falla en la mañana del día 25, sin informar la hora ni la duración.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Falla en la lógica de procesamiento de depósitos | Declaración de Coinbase | Crítica |
| Retiros sospechosos de hasta US$ 85,6 millones | Rastreadores; vínculo no confirmado por la empresa | Alta |
| Causa y duración desconocidas | Coinbase no publicó detalles técnicos | Media |

## Qué hacer esta semana
1. Conciliar el crédito otorgado con el valor efectivamente recibido antes de liberar un retiro — responsable: ingeniería de pagos.
2. Crear límites y alertas para retiros altos o en secuencia justo después de depósitos, con guardia en feriados — responsable: antifraude y SOC.
3. Señal de que funcionó: un depósito de prueba con un valor divergente se bloquea antes del retiro y genera una alerta.

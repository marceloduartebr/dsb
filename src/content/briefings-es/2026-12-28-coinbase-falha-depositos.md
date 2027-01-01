---
title: "Coinbase: una falla en el procesamiento de depósitos permite el desvío de fondos de la empresa"
description: "El 29/12, la plataforma calculó la pérdida en US$ 87,5 millones y atribuyó el caso a una falla en la verificación de depósitos en Solana."
pubDate: 2026-12-28T12:32:49-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html"
cover: "https://covers.duarte.top/covers/20261225-coinbase-falha-depositos-1719.jpg"
tipo: incidente
pais: us
tags: ["coinbase", "criptomoedas", "fraude", "logica-de-negocio"]
---

**En una línea:** la empresa dice que nadie entró en los sistemas, y aun así el dinero salió.

**Actualización (01/01/2027):** en un informe publicado el 29 de diciembre, Coinbase calculó la pérdida en cerca de US$ 87,5 millones de recursos propios y explicó la falla, [según Decrypt](https://decrypt.co/385809/coinbase-hack-cost-87-5-million-solana-bug). El sistema que procesaba depósitos en Solana seguía el saldo de una dirección sin comprobar si la cuenta aún pertenecía a la plataforma, y acreditó valores que nunca recibió. Fueron 298 depósitos falsos en 54 cuentas, entre las 7:45 y las 8:19 (UTC) del 25 de diciembre. La empresa mantiene que los fondos de los clientes no se vieron afectados.

## Qué ocurrió
Coinbase informó el 25 de diciembre de 2026 de que atacantes explotaron una falla en el procesamiento de depósitos para llevarse recursos propios de la plataforma. Jeff Lunglhofer, jefe de seguridad de la empresa, habló de una "pequeña cantidad" de la caja corporativa.

Según Coinbase, la falla fue corregida, no hubo acceso a sistemas ni cuentas y los fondos de los clientes no se vieron afectados. La empresa dice que busca a los responsables e intenta recuperar el dinero. Ese día no explicó cómo se usó la falla.

Rastreadores de blockchain habían señalado retiros inusuales horas antes. MLM Onchain contó cerca de US$ 80 millones retirados por una misma entidad. Lookonchain llegó a US$ 85,6 millones, ya convertidos en ether y DAI. El monto calculado después por Coinbase, US$ 87,5 millones, quedó cerca de esas estimaciones.

## Por qué importa
El servicio de depósitos decide cuándo una entrada se convierte en saldo. Un error en esa regla puede generar pérdidas sin contraseñas robadas ni cuentas invadidas, y los controles orientados a detectar intrusiones pueden no ver nada anormal.

Las alertas públicas salieron antes de la declaración de la empresa. Eso no significa que tardara en darse cuenta: según el informe, el monitoreo señaló la diferencia ocho minutos después del primer depósito falso. El último se acreditó 34 minutos después del primero.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Falla en la lógica de procesamiento de depósitos | Informe de Coinbase, del 29/12 | Crítica |
| Pérdida de cerca de US$ 87,5 millones | Estimación de la propia Coinbase | Alta |
| La misma técnica contra otras plataformas | Pruebas reportadas; no se sabe si alguna acreditó los valores | Media |

## Qué hacer esta semana
1. Conciliar el crédito otorgado con el valor efectivamente recibido antes de liberar un retiro — responsable: ingeniería de pagos.
2. Crear límites y alertas para retiros altos o en secuencia justo después de depósitos, con guardia en feriados — responsable: antifraude y SOC.
3. Señal de que funcionó: un depósito de prueba con un valor divergente se bloquea antes del retiro y genera una alerta.

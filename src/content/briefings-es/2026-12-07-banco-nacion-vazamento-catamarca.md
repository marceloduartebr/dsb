---
title: "Banco Nación renueva tarjetas de pocos clientes mientras la Justicia federal allana una sucursal de Catamarca por filtración de datos"
description: "El rastreo de IP apuntó a una terminal dentro de la sucursal; el banco habla de una medida preventiva y no confirma un ataque."
pubDate: 2026-12-07T08:35:00-03:00
sourceName: "El Esquiú"
sourceUrl: "https://elesquiu.com/policiales/2026/12/3/allanaron-la-sucursal-del-banco-nacion-en-catamarca-por-una-filtracion-de-datos-605690.html"
cover: "https://covers.duarte.top/covers/20261205-banco-nacion-vazamento-catamarca-0803.jpg"
tipo: incidente
pais: ar
tags: ["vazamento", "setor-financeiro", "argentina", "ameaca-interna"]
---

**En una línea:** cuando la filtración sale de una terminal legítima de la propia sucursal, el control que falta es saber qué consultó cada acceso.

## Qué ocurrió
Según El Esquiú (3 de diciembre de 2026), la Policía Federal Argentina allanó en la tarde del 2 de diciembre la sucursal central del Banco de la Nación Argentina en Catamarca, por exhorto del Juzgado Federal n.º 3 de la Ciudad de Buenos Aires, a cargo del juez Daniel Rafecas. La investigación apunta a la filtración de información confidencial de clientes desde la sucursal; el rastreo de IP señaló una terminal en el edificio, secuestrada para peritaje. Versiones no oficiales citadas por el diario dicen que los datos de clientes y tarjetas habrían sido usados en préstamos fraudulentos, cobros indebidos y venta de información de deudores. Clientes con tarjetas Mastercard recibieron un aviso de bloqueo preventivo para compras en línea y reemisión automática.

El 3 de diciembre, el banco informó por X que la renovación de tarjetas de débito y crédito de "un número muy acotado de clientes" es "exclusivamente preventiva y focalizada". El banco no confirmó un ataque, no informó el número de afectados y no relacionó oficialmente la medida con el allanamiento.

## Por qué importa
Un acceso que parte de una terminal y una credencial legítimas no es bloqueado por los controles perimetrales. Sin un registro de lo que consultó cada sesión, el banco no puede decir cuántos clientes tuvieron datos expuestos, y la reemisión de tarjetas solo atiende parte del riesgo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso indebido desde una terminal interna | Allanamiento judicial y secuestro del equipo | Alta |
| Uso de datos de clientes en fraudes | Versiones no oficiales | Alta, a confirmar |
| Datos de tarjetas expuestos | Reemisión preventiva anunciada por el banco | Media |

## Qué hacer esta semana
1. Activar o revisar el registro de consultas por usuario y por terminal en los sistemas de atención — responsable: seguridad y TI de sucursales.
2. Definir una alerta para volúmenes de consultas fuera de lo normal en una sola terminal o usuario — responsable: SOC.
3. Señal de que funcionó: puedes listar, para cualquier terminal, los registros de clientes consultados en un período.

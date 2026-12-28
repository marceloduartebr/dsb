---
title: "Nexi confirma el robo de datos de tarjetas de 42 mil transacciones, con CVV en algunos casos"
description: "El grupo italiano de pagos cuantifica el incidente, pero no informa cuántas personas fueron afectadas ni por qué los códigos estaban accesibles."
pubDate: 2026-12-28T17:02:52-03:00
sourceName: "Nexi"
sourceUrl: "https://www.nexi.it/it/news/2026/dicembre/informativa-protezione-dati-personali"
cover: "https://covers.duarte.top/covers/20261227-nexi-vazamento-cartoes-1808.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "pagamentos", "italia", "pci dss"]
---

**En una línea:** el volumen es pequeño, pero la presencia del CVV obliga a preguntar dónde estaba ese dato y por qué.

## Qué ocurrió

Nexi detectó el 10 de diciembre de 2026 un acceso no autorizado a uno de sus sistemas. En un aviso del 21 de diciembre, el grupo italiano de pagos confirmó, con un elevado grado de certeza, la sustracción de datos de transacciones, incluidos datos de tarjetas. En un número limitado de casos, el código de seguridad (CVV) también se vio involucrado. En un número aún menor, datos de contacto.

El día 25, la empresa informó que el incidente afectó a cerca de 42 mil transacciones, o el 0,0001% de los cerca de 42 mil millones que procesa por año. Dice haber avisado a los clientes afectados, a las marcas de tarjetas y a las autoridades, incluido el Garante, regulador italiano de protección de datos.

Nexi no informó el número de tarjetas o de personas, el sistema afectado, la forma de entrada ni la duración del acceso. Transacciones no equivalen a tarjetas: la misma tarjeta puede aparecer más de una vez.

## Por qué importa

Según el PCI Security Standards Council, en orientaciones citadas por Agenda Digitale, el CVV no puede guardarse después de la autorización, ni siquiera cifrado. La excepción vale para los emisores y las empresas que les prestan servicio, con una necesidad legítima.

No se sabe si los códigos fueron capturados en tránsito, estaban en un entorno de emisión o quedaron en logs y copias. Por eso, no es posible afirmar que hubo incumplimiento de la norma.

La empresa subraya que la autenticación reforzada impide el uso aislado de esos datos en las transacciones sujetas a ella. El riesgo permanece en las compras que no exigen ese paso y en estafas que usan datos reales para ganar confianza.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Datos de tarjetas | Cerca de 42 mil transacciones, según Nexi | Alta |
| CVV | Número limitado de casos; cantidad no informada | Alta |
| Datos de contacto | Número aún menor de casos | Media |
| Sistema y tiempo de acceso | No informados | En investigación |

## Qué hacer esta semana

1. Buscar números de tarjeta y CVV en logs, bases de prueba y exportaciones — seguridad de datos e ingeniería.
2. Confirmar que el CVV se descarta tras la autorización en cada integración de pago — pagos y cumplimiento PCI.
3. Preguntar a los proveedores de pago qué datos retienen y durante cuánto tiempo — gestión de terceros.
4. Señal de que funcionó: el barrido no encuentra CVV fuera del flujo de autorización, y el resultado queda registrado.

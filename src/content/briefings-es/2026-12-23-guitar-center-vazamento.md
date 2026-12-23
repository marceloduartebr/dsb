---
title: "Guitar Center: datos de tarjetas de 4,37 millones expuestos y cartas recién en la antevíspera de Navidad"
description: "La minorista detectó el incidente el 27 de noviembre, avisó a los estados el 16 de diciembre y no explicó cómo se accedió a los datos."
pubDate: 2026-12-23T08:32:12-03:00
sourceName: "Hackread"
sourceUrl: "https://hackread.com/guitar-center-data-breach-exposes-info-4m-people/"
cover: "https://covers.duarte.top/covers/20261222-guitar-center-vazamento-0735.jpg"
tipo: incidente
pais: us
tags: ["guitar-center", "varejo", "cartoes", "eua"]
---

**En una línea:** 4,37 millones de personas pasaron las compras de fin de año sin un aviso individual de que sus datos de pago estaban expuestos.

## Qué ocurrió
Guitar Center, minorista estadounidense de instrumentos musicales, comunicó a autoridades estatales de EE. UU. una filtración que afecta a 4.372.397 personas, cifra que consta en el registro del Departamento de Justicia de Oregón. El mismo registro indica el descubrimiento el 27 de noviembre de 2026, la comunicación al estado el 16 de diciembre y el envío de los avisos el 23 de diciembre.

Según Hackread, con base en el documento de Massachusetts, quedaron expuestos códigos de cuentas financieras, números de tarjetas de crédito y débito e información de esas cuentas. En Vermont, los residentes afectados son 8.631. La empresa ofrece 12 meses de monitoreo de crédito.

Aún no se sabe cómo entró el atacante, durante cuánto tiempo tuvo acceso, si los datos provienen de la tienda en línea, de las tiendas físicas o de otro sistema, ni quién es el responsable. Los registros públicos consultados no aclaran si quedaron expuestos los códigos de seguridad de las tarjetas.

## Por qué importa
Entre el descubrimiento y la fecha prevista para las cartas pasan 26 días, justo en el período de compras de fin de año. El dato de una tarjeta pierde valor cuando la tarjeta se bloquea, y por eso pesa el tiempo de aviso. La otra pregunta es de inventario: cuántos números de tarjeta conservaba la empresa, en qué sistemas y por qué motivo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Exposición de números de tarjetas y cuentas | Registros estatales, según Hackread | Crítica |
| Intervalo de 26 días hasta el aviso individual | Registro del Departamento de Justicia de Oregón | Alta |
| Origen y duración del acceso desconocidos | Ausentes de los registros públicos | Alta |

## Qué hacer esta semana
1. Buscar números de tarjeta fuera del entorno de pago: informes, copias de seguridad, logs y hojas de cálculo. Responsable: seguridad y dueños de los datos.
2. Eliminar o tokenizar lo que no tenga una justificación de negocio registrada. Responsable: pagos y compliance.
3. Señal de que funcionó: un nuevo escaneo no encuentra números de tarjeta legibles fuera del alcance de PCI DSS.

---
title: "37signals: una clave en código público expone datos de 76 mil cuentas"
description: "La clave estuvo pública durante más de un año. Los registros alcanzan cerca de un mes."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "37signals"
sourceUrl: "https://37signals.com/notice/2026-12-30"
cover: "https://covers.duarte.top/covers/20261231-37signals-chave-exposta-0853.jpg"
tipo: incidente
pais: us
tags: ["37signals", "basecamp", "credenciais", "vazamento", "logs"]
---

**En una línea:** la clave estuvo expuesta durante más de un año, y la empresa solo puede verificar el último mes.

## Qué ocurrió
37signals, dueña de Basecamp y HEY, informó que el 30 de diciembre de 2026 alguien usó una de sus claves internas para leer datos de cerca de 76 mil cuentas de Basecamp, HEY, Fizzy y productos más antiguos. La propia empresa había publicado la clave por error en código público.

En todas las cuentas afectadas se leyeron el nombre y el correo electrónico del titular, el nombre de la cuenta, el plan y la fecha de apertura. En algunas, también la fecha de renovación, fechas e importes de facturas, dirección de facturación, último uso, marca, cuatro últimos dígitos y vencimiento de la tarjeta, además de notas internas del equipo.

Según 37signals, no hubo acceso a contraseñas, números completos de tarjeta ni al contenido que los clientes guardan en los productos, y no se encontraron cambios en las cuentas.

La clave fue desactivada el mismo día, pero llevaba pública más de un año. Los registros cubren cerca de un mes y no muestran uso externo antes del 30 de diciembre. Sobre el período anterior, la empresa dice que no puede descartarlo. Cambió la clave, limitó desde dónde pueden usarse las claves del sistema de cobro y está notificando a autoridades de protección de datos.

## Por qué importa
La cifra de 76 mil describe lo que los registros muestran el 30 de diciembre. Para los meses sin registro, no hay cómo confirmar ni negar otro acceso. Cuando la credencial vive más que el registro de su uso, parte de la investigación ya nace sin respuesta.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Clave interna publicada en código público | Aviso de 37signals | Crítica |
| Registros de cerca de un mes para más de un año de exposición | Aviso de 37signals | Alta |
| Datos de cuenta y cobro útiles para phishing | Aviso de 37signals | Alta |

## Qué hacer esta semana
1. Buscar claves y tokens en repositorios públicos, incluido el historial de commits, y revocar lo que aparezca — responsable: ingeniería y seguridad.
2. Comparar la antigüedad de cada clave con acceso a datos de clientes con la retención de los registros correspondientes — responsable: seguridad.
3. Señal de que funcionó: ninguna clave activa es más antigua que el registro que documenta su uso.

---
title: "Cegid: ataque al eslabón entre la contabilidad y el banco"
description: "Dos plataformas fuera de servicio, intentos de prueba en cuentas de Qonto y ningún sistema del banco digital vulnerado."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/hackers-test-bank-accounts-after-cyberattack-on-french-accounting-firm"
cover: "https://covers.duarte.top/covers/20261223-post-347-1252.jpg"
tipo: incidente
pais: eu
tags: ["ciberataque", "terceiros", "financeiro", "pagamentos", "franca"]
---

**En una línea:** se llegó a la cuenta por la conexión con el proveedor, sin intrusión en los sistemas de la institución financiera.

## Qué ocurrió
La francesa Cegid, de software de contabilidad y nómina, confirmó el 22 de diciembre de 2026 que investiga un problema de seguridad en los servicios CRB (Cegid Relations Bancaires) y CSB (Cegid Serveur Bancaire). Estos llevan extractos y órdenes de pago entre los bancos y el software contable de las empresas. Cegid retiró de servicio las dos plataformas por precaución.

Qonto, que usa esa conexión, dijo a The Record que Cegid detectó el incidente el 20 de diciembre y que hubo "intentos de prueba de bajo valor" en un número "muy limitado" de cuentas, realizados a través del enlace con Cegid. Qonto afirma que sus sistemas no fueron comprometidos, no dice si algún intento tuvo éxito y suspendió la conexión. La interrupción alcanza a cerca del 3% de sus más de 750 mil clientes, es decir, 22 mil pequeñas empresas y autónomos.

Thémis Banque también suspendió el acceso en línea tras un incidente en un proveedor que no nombró. Según Lyon Mag, las dos instituciones dicen no haber constatado fuga de datos hasta ahora. Cegid no informó el alcance del acceso ni el plazo de retorno.

## Por qué importa
Un conector financiero acumula dos permisos sensibles: leer extractos y enviar órdenes de pago. Quien lo controla puede actuar dentro de lo que el cliente ya autorizó. El corte llegó en la última semana completa del año, y las empresas afectadas se quedaron sin sincronizar transacciones ni pagar por esa vía.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Problema de seguridad en CRB y CSB | Declaración de Cegid | Alta |
| Intentos de prueba en cuentas por la conexión | Declaración de Qonto a The Record | Alta |
| Alcance del acceso y retorno sin definir | Cegid y Qonto | Media |

## Qué hacer esta semana
1. Enumerar los conectores que leen extractos o inician pagos, con el permiso de cada uno — responsable: tesorería, con seguridad.
2. Separar lectura y pago donde sea posible y exigir aprobación fuera del conector para nuevos beneficiarios — responsable: tesorería.
3. Buscar transacciones de bajo valor no reconocidas desde el 20 de diciembre, si se usa CRB o CSB — responsable: finanzas.
4. Señal de que funcionó: la empresa logra desconectar un conector y aun así pagar la nómina por otro canal.

---
title: "MoneyGram pagará US$ 5 millones por fallas en el restablecimiento de MFA por el soporte"
description: "El regulador de Nueva York concluye que impostores convencieron al soporte tercerizado de restablecer contraseñas y MFA de empleados en 2024."
pubDate: 2026-12-25T08:32:25-03:00
sourceName: "NYDFS"
sourceUrl: "https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20261223"
cover: "https://covers.duarte.top/covers/20261225-moneygram-multa-mfa-0755.jpg"
tipo: noticia
pais: us
tags: ["regulacao", "mfa", "terceiros", "estados-unidos"]
---

**En una línea:** el MFA existía, pero el proceso para restablecerlo aceptaba información que un impostor podía descubrir.

## Qué ocurrió

El Departamento de Servicios Financieros de Nueva York (NYDFS) anunció el 23 de diciembre de 2026 que MoneyGram Payment Services pagará una multa de US$ 5 millones por infracciones de la norma de ciberseguridad del estado (23 NYCRR Part 500).

En septiembre de 2024, un invasor se hizo pasar por empleados y convenció al soporte de TI de restablecer contraseñas y credenciales de MFA de varias cuentas. Después obtuvo acceso amplio a los sistemas y a la red interna, comprometió cuentas con privilegios administrativos y extrajo información de residentes de Nueva York, incluidos números de Social Security.

El regulador señaló tres fallas: procedimiento deficiente de restablecimiento de MFA, política inadecuada de evaluación de riesgos y aplicación insuficiente de la política de terceros, sin evaluar el riesgo del proveedor que prestaba el soporte de TI.

Según ComplexDiscovery, que analizó la orden, el restablecimiento exigía el nombre de usuario y dos de tres datos: nombre del jefe, correo electrónico o teléfono de contacto. La orden no informa cuántas personas fueron afectadas ni dice si la empresa admite las conclusiones. A The Record, MoneyGram le dijo estar satisfecha de haber resuelto el caso y que concluyó la remediación.

## Por qué importa

El regulador trató el restablecimiento por el soporte como parte del propio control de MFA. Si la recuperación acepta solo información, el segundo factor deja de existir para quien sepa responder.

La decisión también refuerza que contratar el soporte de un tercero no transfiere la responsabilidad: la multa es de la empresa regulada.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ingeniería social en el soporte | Confirmada por el NYDFS | Alta |
| Restablecimiento de MFA sin prueba de posesión | Procedimiento considerado deficiente | Alta |
| Proveedor de soporte sin evaluación de riesgo | Señalado por el NYDFS | Alta |
| Extracción de datos personales | Confirmada; total de afectados no informado | Alta |

## Qué hacer esta semana

1. Llamar al propio soporte y probar el restablecimiento de MFA de una cuenta de prueba — seguridad.
2. Exigir prueba de posesión o verificación por un canal ya registrado, con doble aprobación para cuentas privilegiadas — identidad y acceso.
3. Incluir al proveedor de soporte en la evaluación de riesgos, con registro y fecha — gestión de terceros.
4. Señal de que funcionó: ningún restablecimiento se completa solo con nombre, correo electrónico, teléfono o nombre del jefe.

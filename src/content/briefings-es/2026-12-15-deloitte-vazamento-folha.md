---
title: "Deloitte tardó 80 días en avisar a empleados sobre una filtración de datos de nómina"
description: "Se accedió a SSN, cuentas bancarias y salarios de empleados en EE. UU.; la empresa aún no dice cuántos fueron afectados."
pubDate: 2026-12-15T08:31:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://securityweek.com/deloitte-notifies-us-employees-of-payroll-data-breach"
cover: "https://covers.duarte.top/covers/20261214-deloitte-vazamento-folha-1231.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "folha-de-pagamento", "eua", "dados-pessoais"]
---

**En una línea:** descubrir el acceso fue rápido; saber qué había en esos registros llevó casi dos meses.

## Qué ocurrió
Deloitte comenzó a notificar a empleados en Estados Unidos sobre un acceso no autorizado a "datos internos de registros de nómina". Según SecurityWeek, el incidente se identificó el 21 de septiembre; el 12 de noviembre la investigación concluyó que datos personales y financieros pueden haber sido comprometidos; los correos a los empleados salieron el 10 de diciembre, 80 días después del descubrimiento, y un modelo de notificación se registró ante la Fiscalía General de California el 11 de diciembre.

Los datos incluyen nombres, números de Seguro Social, fechas de nacimiento, números de cuentas bancarias y de ruteo, números de tarjetas corporativas (sin vencimiento ni código) e información de remuneración. La empresa no informó cuántas personas fueron afectadas ni cómo ocurrió el acceso, y dice que los datos y sistemas de clientes no fueron alcanzados. El grupo The Gentlemen afirmó en octubre haber invadido Deloitte; no está claro si la afirmación se refiere a este incidente, y la empresa no la confirmó.

## Por qué importa
Los datos de nómina combinan identidad, cuenta bancaria y salario en el mismo registro: el kit completo para fraude e ingeniería social contra empleados. Y el intervalo entre detectar y entender el alcance muestra que la pregunta difícil fue "qué había ahí".

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso a registros de nómina | Notificación a la Fiscalía General de California | Alta |
| Fraude bancario y de identidad | SSN y cuentas bancarias en el conjunto expuesto | Alta |
| Estafas contra empleados | Salarios y datos de tarjeta corporativa expuestos | Media |

## Qué hacer esta semana
1. Mapear dónde viven copias de datos de nómina (RR. HH., contabilidad, exportaciones, planillas) — responsable: RR. HH. y seguridad de la información.
2. Restringir y registrar los accesos a esos repositorios, con alerta para lectura masiva — responsable: seguridad.
3. Señal de que funcionó: poder decir en horas, no en semanas, qué campos y cuántas personas hay en cada lugar.

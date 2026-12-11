---
title: "Intrusión en SHIFTS deja fuera de línea los pagos de embajadas de EE. UU. y expone el límite de la etiqueta 'no clasificado'"
description: "El sistema que paga a diplomáticos y agentes en el exterior lleva dos semanas fuera de línea, y el Departamento de Estado no dice si salieron datos."
pubDate: 2026-12-11T08:34:00-03:00
sourceName: "NBC News"
sourceUrl: "https://www.nbcnews.com/politics/national-security/state-department-payment-tool-shuts-hack-sources-say-rcna613305"
cover: "https://covers.duarte.top/covers/20261211-state-dept-shifts-invasao-0730.jpg"
tipo: incidente
pais: us
tags: ["ataque-hacker", "governo", "estados-unidos", "dados-de-pagamento"]
---

**En una línea:** un sistema "no clasificado" de pagos puede revelar, por agregación, quién está dónde, y el gobierno aún no dice qué fue accedido.

## Qué ocurrió
NBC News reveló el 7 de diciembre, con base en dos fuentes, que unos atacantes entraron unas dos semanas antes en SHIFTS, la plataforma no clasificada que usan las embajadas de EE. UU. para pagar vivienda, transporte, colegiaturas y salarios de diplomáticos y personal en el exterior. Según el reportaje, el sistema también procesa pagos de funcionarios de la CIA, del FBI y del Departamento de Defensa fuera del país.

El Departamento de Estado confirmó actividad potencialmente inapropiada en un sistema no clasificado. Un funcionario dijo que la intrusión se identificó rápidamente y que la vulnerabilidad fue corregida. El departamento no informó la autoría ni si se llevaron datos. SHIFTS sigue fuera de línea, con una solución provisional para mantener los pagos. No hay prueba pública que vincule el caso con otras intrusiones atribuidas a China.

## Por qué importa
Los datos de pago, domicilio y cuenta bancaria parecen de baja sensibilidad cuando se ven campo por campo. Agregados, pueden identificar la asignación de personal e incluso coberturas de servicios de inteligencia. La clasificación por sistema no captura ese riesgo de inferencia.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso indebido a SHIFTS | Confirmado por el Departamento de Estado | Alta |
| Exfiltración de datos de pagos y cuentas | Ni confirmada ni descartada | Por confirmar |
| Inferencia de asignaciones y coberturas a partir de los pagos | Riesgo señalado por una fuente del reportaje | Alta |

## Qué hacer esta semana
1. Revisar la clasificación de los sistemas de nómina, beneficios y reembolsos considerando lo que los datos revelan combinados — responsable: gobierno de datos.
2. Mapear quién accede a esas bases y qué integraciones exportan datos fuera de ellas — responsable: IAM con RR. HH.
3. Señal de que funcionó: la empresa sabe decir qué inferencias sensibles permitiría una filtración de la nómina.

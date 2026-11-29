---
title: "College Board confirma intrusión vía registro e investiga a proveedor que guarda solicitudes de becas"
description: "Los atacantes usaron IA para encontrar una falla en el registro y llegar a cuentas de estudiantes; el tercero con declaraciones de impuestos también fue afectado."
pubDate: 2026-11-29T17:02:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/college-board-confirms-data-breach-after-unauthorized-password-changes/"
cover: "https://covers.duarte.top/covers/20261128-college-board-vazamento-1732.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "terceiros", "educacao", "estados-unidos"]
---

**En una línea:** las calificaciones están protegidas, pero lo que preocupa a las familias son los documentos fiscales que estaban con un proveedor también vulnerado.

## Qué ocurrió
College Board, que aplica el SAT y los exámenes AP en EE. UU., confirmó el 28/11/2026 una filtración de datos. Según la organización, los atacantes usaron herramientas de IA para encontrar una vulnerabilidad en la página de registro de cuentas profesionales, iniciaron restablecimientos de contraseña de estudiantes durante el feriado de Acción de Gracias y accedieron a nombres y correos de registro. Un proveedor externo que almacena las solicitudes de becas (CSS Profile) sufrió una intrusión separada en el mismo período, que la entidad cree que está vinculada al ataque. Los nuevos registros y el CSS Profile fueron suspendidos; no se divulgó el número de cuentas afectadas.

## Por qué importa
CSS Profile e IDOC reciben SSN, ingresos familiares, patrimonio y declaraciones de impuestos. La base de calificaciones y preguntas quedó intacta, según la entidad, pero lo que se accedió en el proveedor sigue en investigación, a pocos días de los plazos de becas (1 de diciembre) y del SAT del 5 de diciembre.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
|---|---|---|
| Falla en el registro de cuentas profesionales | Confirmada por College Board a BleepingComputer | Alta |
| Toma de cuentas por restablecimiento de contraseña | Relatos de estudiantes y confirmación de la entidad | Alta |
| Intrusión en el proveedor de solicitudes de becas | Confirmada; alcance en investigación | Crítica |

## Qué hacer esta semana
1. Listar qué terceros guardan documentos de clientes y qué tipos de datos recibe cada uno — responsable: privacidad/DPO.
2. Revisar los flujos de registro y restablecimiento de contraseña con pruebas automatizadas de abuso — responsable: seguridad de aplicaciones.
3. Señal de que funcionó: en un incidente simulado en el proveedor, la lista de registros afectados sale en horas, no en semanas.

---
title: "El Departamento de Justicia de EE. UU. sufre la invasión de un sistema heredado de alertas vía NemesIIS"
description: "El sistema estaba siendo desactivado, pero aún guardaba teléfonos y mensajes de funcionarios federales."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "Politico"
sourceUrl: "https://www.politico.com/news/2026/12/16/doj-cyberattack-legacy-system-ai-microsoft-01216051"
cover: "https://covers.duarte.top/covers/20261217-departamento-de-justica-eua-invasao-0805.jpg"
tipo: incidente
pais: us
tags: ["invasao", "setor-publico", "ia", "nemesiis", "eua"]
---

**En una línea:** un sistema en desactivación seguía expuesto y con datos de funcionarios, y por él entró una campaña automatizada con IA en el Departamento de Justicia de EE. UU.

## Qué ocurrió
El Departamento de Justicia (DOJ) de EE. UU. confirmó a Politico, el 16 de diciembre, que sufrió una invasión en un "sistema heredado que estaba siendo desactivado". Según Forbes, se trata del sistema usado para enviar comunicados de emergencia a funcionarios federales, operado por la oficina del CIO del departamento.

La empresa israelí Gambit Security encontró los registros de los atacantes en un servidor que ejecutaba Artex, un framework que coordina modelos de IA en ataques de varias etapas. Según esos registros, los intrusos accedieron a bases que parecen contener números de teléfono y mensajes de texto de funcionarios federales. El DOJ no confirmó el robo de datos, dice que no hubo una interrupción relevante de los servicios y que aún investiga el alcance.

La entrada fue NemesIIS (CVE-2026-142748, CVSS 9,8), una falla de ejecución remota de código sin inicio de sesión en ASP.NET clásico sobre IIS, corregida por Microsoft el 8 de diciembre. La misma ola alcanzó a otros organismos federales, entre ellos la NASA, el Departamento de Energía y la oficina de patentes (USPTO), según Reuters (14/12).

## Por qué importa
Los sistemas en desactivación salen de la fila de parches y del radar de los equipos, pero no salen de internet ni pierden los datos que acumularon. Una campaña que usa IA para barrer objetivos y encadenar etapas convierte ese olvido en acceso en pocas horas. El dato expuesto aquí (teléfono y mensajes de quienes trabajan en seguridad pública) sirve para ingeniería social y no puede cambiarse como una contraseña.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| RCE sin inicio de sesión en IIS (NemesIIS) | CVE-2026-142748, CVSS 9,8, parche del 8/12, explotación activa | Crítica |
| Sistema heredado aún expuesto | DOJ: "sistema heredado que estaba siendo desactivado" | Alta |
| Datos de contacto y mensajes de funcionarios | Registros de los atacantes analizados por Gambit Security | Alta |
| Automatización con IA | Artex coordinando modelos de IA en la campaña | Alta |

## Qué hacer esta semana
1. Listar los sistemas en desactivación que siguen en internet y confirmar si recibieron el parche de NemesIIS — infraestructura.
2. Mapear qué datos personales guarda aún cada uno de esos sistemas y decidir entre migrar, borrar o aislar — privacidad y dueño del sistema.
3. Señal de que funcionó: ningún sistema marcado como "en desactivación" con datos personales y un puerto abierto a internet.

---
title: "Foxconn confirma intrusión después de que un grupo pidiera US$ 15 millones por 55 GB de datos"
description: "La operación sigue normal, pero la empresa aún no ha dicho qué datos de empleados y proveedores salieron de los servidores."
pubDate: 2026-12-03T17:06:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/foxconn-confirms-security-breach-after-hackers-demand-15-million/"
cover: "https://covers.duarte.top/covers/20261203-foxconn-vazamento-0801.jpg"
tipo: incidente
pais: global
tags: ["extorsao", "vazamento", "manufatura", "dados-de-funcionarios"]
---

**En una línea:** la extorsión sin cifrado no detiene la fábrica, pero deja a la empresa sin poder decir, en público, qué datos personales perdió.

## Qué ocurrió
El 29 de noviembre, el grupo WhiteArmor afirmó en su sitio de filtraciones haber robado 55 GB de datos de Foxconn (Hon Hai), unos 30.120 archivos, y pidió US$ 15 millones en bitcoin, con plazo hasta el 19 de diciembre para publicar el material. Según el grupo, los archivos incluyen registros de reclutamiento y de empleados (número de identidad china, teléfono, domicilio), datos de proveedores, registros de acceso a las fábricas e información de licitaciones. Foxconn confirmó el incidente: dice que no detectó cifrado malicioso, que los sistemas de TI siguen operando, que aisló los servidores comprometidos y corrigió las vulnerabilidades, sin impacto material en las finanzas. La empresa no confirmó el tipo ni el volumen de los datos. El mismo grupo ya había exigido US$ 5 millones a Maersk por 100 GB que dice haberse llevado.

## Por qué importa
La extorsión por robo de datos, sin ransomware, mantiene la operación en pie y traslada todo el riesgo a las personas cuyos datos estaban en los servidores: candidatos, empleados y proveedores. Los documentos de identidad y los domicilios no se cambian como una contraseña. Y los datos de licitaciones y de acceso a las fábricas interesan a competidores y a criminales.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Robo de datos para extorsión | Reivindicación de WhiteArmor y confirmación del incidente por Foxconn | Alta |
| Exposición de datos de empleados y candidatos | Lista de archivos alegada por el grupo (no confirmada por la empresa) | Alta |
| Datos de proveedores y de licitaciones | Alegación del grupo | Media |
| Vulnerabilidad explotada en servidores | Foxconn dice haber corregido las fallas, sin detallar | Media |

## Qué hacer esta semana
1. Listar qué servidores guardan datos de RR. HH., reclutamiento y acceso físico, y quién es el responsable de cada uno — CISO con RR. HH.
2. Revisar el plazo de retención de los registros de candidatos no contratados y borrar lo que superó el plazo — DPO.
3. Señal de que funcionó: ante un servidor aislado, el equipo responde en horas, no en semanas, qué categorías de datos personales había en él.

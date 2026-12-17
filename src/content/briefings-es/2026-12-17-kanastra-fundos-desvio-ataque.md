---
title: "Fondos pierden R$ 8 millones en tres horas con una credencial administrativa comprometida"
description: "La Policía Civil de São Paulo detiene a sospechosos de desviar dinero de ocho fondos usando un inicio de sesión legítimo de administrador."
pubDate: 2026-12-17T12:31:00-03:00
sourceName: "CNN Brasil"
sourceUrl: "https://www.cnnbrasil.com.br/nacional/sudeste/sp/sp-operacao-mira-grupo-que-desviou-r-8-milhoes-de-fundos-de-investimento/"
cover: "https://covers.duarte.top/covers/20261217-operacao-ciber-noel-fundos-1209.jpg"
tipo: incidente
pais: br
tags: ["credenciais", "fraude", "fundos", "criptoativos", "brasil"]
---

**En una línea:** con una credencial administrativa válida, el intruso parecía un usuario legítimo hasta que el dinero salió.

## Qué ocurrió
El 17 de diciembre de 2026, la 4.ª DCCiber del Deic, de la Policía Civil de São Paulo, lanzó la Operación Ciber Noel contra un grupo sospechoso de invadir, el 19 de agosto, la infraestructura de una institución que administra cuentas de fondos de inversión, identificada por la prensa como Kanastra. Según CNN Brasil, los delincuentes usaron credenciales administrativas comprometidas e hicieron 19 transferencias indebidas en unas tres horas, retirando R$ 8.025.982,73 de ocho fondos hacia seis destinatarios. Más de R$ 5 millones fueron a una empresa intermediaria, engañada en una videollamada por delincuentes que se hicieron pasar por gestores de uno de los fondos. El dinero se convirtió en criptoactivos y se repartió en varias billeteras; cerca de R$ 2,4 millones fueron bloqueados por orden judicial. La operación cumple 13 órdenes de allanamiento e incautación y 4 de prisión preventiva en São Paulo, Goiás y Ceará. La institución no se pronunció en el reportaje.

## Por qué importa
El acceso se hizo con una credencial válida, y el intruso además alteró registros internos para dificultar la recuperación. Los controles de autenticación no distinguen a un administrador legítimo de quien le robó el inicio de sesión. Lo que los distingue es saber qué suele hacer esa cuenta.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Credencial administrativa comprometida | Policía Civil de SP, vía CNN Brasil | Crítica |
| Movimiento rápido sin bloqueo | 19 transferencias en unas tres horas | Alta |
| Ingeniería social con videollamada | Empresa intermediaria engañada | Alta |
| Alteración de registros internos | Relato de la policía | Alta |

## Qué hacer esta semana
1. Inventariar las cuentas con poder para mover recursos o alterar registros y revisar quién las usa — responsable: seguridad de la información.
2. Crear alertas por volumen o destino de operaciones fuera del patrón de cada cuenta privilegiada — responsable: SOC.
3. Señal de que funcionó: una prueba con operaciones atípicas de una cuenta administrativa genera una alerta en minutos.

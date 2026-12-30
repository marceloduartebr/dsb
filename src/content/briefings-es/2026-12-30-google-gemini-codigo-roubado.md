---
title: "Google confirma el robo de código de dos modelos Gemini 4"
description: "El intruso se llevó código desde un entorno de pruebas, por una falla vinculada a la credencial de un empleado."
pubDate: 2026-12-30T12:33:50-03:00
sourceName: "Google"
sourceUrl: "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/"
cover: "https://covers.duarte.top/covers/20261229-google-gemini-codigo-roubado-1816.jpg"
tipo: incidente
pais: us
tags: ["roubo-de-codigo", "credenciais", "ia", "estados-unidos"]
---

**En una línea:** un entorno de pruebas que guarda un activo de producción necesita el mismo control que la producción.

## Qué ocurrió
Google informó el 29 de diciembre de 2026 que sufrió una intrusión los días 24 y 25 en un entorno de pruebas aislado, en la nube, que alojaba modelos Gemini. Según la empresa, el intruso explotó una vulnerabilidad relacionada con la credencial de un empleado y obtuvo copias de código de versiones de dos modelos ya disponibles al público, Gemini 4 Hydrogen y Gemini 4 Carbon.

El acceso fue bloqueado. Google dice que no hay señales de adulteración de los modelos, de participación interna ni de acceso a datos de clientes, de usuarios o de entrenamiento. Tampoco vio indicios de acceso a otros modelos, incluidos los que aún no se han lanzado.

El mismo día, Alphabet, matriz de Google, registró el caso ante la SEC en un formulario 8-K, en el ítem 1.05, usado para incidentes de ciberseguridad materiales. La empresa trabaja con las autoridades para identificar al responsable.

El comunicado no explica cuál era la vulnerabilidad, cómo se detectó la intrusión ni si se copiaron los pesos de los modelos. El texto habla solo de código.

## Por qué importa
El entorno era de pruebas, pero lo que contenía era propiedad intelectual de productos en uso. La etiqueta del entorno dice poco sobre el valor de lo que se guarda en él.

El caso también muestra la diferencia entre contener y dimensionar. Bloquear el acceso pone fin a la intrusión. Afirmar que los datos de clientes quedaron fuera exige saber qué se guardaba allí y qué alcanzaba cada credencial.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Falla relacionada con la credencial de un empleado | Comunicado de Google, sin detalle técnico | Alta |
| Copia de código de dos modelos | Confirmada por Google | Alta |
| Acceso a datos de clientes, usuarios o entrenamiento | Google dice que no hay señales | En investigación |

## Qué hacer esta semana
1. Listar los entornos de prueba que guardan código, modelos o copias de datos reales, y quién es el responsable de cada uno — responsable: ingeniería y seguridad.
2. Revisar qué credenciales de empleados llegan a esos entornos, con validez corta, MFA y alerta por copia en volumen, incluso en feriados — responsable: identidad y SOC.
3. Señal de que funcionó: para cualquier entorno de prueba, el equipo responde en minutos qué hay en él y quién accedió en los últimos siete días.

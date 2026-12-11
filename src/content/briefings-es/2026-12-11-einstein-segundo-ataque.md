---
title: "Einstein confirma un segundo ataque en dos meses, ahora con datos fuera del historial clínico"
description: "Recetas, órdenes de exámenes y datos autodeclarados salieron de archivos de apoyo, y el hospital aún no conoce el volumen."
pubDate: 2026-12-11T08:32:00-03:00
sourceName: "ANTI/HYPE"
sourceUrl: "https://antihype.com.br/c/seguranca/einstein-segundo-ataque-hacker-dados-pacientes/"
cover: "https://covers.duarte.top/covers/20261210-einstein-segundo-ataque-0801.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "saude", "extorsao", "lgpd", "brasil"]
---

**En una línea:** el historial clínico puede estar intacto y, aun así, el dato de salud haber salido por documentos de apoyo que nadie inventarió.

## Qué ocurrió
El 9 de diciembre de 2026, el Hospital Israelita Albert Einstein, de São Paulo, confirmó en un comunicado que la investigación con peritos independientes constató el acceso y la obtención no autorizados de archivos de parte de su base de datos. El equipo de seguridad supo del caso el 2 de diciembre, por un mensaje de extorsión publicado por un grupo criminal.

Según el comunicado, los archivos incluyen nombre, CPF, correo electrónico, teléfono y fecha de nacimiento; documentos de atención, órdenes de exámenes y recetas; y datos de procesos de selección y de inscripciones en cursos. Parte de los documentos contenía género, etnia y religión autodeclarados. El hospital afirma que no identificó acceso al historial clínico electrónico ni a los resultados de exámenes, que la atención no se vio afectada y que informó a la ANPD y a la Policía Federal. Las personas afectadas identificadas reciben un aviso individual por correo electrónico.

El grupo WhiteArmor afirma tener 164 GB y cerca de 225 mil registros con CPF y pide el equivalente a US$ 12 millones en bitcoin. El hospital no confirmó el volumen ni comentó el rescate. El 8 de octubre, el Einstein había confirmado otro acceso indebido a la base de pacientes, vinculado a una operación de la PF en Joinville (SC); no se sabe si los dos casos están relacionados.

## Por qué importa
El dato de salud es dato sensible según la LGPD, y la religión y la etnia también. Ninguno de ellos puede cambiarse después de la filtración. El caso muestra que proteger el sistema principal no basta cuando copias del mismo dato viven en documentos, adjuntos y sistemas de apoyo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Extracción de archivos de apoyo (atención, exámenes, recetas) | Comunicado del hospital del 9/12 | Alta |
| Datos sensibles autodeclarados (religión, etnia, género) | Comunicado del hospital | Alta |
| Extorsión y posible publicación | Afirmación de WhiteArmor, no confirmada | Alta |
| Estafas en nombre del hospital con datos reales | Alerta del propio hospital | Media |

## Qué hacer esta semana
1. Mapear dónde existen documentos con datos de salud o datos sensibles fuera del sistema oficial (carpetas, correo, digitalización) — responsable: DPO con TI.
2. Preparar la notificación por titular a partir de lo que había en cada archivo, no por estimación — responsable: jurídico y privacidad.
3. Señal de que funcionó: poder responder, en horas, qué titulares tenían datos en un conjunto de archivos específico.

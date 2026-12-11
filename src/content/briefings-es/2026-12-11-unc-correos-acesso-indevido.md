---
title: "UNC: cerca de 1.500 correos institucionales vulnerados, y quien lo notó fue una alumna"
description: "Un estudiante de la UTN es imputado por acceder a cuentas de alumnas de la UNC; los registros mostraban miles de intentos, pero nadie los miraba."
pubDate: 2026-12-11T12:35:00-03:00
sourceName: "Perfil Córdoba"
sourceUrl: "https://www.perfil.com/cordoba/estudiante-de-la-utn-es-investigado-por-un-hackeo-masivo-de-correos-electronicos-de-la-unc-aIvXn1Y2SXDp"
cover: "https://covers.duarte.top/covers/20261210-unc-correos-acesso-indevido-1744.jpg"
tipo: incidente
pais: ar
tags: ["acesso-indevido", "identidade", "argentina", "universidade"]
---

**En una línea:** los registros de acceso mostraban miles de intentos contra cuentas de la UNC, pero la alarma fue una denuncia individual.

## Qué ocurrió
Según Perfil Córdoba (7 y 8/12/2026), la Fiscalía de Cibercrimen de Córdoba (fiscal Franco Pilnik) imputó a un estudiante de 22 años de Ingeniería en Sistemas de la UTN, Facultad Regional Córdoba, por interceptación de telecomunicaciones, acceso indebido a sistema informático y daño informático. Se detectaron cerca de 1.500 intromisiones en cuentas institucionales @mi.unc.edu.ar e intentos contra otras 12 mil; el 98% de las personas afectadas serían mujeres. Los accesos alcanzaron archivos personales en Google Drive y hubo descarga de imágenes. El estudiante está detenido desde el 15 de octubre; la defensa pidió el cese de la prisión.

## Por qué importa
La UNC afirma que sus sistemas centrales y el sistema Guaraní no fueron comprometidos: se quebraron las contraseñas de los usuarios. El caso salió a la luz solo porque una alumna sospechó de un acceso a su propia cuenta y lo denunció. Al revisar los registros de esa cuenta, la Prosecretaría de Informática encontró miles de intentos contra otras cuentas desde el mismo origen.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Contraseñas débiles o reutilizadas en correo institucional | ~1.500 cuentas accedidas, 12 mil intentadas | Alta |
| Detección que depende de la denuncia del usuario | El caso empezó por una denuncia individual | Alta |
| Datos personales en la nube vinculados a la cuenta | Acceso a archivos en Google Drive y descarga de imágenes | Alta |

## Qué hacer esta semana
1. Activar una alerta por volumen anormal de fallos de inicio de sesión por origen en las cuentas corporativas — responsable: equipo de identidad.
2. Exigir MFA en las cuentas que dan acceso al drive y a la recuperación de contraseña — responsable: TI.
3. Señal de que funcionó: una ráfaga de intentos genera una alerta antes de cualquier reclamo de un usuario.

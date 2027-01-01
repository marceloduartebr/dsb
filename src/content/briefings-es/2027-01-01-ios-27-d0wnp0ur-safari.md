---
title: "d0wnp0ur: un kit de ataque a iOS 27 llega a sitios reales 14 horas después del exploit público"
description: "La falla de Safari ya tenía corrección desde hacía dos semanas; los investigadores ven cómo el kit se monta en vivo."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "iVerify"
sourceUrl: "https://www.iverify.com/blog/attackers-build-d0wnp0ur-ios-27-exploit-kit"
cover: "https://covers.duarte.top/covers/20261231-ios-27-d0wnp0ur-safari-1743.jpg"
tipo: vulnerabilidades
pais: global
tags: ["ios", "safari", "exploit-kit", "dispositivos-moveis"]
---

**En una línea:** la corrección existía desde hacía dos semanas, pero el kit de ataque llegó a sitios reales cerca de 14 horas después de que el exploit se hiciera público.

## Qué ocurrió

Investigadores de Report URI e iVerify encontraron el 28/12/2026 un kit de ataque a iOS 27, bautizado como d0wnp0ur, en un número pequeño de sitios. Basta con abrir la página en un iPhone vulnerable para que se entregue el código.

El kit usa la CVE-2026-132519, en Safari, y la CVE-2026-113897, para leer archivos fuera del navegador. La corrección de la primera fue listada por Apple el 14/12. Un exploit funcional se publicó el 27/12, y cerca de 14 horas después ya estaba en uso.

El código aún es inestable. En iOS 27.0.1, en un iPhone virtual, leyó y envió un archivo inofensivo del sistema en 3 de 21 intentos. Los atacantes modificaron el kit al menos 449 veces hasta la noche del 30/12.

iVerify afirma no haber visto que el kit se llevara cookies, mensajes o contraseñas de ningún dispositivo. En laboratorio, una versión con una pequeña modificación logró leer cookies de Safari. No se conoce el número de víctimas.

## Por qué importa

Una cookie de sesión válida puede abrir una cuenta ya autenticada, sin pedir contraseña ni segundo factor. Si el iPhone accede al correo y a los sistemas de la empresa, la sesión abierta en él también le interesa al atacante.

El intervalo es la otra alerta. La empresa que da dos o más semanas para actualizar los móviles quedó expuesta cuando salió el exploit.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Safari en iOS 27.0 a 27.2.1 | CVE-2026-132519 en uso en sitios reales; explotación inestable | Alta |
| Cookies de sesión | Lectura lograda en laboratorio con el kit modificado; sin robo observado | Alta |
| Sitios que cargan el script | Número pequeño observado; algunos pueden estar comprometidos | Media |

## Qué hacer esta semana

1. Exigir iOS y iPadOS 27.3.1 o posterior, y 26.7.4 en los iPads que se quedan en la versión 26, incluso en dispositivos personales con acceso a datos de la empresa — Gestión de dispositivos.
2. Restringir el acceso de los dispositivos entre 27.0 y 27.2.1 y cerrar las sesiones de los que puedan haber estado expuestos — Identidad.
3. Señal de que funcionó: ningún dispositivo en esas versiones accede al correo o a los sistemas corporativos.

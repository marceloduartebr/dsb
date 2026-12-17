---
title: "Abbott tarda cinco meses en saber a quién avisar en una filtración de 14,5 millones"
description: "La unidad de diagnóstico de cáncer fue atacada en junio y las cartas solo salieron en diciembre, con datos de salud y del Social Security."
pubDate: 2026-12-17T12:31:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/abbott-data-breach-reportedly-impacts-14-5-million-people/"
cover: "https://covers.duarte.top/covers/20261217-abbott-diagnostico-vazamento-1209.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "saude", "vishing", "notificacao", "eua"]
---

**En una línea:** el tiempo entre descubrir la intrusión y notificar mide el tamaño del inventario que faltaba.

## Qué ocurrió
Abbott empezó a notificar a las personas afectadas por el incidente en Cancer Diagnostics, la antigua Exact Sciences. Según SecurityWeek, rastreadores de filtraciones que se basan en registros regulatorios suman 14.458.982 personas; Abbott no publicó un total oficial y SecurityWeek no pudo verificar la cifra de forma independiente. El registro ante el fiscal general de Texas, publicado el 15 de diciembre de 2026, lista 1.315.174 texanos afectados. El acceso no autorizado comenzó hacia el 19 de junio, se descubrió el 8 de julio y el análisis de los datos terminó el 23 de noviembre. En agosto, Abbott dijo que fue un ataque de vishing, no ransomware. Según las cartas, quedaron expuestos el nombre y el número del Social Security y, según el caso, contacto, fecha de nacimiento, documentos, datos financieros, de seguro y siniestros, diagnósticos y tratamientos. ShinyHunters reivindicó el ataque en julio; Abbott no nombró al grupo y ofrece 24 meses de monitoreo de identidad.

## Por qué importa
Los datos de diagnóstico y tratamiento no se pueden cambiar. Y casi cinco meses entre el descubrimiento y la notificación indican que la empresa tuvo que reconstruir, después del incidente, qué registros pertenecían a quién.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Vishing contra empleados | Actualización de Abbott en agosto | Alta |
| Datos de salud y Social Security | Cartas de notificación | Crítica |
| Intervalo de cinco meses hasta notificar | Cronología de Abbott | Alta |
| Datos publicados por grupo de extorsión | Reivindicación de ShinyHunters | Alta |

## Qué hacer esta semana
1. Mapear dónde están los datos de salud e identificadores en sistemas heredados y de empresas adquiridas — responsable: DPO.
2. Entrenar al help desk contra el vishing y exigir verificación fuera del canal para restablecer accesos — responsable: seguridad de la información.
3. Señal de que funcionó: poder listar, en un ejercicio, a las personas cuyos datos están en un sistema en menos de una semana.

---
title: "Omaha confirma ransomware y robo de datos en la red compartida con el condado"
description: "La puerta de entrada ya se conoce. Lo que salió, nueve días después, todavía no."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/omaha-cyberattack-ransomware-nebraska"
cover: "https://covers.duarte.top/covers/20261224-post-352-0802.jpg"
tipo: incidente
pais: us
tags: ["ransomware", "setor-publico", "nemesiis", "eua"]
---

**En una línea:** la TI compartida reduce costos y también amplía el alcance de un único ataque.

## Qué ocurrió
El 22 de diciembre de 2026, el alcalde de Omaha, John Ewing Jr., y el presidente del consejo del condado de Douglas, Roger Garcia, confirmaron en un comunicado conjunto que el ataque iniciado el 13 de diciembre fue de ransomware. "Podemos confirmar que se robaron datos", dice el texto. El análisis forense continúa, y los dos gobiernos no informaron qué datos salieron.

El blanco fue DOTComm, que presta servicios de tecnología a la ciudad y al condado. El 17 de diciembre, el director de TI de la organización, Derek Kruse, dijo que los atacantes usaron la falla crítica de Microsoft conocida como NemesIIS para entrar en la red compartida.

Según The Record, el ataque derribó redes de internet y telefonía del gobierno y sistemas de la policía. Los edificios públicos reabrieron con servicios limitados, y el 911 sigue disponible para emergencias. El grupo INC se atribuyó la autoría y amenaza con publicar los datos si no se paga el rescate. El FBI participa en la investigación.

## Por qué importa
Una ciudad con más de 488 mil habitantes y el condado que la rodea dependen de la misma estructura. Cuando esta cae, salud, tributos y atención al público se detienen juntos. Cuando salen datos de ella, la pregunta sobre el alcance pasa por todas esas áreas al mismo tiempo.

La causa apareció en cuatro días. El contenido robado sigue sin descripción pública, y es lo que define a quién hay que avisar.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Explotación de NemesIIS en la red compartida | Declaración de DOTComm del 17/12/2026 | Crítica |
| Robo de datos en el ataque de ransomware | Comunicado conjunto del 22/12/2026 | Alta |
| Publicación de los datos por el grupo INC | Amenaza del grupo, relatada por The Record | Alta |
| Tipos de datos y número de afectados | No informados | En investigación |

## Qué hacer esta semana
1. Confirmar que todos los servidores IIS expuestos recibieron la corrección de NemesIIS y buscar señales de acceso anterior a ella — responsable: infraestructura y respuesta a incidentes.
2. Listar las áreas, filiales o empresas que comparten la misma red y los datos personales de cada una — responsable: seguridad, con privacidad.
3. Señal de que funcionó: dado un servidor comprometido, el equipo indica en horas a qué áreas y a qué datos llega.

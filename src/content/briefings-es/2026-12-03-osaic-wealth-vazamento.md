---
title: "Osaic Wealth: ocho días de acceso y 3,3 millones de personas notificadas"
description: "La corredora estadounidense expuso nombre, Social Security number y número de cuenta; el alcance lo definió lo que los sistemas invadidos ya podían ver."
pubDate: 2026-12-03T17:05:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/osaic-wealth-data-breach-affects-3-3-million-individuals/"
cover: "https://covers.duarte.top/covers/20261203-osaic-wealth-vazamento-0801.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "servicos-financeiros", "estados-unidos"]
---

**En una línea:** el intruso pasó ocho días dentro de Osaic Wealth y se llevó lo que los sistemas comprometidos ya alcanzaban: nombre, Social Security number y número de cuenta de 3,3 millones de personas.

## Qué ocurrió
Osaic Wealth, corredora y asesora de inversiones independiente de Scottsdale (Arizona), notificó a 3.336.120 personas, según un registro ante el Departamento de Justicia de Oregón citado por SecurityWeek el 2 de diciembre de 2026. En la carta a los clientes, fechada el 25 de noviembre y publicada por el fiscal general de California, la empresa dice que:

- el 9 de noviembre encontró señales de acceso no autorizado;
- el 11 de noviembre confirmó el acceso a datos de clientes;
- el acceso ocurrió entre el 1 y el 9 de noviembre;
- el 15 de noviembre concluyó que los registros incluían nombre, Social Security number, número de cuenta, teléfono, correo electrónico y, posiblemente, otra información proporcionada a Osaic.

La empresa ofrece monitoreo de crédito gratuito. No informó el vector de entrada, y ningún grupo había reivindicado el ataque hasta la publicación.

## Por qué importa
Identificador fiscal más número de cuenta es el kit básico para el fraude de identidad y la ingeniería social contra clientes de inversión. La carta describe los datos sustraídos como "accesibles a través de esos sistemas": el tamaño del incidente lo definió la exposición previa de los datos, no la habilidad del atacante.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso no autorizado durante ocho días | Carta de Osaic (1 al 9/11) | Alta |
| Identificador fiscal y número de cuenta juntos | Carta de Osaic y registro en Oregón | Alta |
| Vector de entrada no divulgado | SecurityWeek | Media |

## Qué hacer esta semana
1. Listar los sistemas que leen identificador fiscal y número de cuenta juntos y justificar cada acceso — responsable: seguridad de datos.
2. Retirar de esos sistemas los campos que no son necesarios para su función (enmascarar o tokenizar) — responsable: arquitectura y producto.
3. Señal de que funcionó: ante cualquier sistema invadido, el equipo responde en horas qué datos personales alcanzaba.

---
title: "RadNet suma tres incidentes en tres meses y aún no sabe qué datos de pacientes salieron"
description: "Software heredado, un servidor de terceros y la nube fueron alcanzados en secuencia; el 8-K no confirma ni descarta robo de datos."
pubDate: 2026-12-15T17:01:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/medical-imaging-giant-radnet-discloses-multiple-cybersecurity-incidents/"
cover: "https://covers.duarte.top/covers/20261214-radnet-incidentes-1727.jpg"
tipo: incidente
pais: us
tags: ["incidente", "saude", "sec", "terceiros"]
---

**En una línea:** cuando el dato de salud pasa por software heredado, terceros y nube, cada incidente nuevo reabre la misma pregunta sin respuesta.

## Qué ocurrió
Según SecurityWeek (14/12/2026), RadNet, red de diagnóstico por imagen con más de 400 centros en 11 estados de EE. UU., informó a la SEC en un formulario 8-K tres incidentes, uno en cada uno de los últimos tres meses. En octubre, los atacantes explotaron una vulnerabilidad en versiones antiguas de eRAD y accedieron a datos de un cliente de DeepHealth, la unidad digital del grupo. En noviembre se vio involucrado un servidor de terceros usado para transferir datos al eRAD instalado localmente; los servicios se migraron y las credenciales potencialmente expuestas se desactivaron. En diciembre fue alcanzado el entorno de nube de DeepHealth, y la respuesta afectó a clientes y a la atención en clínicas de RadNet. Hasta el 11 de diciembre, la empresa aún restauraba servicios e investigaba si se comprometió información de clientes o pacientes. El registro no identifica a los atacantes ni cuantifica los pacientes afectados.

## Por qué importa
Las imágenes y los informes médicos no se pueden cambiar como una contraseña. Tres vectores distintos en tres meses indican que el mismo conjunto de datos circula por superficies muy diferentes, y que la respuesta se hizo sistema por sistema, sin una visión del dato en sí.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Falla en software heredado (eRAD) | 8-K: acceso a datos de un cliente de DeepHealth | Alta |
| Servidor de terceros para transferencia de datos | 8-K: credenciales desactivadas, posible exposición | Alta |
| Entorno de nube de DeepHealth | 8-K: atención interrumpida, investigación en curso | Alta |

## Qué hacer esta semana
1. Listar todas las versiones antiguas de software clínico aún en uso y los datos a los que acceden — responsable: TI clínica.
2. Revisar qué servidores de terceros reciben o transfieren datos de pacientes y con qué credenciales — responsable: gestión de proveedores y seguridad.
3. Señal de que funcionó: para cada sistema comprometido en un simulacro, el equipo indica en horas qué pacientes y qué tipos de datos estaban expuestos.

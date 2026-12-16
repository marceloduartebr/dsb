---
title: "Operación Ravenloft: los intrusos entraron en los sistemas de la Policía Civil de MT con credenciales válidas"
description: "Ninguna falla explotada, ningún dato alterado, y todavía sin respuesta sobre lo que las APIs entregaron en dos días."
pubDate: 2026-12-16T17:02:00-03:00
sourceName: "Terra MT Digital"
sourceUrl: "https://terramtdigital.com.br/policia/policia-civil-de-mt-prende-tres-suspeitos-por-invasao-de-sistemas-e-tentativa-de-roubo-de-dados-institucionais"
cover: "https://covers.duarte.top/covers/20261215-operacao-ravenloft-pc-mt-1214.jpg"
tipo: incidente
pais: br
tags: ["invasao", "credenciais", "setor-publico", "brasil"]
---

**En una línea:** el inicio de sesión legítimo pasó todos los controles; fue el patrón de consultas lo que delató el ataque.

## Qué ocurrió
La Policía Civil de Mato Grosso (PJC-MT) lanzó el 15 de diciembre de 2026 la Operación Ravenloft contra un grupo sospechoso de acceder sin autorización a sistemas corporativos de la institución.

- Según la policía, el acceso comenzó el 21 de noviembre de 2026 y fue identificado dos días después por el Centro de Operaciones de Seguridad (SOC), tras detectar tráfico anómalo desde una IP externa.
- Los sospechosos habrían usado credenciales válidas y contratado un servidor virtual (VPS) de una empresa de hosting en São Paulo, desde donde programas automatizados consultaban dominios y APIs de la PJC-MT para obtener información institucional.
- Hasta ahora, según la policía, no hay indicios de explotación de fallas de software ni de alteración de la integridad de las bases de datos.
- Se cumplieron diez órdenes judiciales en Jataí (GO) y São Paulo (SP): tres detenciones temporales, cuatro órdenes de registro e incautación y tres de levantamiento del secreto telemático. Un adolescente fue aprehendido en flagrante en Jataí.
- Los investigados responden por asociación criminal e invasión calificada de dispositivo informático, por la obtención de contenido de comunicaciones o secretos institucionales. La investigación está a cargo de la Comisaría de Represión de Delitos Informáticos (DRCI).

## Por qué importa
Un ataque hecho solo con credenciales válidas no aparece como una falla: para el sistema, es un usuario autorizado. En una policía, las APIs internas pueden devolver datos de investigaciones, de víctimas y de funcionarios. La policía no informó cómo se obtuvieron las credenciales ni si hubo extracción de datos.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Credencial válida en manos de terceros | La PJC-MT dice que el acceso usó credenciales válidas | Alta |
| Consulta automatizada a APIs | Scripts desde un VPS consultaban dominios y APIs de la corporación | Alta |
| Alcance de datos desconocido | La policía no informó si hubo extracción | Media |
| Detección | El SOC identificó el tráfico anómalo en dos días | Baja |

## Qué hacer esta semana
1. Inventariar qué datos devuelve cada API interna y para qué perfiles de credencial — responsable: arquitectura y seguridad de aplicaciones.
2. Crear alertas de volumen y de origen (IP de hosting, automatización) por credencial en las APIs que exponen datos personales — responsable: SOC.
3. Señal de que funcionó: en una prueba con una credencial real haciendo consultas masivas desde un VPS, la alerta salta en horas y el equipo sabe decir qué registros se leyeron.

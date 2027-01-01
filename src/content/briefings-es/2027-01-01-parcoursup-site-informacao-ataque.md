---
title: "Parcoursup: un ataque alcanza el sitio de información, y el ministerio dice que los candidatos quedaron a salvo"
description: "Nombres y correos profesionales de empleados y proveedores quedaron expuestos; las candidaturas están en otra plataforma."
pubDate: 2027-01-01T17:03:52-03:00
sourceName: "Radio SCOOP"
sourceUrl: "https://www.radioscoop.com/infos/parcoursup-touche-par-une-cyberattaque-ce-que-l-on-sait-du-piratage_370985"
cover: "https://covers.duarte.top/covers/20270101-parcoursup-ataque-0804.jpg"
tipo: incidente
pais: eu
tags: ["setor-publico", "educacao", "franca", "vazamento"]
---

**En una línea:** separar el sitio público de la plataforma de candidaturas limitó el daño, según el ministerio, pero el contenido del sitio aún necesita explicación.

## Qué ocurrió

El Ministerio de Enseñanza Superior de Francia confirmó el 31/12/2026 un ataque a parcoursup.gouv.fr, sitio con información general sobre el acceso a las universidades.

Según el ministerio, se vieron afectados nombres, apellidos y correos profesionales de empleados de Parcoursup y de proveedores que trabajan en el sitio. Esas personas ya fueron avisadas. El gobierno afirma que ningún dato personal de candidatos se vio afectado, porque las candidaturas están en otra plataforma.

El sitio se retiró de línea por precaución, con regreso previsto para principios de la próxima semana. El calendario se mantiene, con inscripciones a partir del 18/01. El ministerio presentará una denuncia.

El sitio especializado FrenchBreaches analizó un archivo publicado por el supuesto atacante y contó cerca de 2 millones de registros técnicos, incluidos 32.049 envíos de formularios online. El propio medio subraya que esa cifra no equivale a víctimas y que no estableció cuántos campos contienen datos personales reales. El ministerio no confirmó ese análisis.

## Por qué importa

La separación entre el portal informativo y la plataforma de candidaturas es una buena decisión de arquitectura, y es la que sostiene la afirmación del gobierno.

Los sitios institucionales, sin embargo, acumulan formularios de contacto, cuentas de editores y registros antiguos. Son bases pequeñas, que suelen quedar fuera del inventario de datos.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Datos de empleados y proveedores | Nombres y correos profesionales, confirmados por el ministerio | Media |
| Formularios del sitio | 32.049 envíos en el archivo, según FrenchBreaches; sin confirmación oficial | Media |
| Fraudes contra candidatos | Las inscripciones abren el 18/01, con el tema en primer plano | Media |

## Qué hacer esta semana

1. Listar los formularios del sitio institucional y verificar dónde se guardan las respuestas y durante cuánto tiempo — Marketing y Privacidad.
2. Confirmar que el sitio público no comparte credenciales ni red con sistemas de clientes — Infraestructura.
3. Señal de que funcionó: las respuestas antiguas de formularios se eliminaron y las que quedan tienen responsable y plazo.

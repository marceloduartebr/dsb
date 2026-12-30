---
title: "Chile: se llevan código de ClaveÚnica desde un ambiente de pruebas del gobierno"
description: "El gobierno niega la exposición de datos personales, pero tuvo que renovar credenciales y certificados de cuatro plataformas del Estado."
pubDate: 2026-12-30T17:02:30-03:00
sourceName: "BioBioChile"
sourceUrl: "https://www.biobiochile.cl/noticias/nacional/chile/2026/12/29/gobierno-digital-informa-incidente-de-ciberseguridad-y-descarta-filtracion-de-datos-personales.shtml"
cover: "https://covers.duarte.top/covers/20261230-claveunica-chile-ambiente-de-testes-1417.jpg"
tipo: incidente
pais: cl
tags: ["chile", "governo", "identidade-digital", "codigo-fonte"]
---

**En una línea:** un ambiente de pruebas sin datos de ciudadanos, según el gobierno, bastó para exponer código de cuatro plataformas centrales del Estado chileno.

## Qué ocurrió

La Secretaría de Gobierno Digital de Chile confirmó el 29/12/2026 un acceso no autorizado a un ambiente usado solo para pruebas de aplicaciones de PISEE, la plataforma de interoperabilidad de los servicios electrónicos del Estado. BioBioChile sitúa el incidente el lunes 28/12.

Se llevaron archivos de código y componentes de ejecución de PISEE, ClaveÚnica (identidad digital), DocDigital y FirmaGob.

El organismo afirma que el ambiente no almacena información de ciudadanos, que no hubo exposición de datos personales y que los servicios no se vieron afectados. Los accesos fueron revisados y revocados, y se renovaron las credenciales y los certificados de las plataformas. Los usuarios no necesitan cambiar la contraseña.

La revisión técnica continúa. El comunicado no informa cómo entró el invasor, durante cuánto tiempo tuvo acceso ni quién es el responsable.

## Por qué importa

ClaveÚnica es la puerta de entrada de los chilenos a los servicios públicos digitales. El código no es un dato personal, pero ayuda a quien lo tiene a buscar fallas, y puede traer secretos y configuraciones internas.

El caso también muestra el efecto de juntar varias plataformas en el mismo ambiente de pruebas: un acceso las alcanza a todas. Según T13, ocurre poco más de un mes después de que la cancillería chilena confirmara un ataque a sus sistemas. No hay un vínculo público entre los dos casos.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ambiente de pruebas | Acceso no autorizado confirmado; método no informado | Alta |
| Código y componentes de ejecución | Copia confirmada en cuatro plataformas | Alta |
| Credenciales y certificados | Renovados por el gobierno; uso indebido no informado | Media |
| Datos personales | El gobierno niega la exposición; revisión técnica en curso | Baja, hasta un nuevo comunicado |

## Qué hacer esta semana

1. Listar los ambientes de prueba y homologación con acceso externo y exigir MFA en todos — Infraestructura.
2. Buscar secretos, certificados y datos reales en repositorios y ambientes de prueba, y cambiar lo que se encuentre — DevSecOps y Privacidad.
3. Señal de que funcionó: cada ambiente de prueba tiene dueño, lista de datos y ningún secreto válido en producción.

---
title: "Movable Type: un instalador olvidado en el servidor permite ejecutar comandos sin login"
description: "Dos fallas del CMS entraron en el KEV el 23 de diciembre; la más grave afecta incluso a versiones sin soporte desde la 3.3."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "Six Apart"
sourceUrl: "https://www.sixapart.jp/movabletype/news/2026/12/01-1100.html"
cover: "https://covers.duarte.top/covers/20261223-movable-type-instalador-kev-1925.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "cms", "movable-type", "edge"]
---

**En una línea:** un archivo que solo sirve el día de la instalación se convirtió en la puerta de entrada, y el sitio antiguo que nadie tiene inventariado es el más expuesto.

## Qué ocurrió
CISA incluyó el 23 de diciembre de 2026 dos fallas de Movable Type, CMS de Six Apart, en el catálogo de vulnerabilidades explotadas (KEV). El plazo para las agencias federales de EE. UU. es el 26 de diciembre.

La más grave es la CVE-2026-125615, con CVSS 3.0 de 9,8. Un invasor sin login envía una solicitud a mt-wizard.cgi, el asistente de instalación, y ejecuta comandos en el sistema operativo. Six Apart publicó la corrección el 1 de diciembre y ya avisaba que observaba ataques. El EPSS del 23 de diciembre es del 26,4%.

La segunda es la CVE-2026-144980, con CVSS 3.0 de 7,5. Permite obtener información oculta por la Data API, también sin login. La corrección salió el 22 de diciembre, de nuevo con ataques ya observados por el fabricante. La misma actualización corrige otras tres fallas, entre ellas una de ejecución remota de código (CVE-2026-139968).

La primera falla se corrige en las versiones 9.3.2, 9.0.12 y 8.8.8. Para cubrir las dos, hay que llegar a 9.3.3, 9.0.13 u 8.8.9. En Movable Type Premium basado en la línea 8.8, la versión es la 2.21. Las versiones sin soporte también están afectadas: desde la 3.3 en la primera falla y desde la 5.1 en la actualización del 22 de diciembre. PowerCMS, de Alfasado, también está afectado por la CVE-2026-125615.

## Por qué importa
El instalador no es necesario después de que el sitio entra en línea, pero suele quedarse en el servidor. Quien actualizó a principios de diciembre resolvió solo la primera falla. Y el parche no muestra si alguien entró antes: los ataques a la CVE-2026-125615 ya se observaban el día de la corrección.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Comandos sin login por mt-wizard.cgi | KEV y ataques observados por Six Apart | Crítica |
| Datos ocultos leídos por la Data API | KEV y ataques observados por Six Apart | Alta |
| Versiones sin soporte aún en línea | Afectadas desde la 3.3, según el fabricante | Alta |

## Qué hacer esta semana
1. Buscar mt-wizard.cgi y mt-data-api.cgi en todos los sitios, incluidos micrositios, blogs antiguos y servidores de agencias — responsable: infraestructura web.
2. Borrar mt-wizard.cgi y actualizar a 9.3.3, 9.0.13 u 8.8.9; si no se puede actualizar de inmediato, desactivar la Data API y restringir mt.cgi por IP — responsable: administración del CMS.
3. Revisar los registros de acceso en busca de solicitudes a los dos archivos, incluso antes del 1 de diciembre — responsable: respuesta a incidentes.
4. Señal de que funcionó: ningún sitio responde en la dirección de mt-wizard.cgi, y cada instalación tiene anotados versión, dueño y revisión de registros.

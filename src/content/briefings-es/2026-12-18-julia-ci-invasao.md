---
title: "Julia: claves expuestas en un log público desde 2023 abren el CI del lenguaje a intrusos"
description: "Los secretos del CI estuvieron más de tres años en una salida pública de build, y la alerta llegó de una empresa externa."
pubDate: 2026-12-18T08:31:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/hackers-breach-julia-programming.html"
cover: "https://covers.duarte.top/covers/20261217-julia-ci-invasao-1923.jpg"
tipo: incidente
pais: global
tags: ["supply chain", "segredos", "ci-cd", "aws", "open source"]
---

**En una línea:** un secreto olvidado en un log público durante más de tres años se convirtió en acceso al pipeline que distribuye un lenguaje entero.

## Qué ocurrió
Los mantenedores del lenguaje Julia informaron que unos intrusos robaron secretos activos de los sistemas de integración continua (CI) que compilan y distribuyen el lenguaje. El caso salió a la luz cuando el equipo de seguridad de turbopuffer informó que un usuario IAM de la cuenta AWS de Julia intentaba acceder a sus sistemas. Se llevaron cuatro claves de acceso a AWS (casi todas las llamadas fallaron por permisos restringidos), dos tokens de publicación en PyPI (enzyme-ad y enzyme-jax, sin uso registrado), una clave SSH de despliegue, una clave de acceso a Cloudflare R2 y la clave usada para generar el hash de las IP en los logs del servidor de paquetes.

La causa señalada por el proyecto: una copia de la clave que sella los secretos del CI se versionó por error en un repositorio, y esa clave se reutilizaba en secretos de todo el ecosistema. Según SafeDep, la filtración se remonta al 4 de agosto de 2023, cuando una instalación de Conda que falló en un benchmark imprimió el entorno del job, con claves y un token de Buildkite, en una página pública de resultados. SafeDep fecha los primeros pushes del intruso el 7 de diciembre de 2026, nueve días antes de la divulgación.

## Por qué importa
El proyecto no encontró artefactos alterados ni versiones maliciosas y dice que los usuarios no necesitan actuar, pero no descarta la copia de logs de acceso del servidor de paquetes (IP y 30 días de estadísticas de uso). Se revocaron una clave GPG de firma y un certificado de Apple; la recomendación es actualizar a 1.13.5 o 1.10.14. Según SafeDep, el intruso también intentó asumir roles en cuentas AWS de seis organizaciones sin relación con el proyecto.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Secreto en salida pública de build | Entorno del job impreso en una página de resultados desde 2023 | Alta |
| Reutilización de clave entre secretos | La misma clave sellaba secretos de todo el ecosistema | Alta |
| Detección por un tercero | La alerta partió de turbopuffer, no del proyecto | Media |

## Qué hacer esta semana
1. Revisar logs de CI, páginas de resultados e historial de git en busca de credenciales y rotar lo que aparezca — ingeniería de plataforma.
2. Sustituir tokens de larga duración por OIDC donde el proveedor lo permita — seguridad de aplicaciones.
3. Señal de que funcionó: existe un inventario de dónde se guarda cada secreto del pipeline y de dónde ya ha aparecido.

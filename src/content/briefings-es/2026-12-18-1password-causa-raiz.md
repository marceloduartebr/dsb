---
title: "1Password: falso reclutador, token de GitHub y release sin revisión llevaron a datos de clientes"
description: "El informe de causa raíz muestra que la regla de revisión existía, pero el atacante marcó una release sin pasar por ella; el código estuvo 24 minutos en línea."
pubDate: 2026-12-18T17:05:00-03:00
sourceName: "1Password"
sourceUrl: "https://1password.com/blog/security-incident-root-cause-remediation-nov-2026"
cover: "https://covers.duarte.top/covers/20261218-1password-causa-raiz-1400.jpg"
tipo: incidente
pais: global
tags: ["incidente", "supply-chain", "github", "ci-cd", "engenharia-social"]
---

**En una línea:** la política de revisión estaba escrita; el control técnico que la garantizaba en el momento de la release, no.

## Qué ocurrió
El 17 de diciembre de 2026, 1Password publicó el informe de causa raíz y remediación del incidente divulgado el 25 de noviembre. Según la empresa, el 14 de noviembre un desarrollador contactado por un falso reclutador hizo una prueba de programación en vivo en su computadora personal. Entre el 14 y el 17 de noviembre, el atacante usó una conexión SSH para pasar al dispositivo Linux corporativo del desarrollador y robó un token OAuth de la CLI de GitHub. El 17 de noviembre descargó repositorios privados. El 19 de noviembre marcó para release un código sin revisión en pull request; el pipeline lo publicó y el servicio descargó un subconjunto de filas de dos tablas de base de datos en el entorno alojado en EE. UU. El rollback llegó 24 minutos después de que la versión maliciosa entrara en línea. Los workflows de la rama no revisada también accedieron a secretos del repositorio, que luego fueron rotados.

1Password concluyó que las bóvedas cifradas no fueron sustraídas y no divulgó el número de clientes afectados. Entre las medidas: bloqueo técnico del acceso remoto entrante a dispositivos corporativos, Linux solo con la pila completa de seguridad, creación de tags de release restringida a automatización aprobada, credenciales de publicación por job y códigos de recuperación de 10 caracteres alfanuméricos.

## Por qué importa
El camino hasta los datos de clientes empezó en una computadora personal y pasó por una regla de revisión que no cubría el marcado de la release. Las políticas de acceso a datos tienen la misma fragilidad: sin registro de qué identidad leyó qué tablas, la empresa solo descubre el alcance después, reconstruyendo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ingeniería social con falso reclutador | Informe de causa raíz de 1Password | Alta |
| Token de GitHub en dispositivo sin la pila completa de seguridad | Informe de causa raíz de 1Password | Alta |
| Release sin revisión con acceso a datos de producción | Código en línea durante 24 minutos y exportación de filas de dos tablas | Alta |

## Qué hacer esta semana
1. Verificar si la creación de tags y releases exige la misma aprobación que el merge — responsable: ingeniería de plataforma.
2. Registrar y alertar lecturas masivas de tablas con datos personales por identidades de pipeline — responsable: seguridad de datos.
3. Señal de que funcionó: una prueba de exportación por un job no aprobado genera una alerta con tablas y campos en minutos.

---
title: "GitHub: la intrusión de mayo copió 4.300 repositorios y datos de clientes corporativos"
description: "Siete meses después, una revisión forense amplía el alcance y GitHub avisa a clientes cuyos datos estaban en repositorios internos copiados."
pubDate: 2026-12-14T08:35:00-03:00
sourceName: "GitHub Blog"
sourceUrl: "https://blog.github.com/security/update-on-the-may-2026-github-security-incident"
cover: "https://covers.duarte.top/covers/20261211-github-invasao-repositorios-1732.jpg"
tipo: incidente
pais: global
tags: ["cadeia-de-suprimentos", "github", "extensao", "vazamento"]
---

**En una línea:** la detección tardó minutos; saber qué datos de clientes estaban en los repositorios copiados tardó casi siete meses.

## Qué ocurrió
El 18 de mayo de 2026 se publicó en el Visual Studio Marketplace una versión maliciosa (v18.95.0) de la extensión Nx Console para VS Code, dentro de un ataque más amplio al ecosistema Nx. Se actualizó automáticamente en la máquina de un empleado de GitHub y robó el token OAuth de GitHub CLI. Con él, el atacante ejecutó workflows que imprimían secretos en 11 repositorios internos y descargó en masa repositorios privados entre las 16:48 y las 17:47 UTC. La detección automática se disparó a las 16:45 UTC y el incidente se dio por contenido el 23 de mayo.

En la actualización del 10 de diciembre, firmada por la CISO Alexis Wales, GitHub elevó el total de repositorios internos copiados de unos 3.800 a unos 4.300. Una empresa externa revisó el contenido y encontró información aportada por clientes, en general operativa y administrativa, en algunos casos con nombres y contactos comerciales. Los clientes corporativos afectados fueron avisados directamente el mismo día. Uno de los repositorios copiados contenía la clave privada que firma los paquetes de actualización de GitHub Enterprise Server, rotada fuera del ciclo normal. GitHub dice no tener evidencia de acceso a entornos, organizaciones o repositorios de clientes.

## Por qué importa
Los repositorios internos acumulan datos que no deberían estar ahí: hojas de cálculo de clientes, volcados de soporte, claves. Cuando se copian, la pregunta "¿qué datos de quién?" solo tiene respuesta si alguien ya sabe lo que guarda cada repositorio. La propia empresa recuerda que las extensiones de editor se ejecutan con el mismo acceso que el desarrollador.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Extensión de editor maliciosa con autoactualización | Nx Console v18.95.0, según GitHub | Alta |
| Token de CLI con acceso amplio a repositorios internos | Token OAuth robado usado en workflows y descarga masiva | Alta |
| Datos de clientes fuera de los sistemas de datos | Revisión externa halló información de clientes en repositorios | Media |
| Clave de firma en un repositorio | Clave de GHES rotada fuera del ciclo | Alta |

## Qué hacer esta semana
1. Verificar si Nx Console v18.95.0 se instaló en alguna máquina y cambiar las credenciales de esas máquinas — responsable: ingeniería y seguridad.
2. Revisar los repositorios internos en busca de datos personales de clientes y secretos, y mover lo que aparezca — responsable: seguridad de datos.
3. Señal de que funcionó: responder en horas, no en meses, qué datos de clientes existen en cada repositorio.

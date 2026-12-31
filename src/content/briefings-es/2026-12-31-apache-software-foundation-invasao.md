---
title: "Apache Software Foundation sufre una intrusión por una demostración pública de Syncope"
description: "La demostración daba la contraseña de administrador a los visitantes y abrió camino hasta backups y credenciales internas."
sourceName: "Apache Software Foundation"
pubDate: 2026-12-31T08:32:17-03:00
sourceUrl: "https://infra.apache.org/blog/security-notice-2026.html"
cover: "https://covers.duarte.top/covers/20261230-apache-software-foundation-invasao-1418.jpg"
tipo: incidente
pais: global
tags: ["apache", "codigo-aberto", "credenciais", "backup"]
---

**En una línea:** una demostración pública con contraseña de administrador llevó a un invasor a sistemas internos, backups y credenciales de Apache.

## Qué ocurrió

La Apache Software Foundation (ASF) identificó el 8/12/2026 un acceso no autorizado a parte de su infraestructura interna. La investigación llegó a una instancia pública de demostración de Apache Syncope, software de gestión de identidades de la fundación, que proporcionaba credenciales de administrador para pruebas.

Un componente incluido por defecto en Syncope permitía al administrador ejecutar comandos en el servidor. La falla es la CVE-2026-149407, con CVSS 7,2 asignado por CISA-ADP, según The Hacker News.

El acceso incluyó algunos sistemas internos, backups y credenciales guardadas en ellos. La ASF retiró la demostración, cerró las vías utilizadas, cambió las credenciales que pueden haber quedado expuestas y contactó a los proyectos y a las partes que necesitan actuar.

La fundación dice que no cree que el código fuente o las versiones de los proyectos hayan sido afectados. El aviso no informa si se copiaron datos ni quién fue el responsable.

## Por qué importa

La ASF mantiene software presente en buena parte de las empresas, así que la integridad del código es la primera pregunta. La respuesta de la fundación es tranquilizadora, pero está escrita como una evaluación ("no creemos"), y vale la pena seguir los próximos comunicados.

Quien usa Syncope tiene una tarea propia: actualizar no basta. El proyecto pide verificar si el conector CMD sigue en el directorio de paquetes, incluso después de la actualización.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Demostración pública con contraseña de administrador | Confirmada por la ASF como origen del acceso | Alta |
| CVE-2026-149407 en Syncope | Usada en el ataque; corregida en las versiones 4.1.5 y 4.2.0 | Alta |
| Backups y credenciales | Acceso confirmado; credenciales cambiadas; copia no informada | Alta |
| Código fuente y versiones de los proyectos | La ASF no cree que hayan sido afectados | Baja, hasta nuevo comunicado |

## Qué hacer esta semana

1. Actualizar Apache Syncope a 4.1.5 o 4.2.0, eliminar el archivo JAR del conector CMD si todavía está en el directorio de paquetes y reiniciar las instancias Core — Identidad e Infraestructura.
2. Aislar de la red interna los entornos de demostración y buscar credenciales guardadas en backups — Infraestructura y Seguridad.
3. Señal de que funcionó: ninguna demostración alcanza sistemas internos y toda credencial encontrada en un backup fue cambiada.

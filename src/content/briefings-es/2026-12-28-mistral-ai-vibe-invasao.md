---
title: "Mistral AI no sabe decir qué había en los entornos vulnerados de Vibe"
description: "Un intruso accedió a sandboxes del asistente creadas el 3 y 4 de noviembre, y los clientes solo fueron avisados el 24 de diciembre."
pubDate: 2026-12-28T17:02:52-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html"
cover: "https://covers.duarte.top/covers/20261228-mistral-vibe-invasao-0746.jpg"
tipo: incidente
pais: eu
tags: ["mistral-ai", "agentes-de-ia", "segredos", "codigo-fonte", "franca"]
---

**En una línea:** cuando el proveedor de IA no puede decir qué datos había en el entorno vulnerado, solo responde el inventario del cliente.

## Qué ocurrió

La francesa Mistral AI avisó a clientes de que un intruso no identificado accedió a un número limitado de sandboxes de Vibe, los espacios temporales en la nube donde el asistente ejecuta tareas de código y de oficina. El correo está fechado el 24 de diciembre, según Startup Fortune. El día 27, la empresa confirmó el caso a la AFP.

Solo fueron alcanzadas sandboxes creadas el 3 y 4 de noviembre y activas durante el ataque. Según la tarea, podían contener código fuente de repositorios de GitHub, archivos enviados a Vibe y el contenido y el historial de las sesiones.

Mistral dice que contuvo el acceso en horas, revocó las credenciales de sistema robadas y apagó los entornos afectados. También afirma que no puede confirmar con precisión qué datos había en cada sandbox ni qué fue copiado.

La empresa no informó cuándo descubrió la intrusión, cómo ocurrió, cuántos clientes fueron afectados ni si algún token de GitHub quedó al alcance del intruso. No hay registro público de un token usado ni de un repositorio alterado.

## Por qué importa

En tareas de código, la sandbox recibe un token de GitHub que permite leer los repositorios elegidos y enviar cambios en nombre del usuario. Leer el código ya clonado en la sandbox no genera un nuevo registro en GitHub, así que un log limpio no descarta la lectura.

El plazo agrava el cuadro. Los eventos de Git permanecen siete días en el log de auditoría de GitHub. Quien no exportaba esos registros ya no tenía cómo consultarlos cuando llegó el aviso.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Secretos dejados en una sandbox de IA | Mistral pidió cambiar las credenciales que pudieran estar en los entornos | Alta |
| Exposición de código fuente | Repositorios clonados podían estar en las sandboxes; copia no confirmada | Alta |
| Pérdida de evidencia | Aviso 50 días después; los eventos de Git se guardan siete días | Alta |

## Qué hacer esta semana

1. Relevar las tareas ejecutadas en Vibe el 3 y 4 de noviembre, con repositorios, archivos y servicios conectados. Responsable: líder de ingeniería.
2. Cambiar, en el servicio que las emitió, todas las credenciales que usaron esas tareas y revisar su uso después del 4 de noviembre. Responsable: seguridad.
3. Revisar los permisos de la aplicación de Mistral en GitHub y guardar los logs que aún existen. Responsable: administrador de GitHub.
4. Señal de que funcionó: existe una lista de qué datos y secretos recibe cada agente de IA, y no depende del proveedor.

---
title: "Planejar: herramienta de informes de un tercero expuso datos de planificadores financieros"
description: "Un intruso usó una falla en una plataforma de un proveedor para copiar código postal, correo y contraseña cifrada de CFP; las fechas del aviso y de la respuesta a la prensa no coinciden."
pubDate: 2026-12-18T17:05:00-03:00
sourceName: "Valor Investe"
sourceUrl: "https://valorinveste.globo.com/educacao-financeira/noticia/2026/12/17/dados-pessoais-de-planejadores-financeiros-certificados-sofrem-vazamento.ghtml"
cover: "https://covers.duarte.top/covers/20261218-planejar-vazamento-1400.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "terceiros", "brasil", "lgpd", "servicos-financeiros"]
---

**En una línea:** el alcance del incidente fue lo que la herramienta del proveedor podía leer, no lo que necesitaba leer.

## Qué ocurrió
La Asociación Brasileña de Planificación Financiera (Planejar) envió el 16 de diciembre de 2026 un correo a los planificadores financieros certificados (CFP) informando que datos personales de los profesionales fueron accedidos sin autorización. Según la entidad, el 10 de diciembre identificó que una persona no autorizada accedió a una herramienta de informes provista por una empresa, mediante una vulnerabilidad en esa plataforma, y desde ella consultó y copió parte de los datos guardados en sus sistemas. Entre los datos están el código postal (CEP), el correo electrónico y la contraseña de acceso al portal. Los datos de clientes no fueron afectados.

Planejar dice haber bloqueado el acceso, desactivado la herramienta e iniciado una investigación con apoyo de una empresa forense independiente. Afirma que las contraseñas se guardan cifradas, que la clave de cifrado no fue accedida y que, aun así, pide a todos que restablezcan la contraseña. A Valor Investe, la entidad dijo que supo del incidente "a mediados de noviembre", que no identificó uso indebido de la información y que la ANPD fue notificada.

## Por qué importa
Las herramientas de informes y BI de terceros suelen recibir lectura amplia de la base para generar paneles y exportaciones, y rara vez se revisa su alcance. Una falla en el proveedor se convierte en acceso a los datos del cliente. La divergencia entre las fechas (mediados de noviembre y 10 de diciembre) también muestra cuánto pesa la línea de tiempo de detección en el plazo de comunicación a la ANPD y a los titulares.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Vulnerabilidad en plataforma de informes de proveedor | Comunicado de Planejar citado por Valor Investe | Alta |
| Reutilización de la contraseña del portal en otros servicios | Planejar pide cambiar la contraseña donde se repita | Media |
| Phishing con datos reales de los CFP | Alerta de la propia entidad sobre mensajes falsos | Media |

## Qué hacer esta semana
1. Listar las herramientas de informes y BI de terceros con acceso a datos personales y los campos que cada una lee — responsable: DPO con el equipo de datos.
2. Reducir el alcance de esas integraciones al mínimo necesario y exigir credencial propia y registro de consultas — responsable: seguridad y TI.
3. Señal de que funcionó: para cada proveedor existe un mapa de campos accesibles y un log que muestra quién consultó qué.

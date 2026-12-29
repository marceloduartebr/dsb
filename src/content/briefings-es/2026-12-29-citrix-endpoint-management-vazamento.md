---
title: "Citrix confirma robo de datos en la nube de Endpoint Management y pide un cambio general de credenciales"
description: "El atacante usó una falla listada por la CISA 36 días antes y copió datos, tokens y certificados de clientes del servicio que administra dispositivos corporativos."
pubDate: 2026-12-29T17:04:32-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html"
cover: "https://covers.duarte.top/covers/20261229-citrix-endpoint-management-vazamento-0802.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "credenciais", "terceiros", "citrix"]
---

**En una línea:** Citrix corrigió su propio servicio, pero los secretos que cada cliente guardó en él debe cambiarlos el cliente.

## Qué ocurrió

Citrix informó el 28 de diciembre de 2026 que un atacante accedió, el día 24, al entorno de producción de Citrix Endpoint Management (CEM) en la nube y copió datos de clientes. CEM, antes llamado XenMobile, administra dispositivos móviles y computadoras corporativas.

La entrada fue la CVE-2026-90436, en Apache Axis 1.4, un componente sin soporte. La falla se divulgó el 6 de noviembre y entró en el catálogo KEV de la CISA el 18 de noviembre, con una puntuación de 9,8 asignada por la agencia. Desde un servidor, el atacante alcanzó credenciales de servicio, bases de datos de clientes y copias de seguridad.

Según el cliente, los datos pueden incluir nombres de usuario, correos, celulares, detalles del dispositivo con historial de ubicación, configuraciones de directorio y de gateway, además de credenciales, tokens, certificados y claves. La empresa dice haber revocado el acceso, reconstruido el entorno en nuevos servidores y avisado directamente a los clientes afectados. No informa cuántos son ni quién fue el autor, y afirma no tener evidencia de acceso a otros productos.

XenMobile Server, instalado en el entorno del cliente, no formó parte del robo de datos. Sin embargo, la misma falla ya fue explotada en servidores sin corrección, y Citrix publicó actualizaciones para él.

## Por qué importa

El servicio guarda secretos que abren otros sistemas: cuentas de Active Directory y de Microsoft Entra ID, contraseñas de wifi y VPN, certificados y tokens de gestión de dispositivos Apple. Por eso la recomendación de cambio vale para todos los clientes de la nube, y Citrix trata como expuestos incluso los valores cifrados de los clientes afectados.

También está el lado de la privacidad. El celular y el historial de ubicación de los empleados son datos personales, y la empresa orienta a cada cliente a verificar si tiene deber de notificación.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Componente sin soporte (CVE-2026-90436) | Confirmado por Citrix; en el KEV desde el 18/11 | Crítica |
| Secretos de clientes almacenados en el servicio | Citrix trata todos como expuestos en los clientes afectados | Alta |
| Datos personales y ubicación de dispositivos | Pueden estar incluidos, según el cliente | Alta |
| XenMobile Server sin corrección | Explotación observada, según Citrix | Crítica |

## Qué hacer esta semana

1. Cambiar claves de API, tokens, certificados y contraseñas configurados en CEM, empezando por la cuenta de servicio que lee el directorio — identidad.
2. Actualizar XenMobile Server a las versiones con el hotfix (10.15 Rolling Patch 15 Hotfix o 10.16 Rolling Patch 10 Hotfix, o posteriores) — infraestructura.
3. Revisar dispositivos y cuentas registrados por el servicio desde el 24 de diciembre — operaciones de seguridad.
4. Mapear qué datos personales estaban en CEM y evaluar el deber de notificar — privacidad.
5. Señal de que funcionó: lista de secretos con fecha de cambio y ningún inicio de sesión con la credencial antigua.

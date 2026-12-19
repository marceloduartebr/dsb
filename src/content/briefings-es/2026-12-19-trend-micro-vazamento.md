---
title: "Trend Micro confirma filtración de datos del portal de socios tras un ataque con NemesIIS"
description: "Un servidor IIS expuso nombres, correos y contraseñas de clientes; la empresa no dice cuántos ni cómo se guardaban las contraseñas."
pubDate: 2026-12-19T08:50:00-03:00
sourceName: "Cybersecurity News"
sourceUrl: "https://cybersecuritynews.com/trend-micro-data-breach/"
cover: "https://covers.duarte.top/covers/20261215-trend-micro-vazamento-1716.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "nemesiis", "credenciais", "aspnet", "fornecedores"]
---

**En una línea:** la falla alcanzó un único servidor, pero el aviso no dice cuántas cuentas ni cómo se guardaban las contraseñas.

## Qué ocurrió
El 15 de diciembre de 2026, Trend Micro informó, en un aviso en japonés, que un ataque que explotó NemesIIS (CVE-2026-142748) expuso datos del portal de socios de parte de sus clientes. La falla permite ejecutar código sin login en servidores IIS con ASP.NET clásico sobre .NET Framework; Microsoft publicó la corrección el 8 de diciembre, el mismo día en que la falla se hizo pública, y confirma explotación activa. Los datos salieron de un servidor e incluyen nombres, nombres de empresas, correos electrónicos, nombres de usuario y contraseñas de acceso al portal. La empresa restableció todas las contraseñas afectadas, contactó a los clientes de forma individual, dice no haber confirmado accesos indebidos y afirma que productos, servicios y contratos no se vieron afectados. Identificó más de 50 mil activos en el grupo potencialmente expuestos a los métodos de ataque publicados y está notificando a las autoridades.

## Por qué importa
Si hasta un proveedor de seguridad tuvo un servidor heredado explotado, la pregunta para los demás es cuántos servidores con ASP.NET clásico siguen expuestos. Y el aviso deja abierto lo que define el riesgo para el cliente: el número de cuentas y el formato de almacenamiento de las contraseñas. Quien reutilizó la contraseña del portal en otro sistema debe cambiarla allí también, y los nombres y empresas expuestos hacen más creíbles los correos falsos de restablecimiento de contraseña.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| RCE sin login en ASP.NET clásico (CVE-2026-142748) | Aviso de Trend Micro y orientación de Microsoft sobre explotación activa | Crítica |
| Reutilización de contraseñas del portal (credential stuffing) | Trend Micro pide cambiar la contraseña donde se haya reutilizado | Alta |
| Phishing con nombre y empresa reales | Alerta de Trend Micro sobre correos falsos | Media |

## Qué hacer esta semana
1. Confirmar que todos los servidores con ASP.NET clásico tienen la actualización de .NET Framework del 8 de diciembre, no solo la de IIS del 10 de diciembre, y buscar señales de intrusión anteriores al parche — responsable: infraestructura.
2. Mapear qué portales de socios guardan contraseñas y en qué formato, y qué cuentas de empleados usan la misma credencial en otros sistemas — responsable: seguridad e IAM.
3. Señal de que funcionó: inventario de servidores IIS/ASP.NET con la versión del parche y lista de portales con el tipo de almacenamiento de contraseñas, sin ningún campo en blanco.

---
title: "W3C: un invasor entra por el validador de HTML y circula 32 horas por la red interna"
description: "Una falla en un servicio público de validación abrió el camino hasta hashes de contraseñas, correos electrónicos y bases internas de la organización que define los estándares de la web."
pubDate: 2026-12-23T17:02:39-03:00
sourceName: "W3C"
sourceUrl: "https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/"
cover: "https://covers.duarte.top/covers/20261222-w3c-validador-html-invasao-1727.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "credenciais", "movimentacao-lateral", "w3c"]
---

**En una línea:** un servicio público de bajo perfil, con credenciales de largo alcance cerca, bastó para exponer contraseñas, correos electrónicos y bases de datos internas del W3C.

## Qué ocurrió

El 19 de diciembre de 2026, un invasor explotó una falla en Nu HTML Checker, el software de código abierto detrás del validador de HTML del W3C, y ejecutó comandos en los servidores que alojan el servicio. En las cerca de 32 horas siguientes, avanzó hacia otros sistemas internos con claves SSH y contraseñas que encontró, incluidas credenciales usadas por los sistemas de configuración y de respaldo.

La intrusión se descubrió el 20 de diciembre, a partir de una alerta sobre un token de acceso que el W3C no había creado. La última actividad observada del invasor fue a las 16:40 UTC de ese día.

El W3C considera expuesto todo lo que el invasor podía leer:

- credenciales de las cuentas del W3C, almacenadas como hashes;
- bases de datos internas, con registros de miembros y participantes;
- buzones de correo de parte del equipo y del consejo;
- documentos internos y tickets de soporte;
- código fuente, configuraciones y credenciales de comunicación entre servidores.

Se restablecieron todas las contraseñas de las cuentas. La organización afirma que no hay evidencia de uso indebido de los datos hasta el momento y que verificó que las especificaciones y los documentos publicados no fueron alterados. Las búsquedas del invasor de términos financieros en los correos sugieren una motivación financiera. No se informó el número de cuentas afectadas, y la investigación continúa.

La falla (GHSA-h42g-x9f9-rgvr) tiene CVSS 9,8, no requiere login y fue corregida en la versión 26.12.22. El aviso publicado en GitHub no incluye un número de CVE.

## Por qué importa

El validador es un servicio público de apoyo, pero a partir de él el invasor encontró credenciales que llevaban a otros sistemas. El propio W3C atribuye el avance a un servicio público que alcanzaba una parte demasiado grande de la red interna y a credenciales antiguas con acceso amplio.

También hay un riesgo para quienes usan la herramienta: cualquier organización puede instalar Nu HTML Checker. El aviso recomienda tratar las instancias públicas como posiblemente comprometidas.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ejecución remota de comandos sin login en Nu HTML Checker | Aviso GHSA-h42g-x9f9-rgvr, CVSS 9,8 | Crítica |
| Movimiento lateral con claves SSH y contraseñas encontradas | Informe del W3C | Alta |
| Ataque offline a los hashes y reutilización de contraseñas | El W3C advierte que los hashes pueden atacarse offline | Alta |
| Phishing con fragmentos de conversaciones reales | El W3C recomienda atención a mensajes que citen conversaciones verdaderas | Media |

## Qué hacer esta semana

1. Localizar instancias de Nu HTML Checker (`vnu.jar`, `vnu.war`, imagen Docker), actualizarlas a la versión 26.12.22 y cambiar las credenciales que el usuario del servicio podía leer — AppSec e Infraestructura.
2. Cambiar la contraseña de la cuenta del W3C y la de cualquier otro servicio en el que se haya reutilizado — Identidad y equipos de desarrollo.
3. Enumerar las credenciales presentes en servidores expuestos a internet y los datos que alcanza cada una, empezando por respaldo y gestión de configuración — Seguridad y Datos.
4. Señal de que funcionó: ninguna credencial encontrada en un servidor público da acceso a respaldos, configuración o bases de datos internas.

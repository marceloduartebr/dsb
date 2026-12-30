---
title: "Ansible Galaxy fuera de línea: una intrusión del 7 de diciembre expuso tokens y credenciales en logs"
description: "Red Hat investiga; la adulteración de paquetes no está confirmada, y los usuarios deben revocar accesos de GitHub."
pubDate: 2026-12-30T12:33:50-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/"
cover: "https://covers.duarte.top/covers/20261229-post-394-1221.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "credenciais", "devsecops"]
---

**En una línea:** un log público se convirtió en canal de salida de credenciales del registro de automatizaciones.

## Qué ocurrió
Ansible Galaxy, registro público de automatizaciones para Ansible, está fuera de línea desde el 26/12, mientras Red Hat investiga una intrusión. El equipo de la comunidad informó que cambió credenciales e invalidó todas las sesiones.

Según la empresa de seguridad Lava, que descubrió el caso:

- El 7/12, un intruso explotó una falla hasta entonces desconocida en el componente que procesa los paquetes enviados al registro.
- El código se ejecutaba en el servidor de Galaxy, y la salida iba a un log público.
- Los logs expusieron 62 tokens de usuarios de GitHub, 31 tokens de API de Galaxy, la contraseña de la base de producción y un par de claves de AWS, entre otros secretos.

StepSecurity analizó 1.026 versiones publicadas entre el 7/12 y la desconexión y no encontró cambios maliciosos en las que los usuarios instalarían. Aclara que solo verificó lo que conservaron los espejos públicos. Lava dice que aún no se sabe si algún paquete fue modificado.

Red Hat no ha publicado la causa raíz.

## Por qué importa
Un registro de automatización está en el origen de cambios en servidores y nube. La duda sobre la integridad de los paquetes alcanza a todos los que descargaron algo en el período.

El caso también muestra que un secreto en un log es un secreto expuesto. Los entornos propios merecen atención: según Lava, Private Automation Hub y Galaxy NG usan el mismo componente de importación y probablemente también están en riesgo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Falla en el procesamiento de paquetes | Reportada por Lava; causa raíz no publicada por Red Hat | Crítica |
| Secretos en logs públicos | 62 tokens de GitHub y credenciales de producción, según Lava | Crítica |
| Paquetes adulterados | No confirmado; un análisis parcial no encontró cambios maliciosos | En investigación |

## Qué hacer esta semana
1. Revocar el acceso de Ansible Galaxy en la configuración de GitHub y cambiar los tokens de publicación — desarrollo y DevOps.
2. Relevar todo lo descargado de Galaxy desde el 7/12 y compararlo con una copia confiable, sin borrar cachés — ingeniería de plataforma.
3. Señal de que funcionó: la lista de paquetes está verificada, los tokens fueron cambiados y una búsqueda de secretos en los logs se ejecuta de forma periódica.

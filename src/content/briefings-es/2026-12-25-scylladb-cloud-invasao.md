---
title: "ScyllaDB: una credencial eliminada, pero no revocada, trajo de vuelta al invasor"
description: "Un informe independiente describe 17 horas entre un servicio interno expuesto y las contraseñas de las bases de datos de clientes."
pubDate: 2026-12-25T08:32:25-03:00
sourceName: "NebuSec"
sourceUrl: "https://nebusec.ai/research/scylladb-security-incident/"
cover: "https://covers.duarte.top/covers/20261224-post-358-1218.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "nuvem", "credenciais"]
---

**En una línea:** borrar la credencial del almacén no la invalida; al día siguiente de la contención, el invasor volvió con otras que aún eran válidas.

## Qué ocurrió
Entre el 16 y el 19 de diciembre, un invasor atacó Scylla Cloud, el servicio gestionado de base de datos de ScyllaDB. Según NebuSec, contratada para investigar, la entrada fue una falla hasta entonces desconocida en un pequeño servicio interno de seguimiento de builds, accesible desde internet. Este expuso el token de administrador de Jenkins, y de allí salieron todas las credenciales almacenadas.

En cerca de 17 horas el invasor llegó a producción, donde leyó contraseñas de bases de datos de clientes. También clonó repositorios privados. Para entrar en cada clúster, creó reglas de firewall que permitían el acceso desde sus propios servidores. Fueron esas reglas, vistas en la cuenta de un cliente, las que revelaron el ataque el día 18.

ScyllaDB notificó a 11 clientes y dice que hubo salida de datos en un pequeño número de clústeres, sin evidencia de alteración. La empresa afirma que solo Scylla Cloud fue afectado.

## Por qué importa
Tras la primera contención, el invasor volvió el día 19. NebuSec explica que las credenciales usadas se habían eliminado de Jenkins, pero seguían siendo válidas en los emisores.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Servicio interno expuesto a internet | Falla explotada para obtener el token de Jenkins | Alta |
| Credenciales concentradas en el CI | Extraídas en bloque | Crítica |
| Datos en clústeres de clientes | 11 clientes notificados; lectura confirmada en parte de ellos | Alta |
| Revocación incompleta | Segunda oleada el 19 de diciembre | Alta |

## Qué hacer esta semana
1. Clientes de Scylla Cloud: cambiar contraseñas, revisar las IP permitidas y eliminar usuarios desconocidos — Datos y Seguridad.
2. Enumerar las credenciales guardadas en el CI, con emisor, alcance y dueño — Ingeniería de plataforma.
3. Incluir en el plan de respuesta la revocación en el emisor, con verificación de que la clave dejó de funcionar — Seguridad.
4. Señal de que funcionó: una credencial de prueba revocada es rechazada en todos los servicios.

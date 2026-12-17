---
title: "Redis: de un servicio de pruebas a los backups de 26 clientes"
description: "Tokens de GitHub y una clave de acceso comprometida llevaron al atacante a credenciales internas y a copias de bases de clientes."
pubDate: 2026-12-17T17:05:00-03:00
sourceName: "Redis"
sourceUrl: "https://redis.io/blog/security-incident-redis-development-systems-122026/"
cover: "https://covers.duarte.top/covers/20261216-redis-invasao-1720.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "supply-chain", "github", "backup", "eua"]
---

**En una línea:** el backup tiene los mismos datos que producción y necesita el mismo inventario y el mismo control de acceso.

## Qué ocurrió
El 16 de diciembre de 2026, Redis publicó el relato de un incidente en sus sistemas de desarrollo. El 13 de diciembre, el atacante accedió a un servicio usado para gestionar resultados de pruebas y, con una clave de acceso comprometida, leyó credenciales almacenadas. El 14 de diciembre, usó tokens de GitHub comprometidos para insertar workflows maliciosos en repositorios públicos e internos, que expusieron credenciales en logs y archivos. El atacante también obtuvo 8,4 MB de backups de 26 bases de nivel de entrada, adquiridas mediante servicios de terceros y guardadas en un storage gestionado por Redis. La empresa revocó los tokens el 14 de diciembre, desactivó GitHub Actions en 208 repositorios hasta el día 15, cambió claves de GitHub Apps y de firma de paquetes y dice haber contactado a los dueños de todas las bases afectadas. Hasta ahora no encontró manipulación de paquetes o imágenes.

## Por qué importa
El acceso a los datos de clientes no vino de producción, sino de copias de backup accesibles con una clave guardada en un entorno de desarrollo. Los pipelines de CI concentran credenciales que alcanzan datos reales.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Tokens de GitHub comprometidos y workflows maliciosos | Comunicado de Redis | Alta |
| Backups de clientes leídos con clave de acceso | 8,4 MB de 26 bases | Alta |
| Integridad de paquetes | Sin manipulación confirmada; revisión en curso | Media |

## Qué hacer esta semana
1. Inventariar los backups con datos de clientes y quién o qué tiene permiso de lectura — responsable: DPO y equipo de nube.
2. Revisar las credenciales guardadas en CI y servicios de prueba, con alcance mínimo y rotación — responsable: DevSecOps.
3. Señal de que funcionó: ninguna credencial de pipeline puede leer el storage de backups de clientes.

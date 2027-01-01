---
title: "Crypto.com avisa a clientes sobre datos de transacciones tras la intrusión en ScyllaDB"
description: "La plataforma de criptoactivos dice que los fondos están seguros, pero no informa cuántos clientes fueron notificados."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "crypto.news"
sourceUrl: "https://crypto.news/crypto-com-scylladb-transaction-data-security-incident"
cover: "https://covers.duarte.top/covers/20261231-crypto-com-scylladb-dados-transacoes-1743.jpg"
tipo: incidente
pais: global
tags: ["terceiros", "criptoativos", "banco-de-dados", "vazamento"]
---

**En una línea:** el incidente en un proveedor de bases de datos llega al cliente final de una plataforma de intercambio, con un alcance aún sin cifra.

## Qué ocurrió

Crypto.com informó el 31/12/2026 que los datos de transacciones de clientes de su Exchange pueden haberse visto afectados por el incidente de seguridad en ScyllaDB, proveedora de bases de datos.

La empresa dice que esa es la única categoría de datos posiblemente afectada, que ya contactó a todos los clientes potencialmente afectados y que los fondos nunca estuvieron en riesgo. No informó cuántos fueron avisados, qué registros están implicados ni si hubo acceso confirmado.

ScyllaDB relató que, entre el 16 y el 19/12, un intruso usó credenciales robadas para leer secretos en sus cuentas de nube y abrir acceso de red a un número limitado de clústeres de clientes. En algunos de ellos, leyó datos. La proveedora notificó a 11 clientes. Crypto.com no dijo si está en ese grupo.

## Por qué importa

Un historial de transacciones no mueve dinero, pero puede mostrar quién mueve fondos, cuánto y cuándo. A un estafador, eso le ayuda a elegir el objetivo y a escribir un mensaje convincente.

El caso también muestra la cadena de aviso: primero el proveedor habla con la empresa, y después la empresa tiene que descubrir cuáles de sus clientes estaban en esa base de datos.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Datos de transacciones de la Exchange | Pueden haberse visto afectados; acceso no confirmado | Media |
| Proveedor de bases de datos | Intrusión confirmada por ScyllaDB; 11 clientes notificados | Alta |
| Fondos de clientes | La empresa dice que nunca estuvieron en riesgo | Baja |

## Qué hacer esta semana

1. Listar qué bases de clientes están en bases de datos gestionadas por terceros y qué datos guarda cada una — Datos y Arquitectura.
2. Revisar las alertas de cambios en reglas de red y de lecturas fuera de lo habitual en esos clústeres — Seguridad en la nube.
3. Señal de que funcionó: con un aviso del proveedor, la lista de titulares afectados sale en horas, sin búsqueda manual.

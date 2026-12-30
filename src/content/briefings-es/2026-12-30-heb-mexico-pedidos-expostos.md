---
title: "H-E-B México detiene las ventas en línea tras un acceso indebido a pedidos"
description: "Las tarjetas y contraseñas quedaron fuera, según la cadena; el domicilio y el historial de compras, no."
pubDate: 2026-12-30T17:02:27-03:00
sourceName: "MVS Noticias"
sourceUrl: "https://mvsnoticias.com/economia/2026/12/28/h-e-b-mexico-sufre-ciberataque-y-suspende-ventas-en-linea-758287.html"
cover: "https://covers.duarte.top/covers/20261230-heb-mexico-pedidos-expostos-0802.jpg"
tipo: incidente
pais: mx
tags: ["vazamento", "varejo", "mexico"]
---

**En una línea:** un pedido de supermercado reúne nombre, teléfono, domicilio y rutina del hogar, incluso sin ningún dato de tarjeta.

## Qué ocurrió
H-E-B México informó el 28 de diciembre de 2026 que identificó, el día 24, un acceso no autorizado a algunos pedidos de su plataforma de compras en línea, que atiende a las marcas H-E-B y Mi Tienda del Ahorro. La cadena pausó aplicaciones y sitios por precaución, abrió una investigación con especialistas externos y está aplicando una actualización de seguridad.

Según la empresa, se vieron involucrados nombre, correo electrónico, teléfono, domicilio de entrega e historial de pedidos de ciertos clientes. Los datos de pago y las credenciales de acceso no se vieron afectados, y la cadena dice que no almacena datos de pago. Los clientes afectados están siendo avisados por correo electrónico. Las tiendas físicas funcionan con normalidad.

La cobertura consultada no indica el número de afectados, la forma de entrada del invasor ni la fecha de regreso de las ventas en línea.

## Por qué importa
El historial de pedidos permite una estafa convincente: quien llama sabe qué se compró y dónde se entregó. También puede sugerir hábitos, composición del hogar y, según los artículos, información de salud.

La certificación PCI-DSS, citada por la empresa, trata de los datos de tarjeta. No cubre el resto del registro del cliente.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Exposición de contacto, domicilio e historial | Confirmada por la empresa para ciertos clientes | Alta |
| Estafa con datos reales de compra | La cadena advirtió que nunca pide contraseña, tarjeta ni pago por mensaje, llamada o correo electrónico | Alta |
| Interrupción de las ventas en línea | Aplicaciones y sitios pausados, sin fecha de regreso | Media |

## Qué hacer esta semana
1. Identificar dónde se guarda el historial de pedidos, por cuánto tiempo y quién puede consultarlo — responsable: datos y comercio electrónico.
2. Reducir la retención de domicilios y artículos de pedidos antiguos, y crear una alerta para consultas en volumen — responsable: ingeniería y seguridad.
3. Señal de que funcionó: la empresa puede decir, el mismo día, a qué pedidos y a qué clientes se accedió.

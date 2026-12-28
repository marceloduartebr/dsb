---
title: "Mapfre: el acceso de corredurías expone datos de asegurados en España"
description: "El invasor usó credenciales válidas en el portal de mediadores; en algunos casos también quedó expuesta la cuenta bancaria de cobro."
pubDate: 2026-12-28T08:32:59-03:00
sourceName: "Escudo Digital"
sourceUrl: "https://www.escudodigital.com/ciberseguridad/aseguradoras-mapfre-occident-brechas-datos.html"
cover: "https://covers.duarte.top/covers/20261225-mapfre-corretoras-vazamento-1215.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "seguros", "terceiros", "espanha"]
---

**En una línea:** el invasor entró en el portal de Mapfre como si fuera un corredor, con credenciales que funcionaban.

## Qué ocurrió

Mapfre España informó a clientes de que detectó un acceso no autorizado a su portal digital de mediadores, usado por corredores de seguros. El invasor usó credenciales válidas de usuarios de distintas corredurías.

Según Escudo Digital, se obtuvieron nombre, apellidos, DNI (documento de identidad español) y detalles de los recibos de las pólizas: primas, importes, vencimientos y la cuenta bancaria de cobro. El portal Roams matiza que el conjunto varía de un cliente a otro y que la cuenta bancaria no quedó expuesta en todos los casos. También según Roams, Mapfre detectó la actividad a finales de noviembre.

La aseguradora bloqueó los accesos, preservó evidencias y notificó a la Agencia Española de Protección de Datos (AEPD), a las fuerzas de seguridad y a las corredurías implicadas. Dijo no tener indicios de fraude con los datos. No informó cuántos clientes fueron afectados ni cuándo comenzaron los accesos.

En otro caso, la aseguradora Occident confirmó el 22 de diciembre un acceso no autorizado que expuso nombre, apellidos y tipo de póliza de algunos clientes. La empresa afirma que los datos bancarios, los contactos y las contraseñas no se vieron afectados, que corrigió la vulnerabilidad y que notificó a la AEPD. No hay un vínculo público entre los dos incidentes.

## Por qué importa

Un corredor necesita consultar pólizas, y el portal existe para eso. Cuando la credencial es válida, lo que diferencia al invasor del socio es el comportamiento: cuántos registros abre, de qué clientes y a qué ritmo.

Los datos de los recibos hacen más convincente la estafa. La propia Mapfre alertó de que la combinación puede sustentar peticiones falsas de pago o de cambio de cuenta.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Credenciales válidas de corredurías | Confirmado por Mapfre | Alta |
| DNI y cuenta bancaria de cobro | Exposición confirmada; la cuenta varía por cliente | Alta |
| Fraude con datos reales de la póliza | Alerta de Mapfre; sin casos conocidos | Alta |
| Nombre y tipo de póliza en Occident | Confirmado por la empresa | Media |

## Qué hacer esta semana

1. Exigir MFA resistente al phishing en los portales de socios y revisar las cuentas sin uso — identidad.
2. Limitar a cada socio a su propia cartera y enmascarar la cuenta bancaria en pantalla — dueño del portal.
3. Alertar cuando un usuario externo consulte clientes fuera de su patrón — operaciones de seguridad.
4. Señal de que funcionó: es posible listar qué clientes consultó un usuario de socio en los últimos 90 días.

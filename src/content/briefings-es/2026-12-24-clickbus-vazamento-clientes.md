---
title: "ClickBus: ataque detectado el 10/12, clientes avisados el 21/12"
description: "El acceso a parte de la base de clientes se confirma en la semana de Navidad, sin número de afectados."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "O Tempo / Folhapress"
sourceUrl: "https://www.otempo.com.br/economia/2026/12/22/empresa-que-vende-passagens-de-onibus-clickbus-e-alvo-de-ataque-cibernetico"
cover: "https://covers.duarte.top/covers/20261224-post-351-0802.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "transporte", "lgpd", "brasil"]
---

**En una línea:** decir que se filtró "parte de la base" solo ayuda al cliente cuando la empresa sabe decir qué parte.

## Qué ocurrió
ClickBus, plataforma brasileña de venta de pasajes de autobús, confirmó el 22 de diciembre de 2026 que sufrió un ciberataque. En el comunicado enviado a los clientes el día 21, la empresa dice haber identificado el incidente el 10 de diciembre y confirma un acceso no autorizado a una parte de la base de datos de clientes, con información como nombre y correo electrónico.

Según Band, la empresa informó que parte de la información fue divulgada de forma indebida el día 21. Los pasajes comprados siguen siendo válidos y los embarques transcurren con normalidad. El caso está en manos de la ANPD, la autoridad brasileña de protección de datos, y de las autoridades policiales.

ClickBus no informó cuántas personas fueron afectadas. Diário do Transporte señala que la nota recibida no aclara si se vieron alcanzados contraseñas, datos bancarios o de tarjeta. El periódico cita además la reivindicación de un grupo llamado WhiteArmor, que alega tener registros de cerca de 20,3 millones de consumidores y 82 millones de pedidos. La empresa no confirmó esas cifras.

## Por qué importa
El aviso llegó en la semana de mayor movimiento en las terminales de autobuses. Los mensajes falsos de cancelación, cambio de fecha o reembolso resultan más convincentes cuando usan el nombre y el correo correctos, y el pasajero con viaje programado tiene poco tiempo para verificar.

La propia empresa recomienda cambiar la contraseña de la cuenta y la de otros servicios en que se repita. Sin la lista completa de campos expuestos, el cliente no sabe de qué riesgo debe protegerse.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso no autorizado a la base de clientes | Comunicado de la empresa a los clientes | Alta |
| Estafas con tema de viaje, reembolso o cambio de fecha | Alerta de la propia empresa | Alta |
| Volumen y campos alegados por el grupo criminal | No confirmados por la empresa | En investigación |

## Qué hacer esta semana
1. Probar si el equipo logra enumerar, por titular, los campos guardados en la base de clientes y en sus copias — responsable: privacidad, con ingeniería de datos.
2. Preparar el modelo de aviso al titular con campos expuestos, fecha y canal oficial de contacto — responsable: delegado de protección de datos (DPO) y atención al cliente.
3. Señal de que funcionó: en un ejercicio, la empresa llega al número de afectados y a los campos expuestos en horas.

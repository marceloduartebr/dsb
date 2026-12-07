---
title: "Vox informa de la extracción de datos de afiliados a través de un proveedor y aún investiga qué campos se vieron afectados"
description: "Un archivo interno de coordinación territorial puede revelar la función de cada persona en el partido; la AEPD fue notificada."
pubDate: 2026-12-07T08:35:00-03:00
sourceName: "El Plural"
sourceUrl: "https://elplural.com/politica/espana/vox-denuncia-haber-sido-victima-hackeo-afecta-datos-personales-afiliados_806387102"
cover: "https://covers.duarte.top/covers/20261205-vox-fornecedor-vazamento-0803.jpg"
tipo: incidente
pais: eu
tags: ["gdpr", "terceiros", "espanha", "dados-sensiveis"]
---

**En una línea:** un archivo operativo compartido con un proveedor guardaba datos de categoría especial, y el responsable del tratamiento aún no sabe qué campos salieron.

## Qué ocurrió
El 4 de diciembre de 2026, el partido español Vox envió un mensaje a sus afiliados, revelado por El País, sobre un incidente de seguridad ocurrido a través de uno de sus proveedores, con extracción no autorizada de datos de un archivo interno de coordinación territorial. El partido dice que todavía está identificando los campos afectados, que la información puede revelar el papel del destinatario en la organización y ser usada en comunicaciones fraudulentas, y que comunicó el caso a la AEPD y a las autoridades competentes. El proveedor no fue identificado y no hay cifra de personas afectadas.

## Por qué importa
La afiliación o la función en un partido político es un dato de categoría especial (art. 9 del RGPD). A diferencia de una contraseña, no se puede cambiar, y su exposición abre espacio al phishing dirigido, el acoso y la presión. Los archivos de coordinación, hojas de cálculo y listas operativas suelen quedar fuera del inventario de datos sensibles.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Proveedor con acceso a un archivo interno | Mensaje del partido a los afiliados | Alta |
| Dato de categoría especial (afiliación/función política) | Naturaleza del archivo de coordinación | Alta |
| Uso de los datos en comunicaciones fraudulentas | Alerta del propio partido | Media |

## Qué hacer esta semana
1. Mapear hojas de cálculo y archivos operativos compartidos con terceros que contengan datos de categoría especial — responsable: DPO.
2. Revisar el acceso de los proveedores a esos archivos y el registro de quién descargó qué — responsable: seguridad.
3. Señal de que funcionó: ante un incidente, puedes decir en horas qué campos y cuántos titulares había en el archivo.

---
title: "DigiCert: un skimmer de tarjetas entró en el carrito por el servicio de traducción"
description: "Sansec halló el código el 22 de diciembre; no se sabe cuánto tiempo estuvo activo ni cuántos compradores fueron afectados."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "Sansec"
sourceUrl: "https://sansec.io/research/quickfetch-supply-chain-attacks"
cover: "https://covers.duarte.top/covers/20261223-digicert-skimmer-onelink-1925.jpg"
tipo: incidente
pais: us
tags: ["skimmer", "supply-chain", "cartoes", "terceiros", "eua"]
---

**En una línea:** el script de un proveedor se ejecuta en la página de pago con el mismo alcance que el código de la propia empresa, y debe entrar en el inventario de quienes acceden a datos de tarjeta.

## Qué ocurrió
Sansec, empresa de seguridad de comercio electrónico, encontró el 22 de diciembre de 2026 un skimmer de tarjetas en el carrito de compras de DigiCert, que vende los certificados usados en HTTPS. El código entró por OneLink, servicio de traducción de TransPerfect. OneLink aloja un archivo de configuración por cliente, y el invasor añadió JavaScript al archivo de DigiCert en todas las versiones de idioma. Los archivos de otros 77 clientes de OneLink estaban limpios.

Cuando el comprador hace clic para pagar, el skimmer recopila número de tarjeta, vencimiento, CVV, nombre, dirección, teléfono y correo electrónico. Sansec no informa cuánto tiempo estuvo activo el código ni cuántas personas fueron afectadas. El informe trata solo del carrito y no describe impacto en la emisión de certificados. Hasta la tarde del 23 de diciembre, no localizamos un pronunciamiento público de DigiCert.

Sansec atribuye el ataque al grupo que llama QuickFetch, activo desde al menos junio. El 21 de diciembre, el grupo alteró dos scripts alojados por Clarip, uno de ellos usado en el sitio de Barnes & Noble; ambos fueron limpiados el mismo día. En México, Sansec cita a la boletera Boletia, cuyo archivo en la fila virtual Queue-Fair fue alterado el 10 de diciembre, y a la operadora de parques Xcaret, con un script de publicidad de Preciso alterado. También halló un código preparado para la minorista colombiana Alkosto, sin confirmación de robo de datos.

## Por qué importa
El ataque no exigió alterar el servidor de la tienda. Bastó con cambiar un archivo alojado por un proveedor. Según Sansec, los archivos alterados desde octubre estaban, en su mayoría, en almacenamiento de Amazon, Microsoft y Google, lo que apunta a claves robadas o a almacenamiento abierto a escritura.

El skimmer se entrega y devuelve los datos por WebRTC, la tecnología de videollamadas del navegador. La regla connect-src de la Content Security Policy no bloquea ese canal, y las herramientas que solo observan solicitudes HTTP no ven el robo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Script de terceros en la página de pago | Skimmer en el carrito de DigiCert vía OneLink | Crítica |
| Salida de datos por WebRTC | Canal descrito por Sansec, fuera del alcance de connect-src | Alta |
| Archivo del proveedor en la nube con escritura indebida | Hipótesis de Sansec, con base en tres proveedores | Alta |
| Alcance desconocido | Sin período de exposición ni número de afectados | Alta |

## Qué hacer esta semana
1. Enumerar todos los scripts de terceros que cargan en el carrito y en el checkout, con dueño y justificación, y retirar los que no sean necesarios para el pago — responsable: comercio electrónico y seguridad de aplicaciones.
2. Buscar en los registros de DNS y en las páginas de pago los dominios publicados por Sansec, como wxqzav.com y selusogrowh.com — responsable: operaciones de seguridad.
3. Preguntar a los proveedores de traducción, publicidad, accesibilidad y analítica quién puede alterar el archivo de su cuenta y cómo se registra el cambio — responsable: gestión de terceros.
4. Señal de que funcionó: cualquier cambio en un script del checkout genera una alerta el mismo día, con un responsable identificado.

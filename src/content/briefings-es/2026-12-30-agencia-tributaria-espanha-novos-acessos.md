---
title: "El fisco español sufre un segundo acceso indebido en diciembre, ahora con domicilios"
description: "El primer formulario se cerró. Otros seguían aceptando certificados válidos y mostraban más datos."
pubDate: 2026-12-30T17:02:28-03:00
sourceName: "Agencia Tributaria"
sourceUrl: "https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/diciembre/29/actualizacion-aviso-17-diciembre-sobre-electronica.html"
cover: "https://covers.duarte.top/covers/20261230-agencia-tributaria-espanha-novos-acessos-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "identidade", "governo", "espanha"]
---

**En una línea:** cerrar el formulario del que se abusó resuelve ese formulario, y el mismo tipo de acceso puede funcionar en otro.

## Qué ocurrió
La Agencia Tributaria (AEAT), el fisco de España, informó el 29 de diciembre de 2026 que detectó, el día 26, nuevos accesos no autorizados a datos personales en su sede electrónica. Se usaron certificados electrónicos cualificados válidos. La agencia bloqueó el acceso a los formularios afectados y reforzó la vigilancia.

Es una actualización del aviso del 17 de diciembre. El primer episodio, entre el 4 y el 9 de diciembre, consistió en consultas masivas en el modelo 289 y mostraba nombre y apellidos asociados a un NIF. Ahora aparecieron también datos del domicilio fiscal y la fecha de nacimiento.

El aviso no informa cuántos contribuyentes resultaron afectados, qué formularios se usaron ni cuándo comenzaron los nuevos accesos.

## Por qué importa
La propia AEAT alerta sobre cartas falsas con datos correctos que reclaman una deuda inexistente o piden una cuenta bancaria para una supuesta devolución. Para comprobarlas, indica verificar en la sede electrónica el código seguro (CSV) impreso en el documento.

El certificado válido confirma la credencial presentada. No dice si quien la usa es el titular, ni si esa consulta tiene sentido.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Certificados válidos usados sin autorización | Confirmado por la AEAT en los dos avisos | Alta |
| Exposición de domicilio fiscal y fecha de nacimiento | Confirmada, sin número de afectados | Alta |
| Cartas falsas en nombre del fisco | Riesgo señalado por la propia AEAT | Alta |

## Qué hacer esta semana
1. Listar todos los formularios y API que devuelven datos personales a partir de un identificador, incluidos los de autocompletado — responsable: arquitectura y privacidad.
2. Limitar el volumen de consultas por credencial y revisar los certificados de socios con acceso — responsable: identidad y seguridad.
3. Señal de que funcionó: una consulta masiva de prueba, hecha con una credencial válida, dispara una alerta en minutos.

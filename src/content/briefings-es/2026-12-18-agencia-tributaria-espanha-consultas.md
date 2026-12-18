---
title: "La Agencia Tributaria confirma consultas masivas de nombres de contribuyentes con certificados de colaboradores"
description: "Entre el 4 y el 9 de diciembre, certificados de colaboradores sociales se usaron para vincular NIF con nombres de forma masiva; la AEAT no dice cuántos."
pubDate: 2026-12-18T08:31:00-03:00
sourceName: "Agencia Tributaria"
sourceUrl: "https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/diciembre/17/consulta-no-autorizada-nombres-apellidos-electronica.html"
cover: "https://covers.duarte.top/covers/20261218-agencia-tributaria-espanha-consultas-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "espanha", "terceiros", "certificado-digital", "setor-publico"]
---

**En una línea:** bastó un certificado válido de colaborador para convertir una función de ayuda en un servicio de consulta masiva de nombres por NIF.

## Qué ocurrió
El 17 de diciembre de 2026, la Agencia Tributaria (AEAT) publicó en su sede electrónica que detectó, entre el 4 y el 9 de diciembre, consultas masivas no autorizadas a un sistema de ayuda para cumplimentar el modelo 289. Al introducir un NIF, el asistente completaba el nombre y los apellidos del contribuyente (o la razón social), incluso de personas que nunca habían presentado ese modelo.

Las consultas se hicieron con certificados electrónicos válidos de colaboradores sociales, como gestorías y asesorías, que podrían haber sido sustraídos por los autores. Según la AEAT, por esa vía no era posible acceder a declaraciones, cuentas bancarias ni contraseñas. El organismo bloqueó los accesos detectados y cerró el formulario. El aviso no indica el número de contribuyentes consultados, cómo se descubrió el incidente ni quién está detrás.

## Por qué importa
El ataque no explotó un fallo técnico: usó una función legítima, con la identidad de un tercero autorizado, en un volumen anómalo durante seis días. El par nombre + NIF es justo lo que hace convincente un mensaje de phishing fiscal, y la propia AEAT advierte que un mensaje con esos datos no prueba que provenga del organismo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Certificados de colaboradores sociales posiblemente robados | Aviso de la AEAT, 17/12/2026 | Alta |
| Asistente que devolvía la identidad para cualquier NIF | Aviso de la AEAT | Alta |
| Seis días de consultas hasta el bloqueo | Fechas del 4 al 9/12 en el aviso | Media |
| Phishing con nombre y NIF reales | Alerta de la propia AEAT | Alta |

## Qué hacer esta semana
1. Listar las funciones de consulta abiertas a socios que devuelven datos personales y fijar límites de volumen por certificado o credencial — arquitectura y seguridad de aplicaciones.
2. Crear una alerta para picos de consulta por socio y revisar qué terceros tienen certificados activos y para qué — seguridad de la información y gestión de terceros.
3. Señal de que funcionó: una prueba con volumen anómalo desde una credencial de socio genera una alerta el mismo día, y cada consulta queda registrada con el titular consultado.

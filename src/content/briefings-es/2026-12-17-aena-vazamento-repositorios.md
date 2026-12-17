---
title: "Aena confirma una filtración en repositorios de documentos y aún no sabe qué salió"
description: "La operadora de los aeropuertos españoles avisó a cinco organismos, pero no dijo qué documentos se llevaron ni cuántas personas figuran en ellos."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "Infobae"
sourceUrl: "https://www.infobae.com/espana/2026/12/16/aena-investiga-una-filtracion-de-datos-tras-un-acceso-no-autorizado-a-sus-sistemas/"
cover: "https://covers.duarte.top/covers/20261217-aena-vazamento-repositorios-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "infraestrutura critica", "aeroportos", "espanha", "gdpr"]
---

**En una línea:** Aena notificó rápido, pero el alcance de la filtración depende de saber qué había en los repositorios de documentos, la parte menos mapeada de cualquier empresa.

## Qué ocurrió
Aena, la operadora de los aeropuertos de España, informó el 16 de diciembre de 2026 que un agente externo accedió sin autorización a varios repositorios documentales de la empresa el 14 de diciembre, con filtración de información almacenada en ellos. La compañía dice haber adoptado medidas técnicas y organizativas para contener el incidente, informó a la Policía Nacional, a la Agencia Española de Protección de Datos (AEPD), al CCN-CERT, a la Oficina de Coordinación de Ciberseguridad (OCC) y al Centro Nacional de Protección de Infraestructuras Críticas (CNPIC), y contactó a los colectivos afectados, pidiendo disculpas a clientes, usuarios y trabajadores. La operación de los aeropuertos sigue con normalidad. La empresa recomendó cambiar contraseñas y prestar atención a comunicaciones sospechosas.

## Por qué importa
Aena no informó el tipo de documento sustraído, el volumen, quiénes están afectados ni el vector de entrada, y dice que la investigación aún determina el alcance definitivo. Los repositorios de documentos mezclan contratos, copias de documentos de identidad, hojas de cálculo exportadas y correspondencia, sin un esquema que permita medir la exposición de una sola vez.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso externo a repositorios documentales | Confirmado por Aena, ocurrido el 14/12 | Alta |
| Datos de clientes, usuarios y trabajadores | Disculpas a los tres grupos; volumen no informado | Alta |
| Phishing y uso de credenciales | Recomendación de cambiar contraseñas y alerta sobre mensajes sospechosos | Media |

## Qué hacer esta semana
1. Ejecutar descubrimiento de datos personales en los tres mayores repositorios de documentos y carpetas compartidas — responsable: equipo de datos con seguridad.
2. Definir la retención y eliminar copias de documentos de identidad que ya no tienen finalidad — responsable: DPO.
3. Señal de que funcionó: la empresa puede decir, por repositorio, cuántos archivos contienen datos personales y de qué categorías.

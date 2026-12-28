---
title: "NHG Health: una encuesta de satisfacción abre el acceso a datos de 1,1 millones de personas"
description: "La red pública de Singapur descubrió en diciembre tres accesos al CRM ocurridos en agosto y septiembre."
pubDate: 2026-12-28T08:33:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/singapore-healthcare-data-breach-impacts-11-million-people/"
cover: "https://covers.duarte.top/covers/20261225-nhg-health-singapura-vazamento-1215.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "saude", "crm", "singapura"]
---

**En una línea:** la historia clínica estaba en otro sistema, pero el CRM guardaba códigos de enfermedades crónicas junto al nombre y al documento de identidad.

## Qué ocurrió

NHG Health, red pública de salud de Singapur, y Synapxe, responsable de la tecnología de la salud pública del país, informaron el 24 de diciembre de 2026 de que se accedió sin autorización a datos personales de cerca de 1,1 millones de personas.

El acceso al sistema de relación con pacientes (CRM) ocurrió en tres ocasiones, en agosto y septiembre. Se descubrió el 22 de diciembre, durante una verificación de amenazas. La puerta de entrada fue una aplicación de encuestas de satisfacción: la investigación preliminar apunta a una debilidad en la aplicación y al uso indebido de una clave de sesión, lo que dificultó separar el acceso del invasor del acceso legítimo.

Los datos incluyen nombre, contacto, número del documento nacional de identidad (NRIC), edad y códigos administrativos de enfermedades crónicas. Las historias clínicas y los datos financieros están en sistemas separados y, según el comunicado, no se accedió a ellos.

El ministro de Salud, Ong Ye Kung, dijo que no hay evidencia de alteración o extracción de los datos ni petición de rescate. Para él, pudo haber sido un ataque oportunista con herramientas de IA. Las autoridades no confirmaron qué herramienta se usó. Se dio aviso a la agencia de ciberseguridad, a la comisión de protección de datos y a la policía, y la causa exacta sigue en investigación.

## Por qué importa

Las encuestas de satisfacción suelen entrar en el inventario como herramienta de marketing. Cuando una de ellas se comunica con el CRM, hereda el alcance del CRM.

Un código administrativo también es un dato de salud si permite saber que alguien tiene una enfermedad crónica. En Brasil, la LGPD trata los datos de salud como sensibles, estén en la historia clínica o en un campo de registro.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Aplicación de encuestas expuesta a internet | Puerta de entrada confirmada en la investigación preliminar | Alta |
| Uso indebido de clave de sesión | Confirmado; dificultó la detección | Alta |
| Códigos de enfermedades crónicas en el CRM | Acceso confirmado | Alta |
| Extracción de los datos | Sin evidencia, según el ministro | En investigación |

## Qué hacer esta semana

1. Enumerar las aplicaciones de encuestas y formularios conectadas al CRM y lo que puede leer cada credencial — dueño del CRM.
2. Buscar campos que revelen condiciones de salud fuera de los sistemas clínicos — privacidad y datos.
3. Reducir la validez de las claves de sesión y alertar sobre lecturas en volumen por cuentas de integración — seguridad.
4. Señal de que funcionó: la credencial de la encuesta lee solo los campos de la encuesta.

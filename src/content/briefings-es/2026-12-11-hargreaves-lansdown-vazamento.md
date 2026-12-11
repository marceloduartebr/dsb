---
title: "Hargreaves Lansdown pierde datos de inversores con saldos de las carteras y no dice cuántos clientes fueron afectados"
description: "La corredora británica dice que el dinero está seguro, pero los datos robados bastan para estafas convincentes; un relato apunta al chatbot de IA."
pubDate: 2026-12-11T08:33:00-03:00
sourceName: "The Register"
sourceUrl: "https://www.theregister.com/security/2026/12/09/hargreaves-lansdown-breach-exposes-investor-details-and-holdings-balances/5315649"
cover: "https://covers.duarte.top/covers/20261211-hargreaves-lansdown-dados-clientes-0730.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "setor-financeiro", "reino-unido", "ia"]
---

**En una línea:** los datos de identificación más el saldo de la cartera no mueven dinero, pero hacen mucho más creíble la próxima estafa.

## Qué ocurrió
Hargreaves Lansdown, plataforma británica de inversiones para personas físicas, avisó a sus clientes por correo electrónico que los atacantes se llevaron nombre, fecha de nacimiento, National Insurance number, datos de contacto e información de cuenta, incluidos los saldos de las posiciones, según The Register el 9 de diciembre. La empresa dice que el incidente fue contenido y resuelto, que no hay acceso indebido en curso y que avisó a las autoridades competentes. Afirma no haber encontrado acceso a datos bancarios, copias de documentos, contraseñas ni a los Secure Numbers usados en la autenticación, y ofrece monitoreo de crédito a los clientes.

No informó cuántos clientes fueron afectados ni cómo entraron los atacantes. La base superaba los 2,2 millones de clientes en junio de 2026. Relatos citados por The Register indican que el blanco habría sido el chatbot de IA de la empresa; Hargreaves Lansdown no lo confirmó.

## Por qué importa
El saldo de la cartera y el número de seguro social son lo que separa una estafa genérica de una llamada que parece venir de la corredora. Y, si el vector fue un asistente de IA, el caso muestra que los canales de atención automatizados pueden leer más de lo que deberían.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Exfiltración de datos personales y saldos | Confirmada por la empresa en correo a los clientes | Alta |
| Phishing y vishing con datos reales | Alerta de la propia empresa a los clientes | Alta |
| Chatbot de IA como puerta de entrada | Relatos de prensa; no confirmado | Por confirmar |

## Qué hacer esta semana
1. Listar las bases que cada asistente de IA de atención puede consultar y con qué credencial — responsable: arquitectura con seguridad.
2. Limitar las respuestas del asistente a los datos del cliente autenticado en la conversación y registrar cada consulta — responsable: producto digital.
3. Señal de que funcionó: una prueba de inyección de prompt no logra traer datos de otro cliente.

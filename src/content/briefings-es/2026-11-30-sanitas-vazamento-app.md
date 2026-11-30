---
title: "Sanitas: la intrusión en la app MiSanitas expone el DNI y la lista de informes médicos de clientes"
description: "Sin diagnósticos, pero con nombre, documento y especialidad: lo suficiente para estafas muy convincentes."
pubDate: 2026-11-30T17:02:00-03:00
sourceName: "Xataka"
sourceUrl: "https://www.xataka.com/seguridad/sanitas-confirma-ciberataque-a-su-app-advierte-riesgo-alto-fraude-estafas"
cover: "https://covers.duarte.top/covers/20261129-sanitas-vazamento-app-1909.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "saude", "espanha", "rgpd", "phishing"]
---

**En una línea:** un metadato de salud expuesto no se cambia como una contraseña: el riesgo de fraude dura mucho más que el incidente.

## Qué ocurrió
El 24 de noviembre de 2026, Sanitas detectó intentos masivos de acceso no autorizado a perfiles de clientes en la app MiSanitas, y algunos tuvieron éxito. Según el correo enviado a los clientes, al que tuvo acceso Xataka, quedaron expuestos nombre, apellidos, DNI y la lista de informes de la sección "Informes médicos". La empresa afirma que no se accedió a diagnósticos ni resultados, que confirmó la exfiltración tras una investigación interna, que la situación se controló en horas y que lo comunicó a la policía y a la AEPD. No se divulgaron el número de afectados ni el vector de entrada.

## Por qué importa
Los datos de salud son categoría especial en el RGPD, y la lista de informes revela la especialidad consultada. Con nombre, DNI y ese contexto, las estafas que suplantan a la clínica o a la aseguradora se vuelven creíbles. La propia Sanitas habla de "riesgo alto" de phishing e ingeniería social.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
|---|---|---|
| Acceso masivo a cuentas de la app (posible credential stuffing) | Intentos masivos informados por la empresa | Alta |
| Exposición de identificadores inmutables (DNI) | Correo a los clientes | Alta |
| Metadatos de salud (lista de informes) | Correo a los clientes | Alta |
| Phishing dirigido tras el incidente | Alerta de la propia empresa | Media |

## Qué hacer esta semana
1. Incluir los metadatos de salud (listas de informes, especialidades, agendas) en el inventario de datos sensibles — DPO.
2. Revisar límites de intentos, MFA y detección de accesos masivos en las apps de clientes — equipo de seguridad de aplicaciones.
3. Señal de que funcionó: poder enumerar, por cliente, qué campos expone una app después del inicio de sesión.

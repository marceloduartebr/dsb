---
title: "Yazio: una intrusión en el entorno de análisis expone datos de 26,5 millones"
description: "Peso, altura y metas de dieta estaban vinculados a nombre y correo electrónico en el entorno de análisis de la app alemana."
pubDate: 2026-12-23T17:02:41-03:00
sourceName: "CyberInsider"
sourceUrl: "https://cyberinsider.com/yazio-data-breach-26-million-users/"
cover: "https://covers.duarte.top/covers/20261222-yazio-vazamento-1226.jpg"
tipo: incidente
pais: eu
tags: ["yazio", "vazamento", "dados-de-saude", "credenciais", "gdpr"]
---

**En una línea:** el invasor no necesitó la aplicación; le bastó una credencial técnica del entorno interno de análisis, donde los datos corporales estaban vinculados a personas identificables.

## Qué ocurrió
Yazio, aplicación alemana de conteo de calorías y nutrición, sufrió el acceso a datos de usuarios el 15 y 16 de noviembre de 2026. La empresa descubrió la intrusión el 18 de noviembre y publicó el primer aviso el 2 de diciembre, según Malwarebytes y Bitdefender.

De acuerdo con la notificación entregada al fiscal general de California, citada por CyberInsider, el invasor usó credenciales técnicas comprometidas para entrar en un entorno interno de análisis de datos. El alcance solo se conoció con el registro publicado por el fiscal general de Texas el 18 de diciembre: 26,5 millones de usuarios.

Los datos varían según la cuenta: nombre, correo electrónico, fecha de nacimiento, peso, altura, metas de dieta e información de suscripción y facturación. Para un grupo menor, también ciudad, código postal y datos de servicios conectados, como Polar. Yazio afirma que no se accedió a contraseñas, números completos de tarjeta ni cuentas bancarias y que no hay evidencia de publicación o uso indebido.

La empresa bloqueó el acceso, cambió credenciales y claves, revocó las conexiones con Polar y notificó a la autoridad de protección de datos. Según Malwarebytes, hubo una exigencia de dinero, y Yazio dice que no pagó.

## Por qué importa
Los entornos de análisis suelen recibir copias amplias de la base de producción y tienen otro conjunto de accesos. Cuando los identificadores viajan junto con los datos, una sola credencial técnica expone el perfil completo de la persona. Los datos corporales y la fecha de nacimiento no se pueden cambiar después del incidente y hacen más convincentes las estafas de adelgazamiento o de cobro.

Yazio también advierte que quizá no pueda contactar a quienes borraron la cuenta o usaron la app sin registrarse. La pregunta que queda para cualquier empresa es qué existe todavía sobre esas personas fuera del sistema principal.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Credencial técnica comprometida | Notificación a California, citada por CyberInsider | Alta |
| Datos corporales vinculados a nombre y correo en el entorno de análisis | Tipos de datos enumerados por la empresa | Alta |
| Phishing con datos reales de suscripción | Alerta del propio Yazio | Media |

## Qué hacer esta semana
1. Enumerar qué campos personales y de salud existen en el entorno de análisis y eliminar o seudonimizar los que no tengan un uso definido — responsable: datos y DPO.
2. Inventariar las credenciales técnicas con acceso a ese entorno, cambiar las antiguas y reducir permisos — responsable: seguridad e ingeniería de datos.
3. Señal de que funcionó: una consulta con credencial de análisis no devuelve nombre, correo electrónico ni fecha de nacimiento, y los registros de cuentas borradas no aparecen.

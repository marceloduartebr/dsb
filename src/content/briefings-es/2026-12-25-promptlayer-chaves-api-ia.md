---
title: "PromptLayer cierra sus puertas tras el robo de claves de API de clientes"
description: "Un invasor leyó por completo las tablas de credenciales de proveedores de IA; la empresa dice que no puede delimitar todo el acceso."
pubDate: 2026-12-25T17:02:29-03:00
sourceName: "PromptLayer"
sourceUrl: "https://www.promptlayer.com/"
cover: "https://covers.duarte.top/covers/20261225-promptlayer-chaves-api-ia-0755.jpg"
tipo: incidente
pais: us
tags: ["chaves-de-api", "ia", "terceiros", "credenciais", "eua"]
---

**En una línea:** quien entrega claves de API a una herramienta de IA necesita saber cuáles entregó, porque la revocación depende del cliente incluso cuando el proveedor deja de existir.

## Qué ocurrió
PromptLayer, plataforma estadounidense para gestionar prompts y registrar llamadas a modelos de IA, informó el 22 de diciembre de 2026 que cerrará la empresa. El panel y la API no volverán a estar en línea.

Según el informe de la propia empresa, el invasor entró en la infraestructura de producción el 18 de diciembre, probablemente por una falla en la integración con proveedores personalizados. La cuenta de servicio comprometida tenía permisos excesivos y dio acceso a las credenciales de la base de datos y a la clave de cifrado que protegía las claves de API de los clientes. El día 19, un token de GitHub comprometido permitió crear dos copias temporales de la base de datos de producción.

En las dos copias, el invasor consultó las mismas cinco tablas de credenciales y secretos. El descifrado está confirmado para claves de OpenAI y Anthropic, pero PromptLayer considera comprometidas todas las credenciales de proveedores que guardaba. La empresa también cita reportes de uso no autorizado en los proveedores.

Una de las copias registró consultas que devolvieron 50 mil registros de usuarios, 50 mil de workspaces y 50 mil de organizaciones, con nombres, correos electrónicos, hashes de contraseña cuando existían y metadatos de cuenta.

## Por qué importa
El cifrado no protegió las claves porque la misma cuenta de servicio alcanzaba los datos y la clave para descifrarlos.

La empresa no encontró evidencia de extracción masiva de logs de solicitudes, ni extracción confirmada de prompts o conjuntos de datos. Pero la auditoría configurada en ese momento no registraba el acceso a cada archivo ni quién lo leyó, y Google confirmó que esa información no puede recuperarse. Por eso, PromptLayer no descarta el acceso a registros individuales.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Claves de proveedores de IA | Tablas leídas por completo; descifrado confirmado para OpenAI y Anthropic | Crítica |
| Cuenta de servicio con permisos excesivos | Acceso a la base de datos y a la clave de cifrado | Crítica |
| Datos de cuenta y workspace | Consultas con 50 mil registros en cada una de tres categorías | Alta |
| Logs de solicitudes | Sin evidencia de extracción masiva; auditoría insuficiente para descartar el acceso | Media |

## Qué hacer esta semana
1. Revocar en cada proveedor toda clave que haya pasado por PromptLayer, incluidas las de prueba, y revisar uso y facturación desde el 18 de diciembre — responsable: ingeniería de plataforma.
2. Enumerar las herramientas de IA que guardan claves de la empresa, con responsable, alcance y límite de gasto de cada clave — responsable: seguridad y equipos de IA.
3. Verificar qué tipo de dato personal o confidencial iba en los prompts y en los logs enviados a la plataforma — responsable: privacidad.
4. Señal de que funcionó: ninguna clave antigua responde y cada clave activa tiene dueño y proveedor identificados.

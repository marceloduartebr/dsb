---
title: "La Seguridad Social de EE. UU. corta conexiones con los sistemas estatales de seguro de desempleo tras una ola de ataques"
description: "La SSA suspendió el enlace usado para verificar la identidad de quien solicita el beneficio, después de ataques a al menos 17 estados."
pubDate: 2026-12-16T08:38:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/social-security-cuts-links-to-state-systems-unemployment"
cover: "https://covers.duarte.top/covers/20261215-ssa-seguro-desemprego-ataque-0759.jpg"
tipo: incidente
pais: us
tags: ["setor-publico", "integracoes", "identidade", "estados-unidos", "ataque"]
---

**En una línea:** cuando el socio es atacado, la integración se vuelve un riesgo, y solo la reconecta con seguridad quien sabe qué pasa por ella.

## Qué ocurrió
El 12 de diciembre de 2026, la Social Security Administration (SSA) informó que suspendió temporalmente las conexiones con los sistemas estatales de seguro de desempleo, para impedir que un incidente se propague más allá de su punto de origen, y que trabaja con socios federales para restablecer el enlace con los estados no afectados o confirmados como seguros. Los estados usan datos de la SSA para verificar la identidad de quien solicita el beneficio. La medida sigue a ataques contra al menos 17 sistemas estatales de seguro de desempleo en una semana, con al menos 7 portales fuera de servicio. Maryland declaró el estado de emergencia y desconectó su portal; Illinois apagó el sistema estatal de contabilidad después de que la empresa mantenedora CGI reportara actividad sospechosa, con interrupciones vinculadas a CGI también en Iowa, Colorado y Arizona. El Departamento de Trabajo coordina la respuesta con los estados.

## Por qué importa
El enlace entre la SSA y los estados existe para validar identidades con datos sensibles. En un ataque en cadena, cada integración es un camino posible para que el problema se propague, y la decisión de reconectar depende de saber exactamente qué transporta cada conexión.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Propagación por integración entre organismos | Suspensión de las conexiones por la SSA | Alta |
| Proveedor común a varios estados | Interrupciones vinculadas a CGI en cuatro estados | Alta |
| Fraude de beneficios con datos de identidad | Ataques a portales de seguro de desempleo | Alta |

## Qué hacer esta semana
1. Inventariar las integraciones con socios y organismos externos y los datos personales que transporta cada una — Arquitectura / Privacidad.
2. Definir para cada integración un plan de corte y de reconexión con criterio de seguridad — Seguridad / Continuidad.
3. Señal de que funcionó: la empresa puede apagar una integración específica sin tumbar las demás y sabe decir qué titulares dejan de ser atendidos.

---
title: "Barracuda ESG: tercera falla explotada desde noviembre da root sin login y borra logs"
description: "CVE-2026-151754 (CVSS 9,2) entra en el KEV; los atacantes obtuvieron root, dejaron persistencia y limpiaron registros en los appliances afectados."
pubDate: 2026-12-18T17:05:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/cisa-flags-21-flaws-under-active-attack.html"
cover: "https://covers.duarte.top/covers/20261218-barracuda-esg-vulnerabilidade-1400.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "barracuda", "email", "perimetro"]
---

**En una línea:** corregir el ESG cierra la puerta, pero solo un log guardado fuera del appliance muestra si alguien pasó por ella.

## Qué ocurrió
El 17 de diciembre de 2026, la CISA añadió al catálogo Known Exploited Vulnerabilities (KEV) la CVE-2026-151754, una falla de inyección de comandos del sistema operativo en el Barracuda Email Security Gateway (ESG), con CVSS 9,2. Según Barracuda, la explotación no exige credenciales válidas: basta con acceso a la interfaz web. El fabricante confirmó explotación en "un número limitado de appliances ESG"; en la actividad investigada, los atacantes obtuvieron root, instalaron archivos maliciosos persistentes y eliminaron entradas de log. Censys identificó cerca de 3.440 appliances ESG con servicios de correo accesibles desde internet, unos 980 en EE. UU.; no se sabe cuántos son vulnerables. El plazo de la CISA para las agencias federales es el 20 de diciembre.

Es la tercera falla del ESG explotada desde noviembre: CVE-2026-116606 (elusión de autorización sin autenticación) y CVE-2026-111560 (ejecución de comandos como root con acceso administrativo) entraron en el KEV el mes pasado.

## Por qué importa
El gateway de correo procesa adjuntos, contratos y datos personales de clientes y socios. Con root y logs borrados en el propio equipo, la empresa pierde la capacidad de decir qué se leyó, condición para evaluar si hay datos personales involucrados y si es necesario notificar.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Inyección de comandos sin autenticación en la interfaz web | CVE-2026-151754, CVSS 9,2, KEV el 17/12 | Crítica |
| Persistencia y borrado de logs tras obtener root | Investigación de Barracuda citada por The Hacker News | Alta |
| Exposición en internet | Cerca de 3.440 appliances según Censys | Alta |

## Qué hacer esta semana
1. Confirmar la versión de cada ESG, aplicar la corrección de Barracuda y sacar la interfaz web de internet — responsable: equipo de infraestructura de correo.
2. Comparar los logs enviados al SIEM con los locales del appliance desde noviembre y buscar huecos — responsable: SOC.
3. Señal de que funcionó: ningún ESG con interfaz expuesta y logs continuos fuera del appliance durante todo el período desde la primera CVE de noviembre.

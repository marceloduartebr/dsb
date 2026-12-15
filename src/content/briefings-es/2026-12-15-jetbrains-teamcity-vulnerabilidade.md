---
title: "TeamCity: falla sin inicio de sesión (CVE-2026-136858) permite secuestrar agentes de build y entra en el KEV"
description: "Un atacante sin credenciales toma un agente de build y se lleva los secretos que pasan por el pipeline."
pubDate: 2026-12-15T08:31:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html"
cover: "https://covers.duarte.top/covers/20261214-jetbrains-teamcity-vulnerabilidade-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "supply-chain", "cicd", "kev", "jetbrains"]
---

**En una línea:** un agente de build secuestrado entrega los secretos del pipeline, y esos secretos siguen valiendo después del parche.

## Qué ocurrió

JetBrains divulgó el 3 de diciembre de 2026 la CVE-2026-136858 (CVSS 9,1), una falla de autorización (CWE-639) en TeamCity On-Premises. Un atacante sin autenticación que alcance el servidor por HTTP(S) puede hacerse pasar por un agente de build ya autorizado, interceptar builds, acceder a secretos y alterar resultados y artefactos. watchTowr reportó intentos de explotación, con atacantes probando IDs de agentes bajos y comunes; según la empresa, tomar un agente puede requerir dos solicitudes HTTP.

El 10 de diciembre, la CISA incluyó la falla en el catálogo KEV, con plazo hasta el 13 de diciembre para las agencias federales. Versiones corregidas: 2026.1.7, 2026.2.3 y 2026.3. Para quien no puede reiniciar el servidor, hay un plugin de corrección (TeamCity 2021.2 o superior). TeamCity Cloud ya fue corregido.

## Por qué importa

Los servidores de CI concentran credenciales de nube, de registros de paquetes y de bases de datos. Un artefacto alterado también puede llevar código del atacante a los builds y entornos que lo consumen después.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Suplantación de agente sin inicio de sesión | Aviso de JetBrains; CVSS 9,1 | Crítica |
| Robo de secretos de los builds | JetBrains cita acceso a secretos | Alta |
| Artefactos alterados en la cadena | JetBrains cita alteración de artefactos | Alta |
| Explotación activa | KEV de la CISA el 10/12; intentos vistos por watchTowr | Alta |

## Qué hacer esta semana

1. Actualizar TeamCity On-Premises o aplicar el plugin de corrección; restringir /app/agents a las IP de los agentes esperados — responsable: Ingeniería de plataforma.
2. Inventariar y rotar los secretos usados por los builds desde la divulgación — responsable: Seguridad de aplicaciones.
3. Señal de que funcionó: ningún agente registrado fuera de la lista conocida y todos los secretos expuestos con fecha de rotación registrada.

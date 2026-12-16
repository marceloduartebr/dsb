---
title: "Vite: una falla en el servidor de desarrollo se convierte en puerta para robar credenciales de agentes de IA"
description: "CVE-2026-140097 entró en el KEV y se explota para llevarse tokens de Claude Code, Codex y Gemini CLI de máquinas de desarrolladores."
pubDate: 2026-12-16T08:36:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html"
cover: "https://covers.duarte.top/covers/20261214-vite-falha-credenciais-ia-1231.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "supply-chain", "credenciais", "ia", "kev"]
---

**En una línea:** el entorno de desarrollo se convirtió en una bóveda de credenciales, y el atacante ya sabe dónde guarda las suyas cada agente de IA.

## Qué ocurrió
La CVE-2026-140097 (CVSS 9,1), una falla de escape inadecuado en el servidor de desarrollo de Vite, permite ejecución remota de código sin inicio de sesión cuando el servidor queda accesible por la red (opción `--host`/`server.host`, proxy inverso o redirección de puertos). Las correcciones salieron el 9 de noviembre (versiones 6.4.6, 7.3.8, 8.1.7, 8.2.5 y 8.3.7); el identificador CVE se publicó el 30 de noviembre. Según SecurityWeek, la explotación comenzó antes de la publicación del CVE, y VulnCheck contabilizó actividad procedente de más de 700 direcciones IP. La CISA incluyó la falla en el catálogo KEV el 11 de diciembre, con un plazo de tres días para los organismos federales.

Lupovis encontró un implante instalado en 48 direcciones de 39 redes en 20 países. Abre un endpoint oculto (`/_sw_rpc`) dentro del propio servidor, intenta escalar privilegios mediante sudo sin contraseña o el socket de Docker, planta una clave SSH y recolecta credenciales de Claude Code, OpenAI Codex, Gemini CLI y Google Antigravity, además de archivos `.env`, `~/.aws` y `~/.kube/config`.

## Por qué importa
Las credenciales de los agentes de IA de programación suelen tener acceso a repositorios, nubes y datos que el desarrollador alcanza. Rara vez entran en el inventario de secretos de la empresa y casi nunca tienen una rotación definida.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Servidor Vite expuesto en la red | CVE-2026-140097 en el KEV desde el 11/12 | Crítica |
| Robo de tokens de agentes de IA | Lista de archivos buscados publicada por Lupovis | Alta |
| Escalada vía Docker/sudo | Técnica descrita en el implante `/_sw_rpc` | Alta |

## Qué hacer esta semana
1. Actualizar Vite a una versión corregida y prohibir `--host` fuera de redes aisladas — responsable: ingeniería de plataforma.
2. Rotar tokens de agentes de IA, claves de nube y `.env` de las máquinas que expusieron el servidor — responsable: seguridad de aplicaciones.
3. Señal de que funcionó: un inventario de qué credenciales de agentes de IA existen, dónde están y quién las revoca.

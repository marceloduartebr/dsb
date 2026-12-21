---
title: "Mitel confirma la explotación de ocho fallas en MiCollab, una con CVSS 9,9"
description: "Los atacantes ya usan el componente de conferencias para recolectar credenciales de dominio, y la corrección exige un hardening que detiene el servicio."
pubDate: 2026-12-21T08:35:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html"
cover: "https://covers.duarte.top/covers/20261218-mitel-micollab-falhas-exploradas-1826.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "voip", "mitel", "exploracao-ativa"]
---

**En una línea:** el servidor de comunicaciones se convirtió en puerta de entrada a credenciales de dominio, y casi nadie lo trata como repositorio de datos.

## Qué ocurrió
El 17/12/2026 Mitel publicó la revisión 3.0 del aviso MISA-2026-0015 y confirmó la explotación activa de ocho CVE en MiCollab (hasta 10.3.0.18) y en MiVoice Business Solution Virtual Instance (hasta R2.1.0.9-5): CVE-2026-146888, CVE-2026-146879, CVE-2026-146868, CVE-2026-146859, CVE-2026-146857, CVE-2026-155117, CVE-2026-155111 y CVE-2026-155112. Las puntuaciones CVSS 3.1 son de la propia Mitel: 9,9 para la carga arbitraria de archivos en el Client Service (CVE-2026-146868) y 9,0 para la inyección de comandos sin autenticación en AWV (CVE-2026-146888), que exige un ID de conferencia activa.

Según The Hacker News, Lupovis observó a un atacante explotando AWV para recolectar credenciales de dominio y datos, con web shells en /home/e-smith/awc/slides/. Mitel afirma que las fallas de inyección de comandos en NPM no fueron explotadas.

## Por qué importa
Hasta el catálogo del 17/12, estas ocho CVE no estaban en el KEV de CISA; otras cinco fallas de MiCollab entraron en el KEV el 25/11/2026. El patrón se repite: el mismo producto, expuesto en internet, atacado en secuencia. Las medidas de hardening recomendadas interrumpen el servicio, lo que tiende a retrasar la corrección.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Inyección de comandos sin login en AWV | Explotación confirmada por Mitel | Crítica |
| Carga arbitraria en el Client Service | CVSS 9,9 (Mitel), explotada | Crítica |
| Robo de credenciales de dominio | Informe de Lupovis | Alta |

## Qué hacer esta semana
1. Actualizar a MiCollab 10.3 HF1 (10.3.0.105) o MiVB SVI R2.1.0.9-6 y aplicar el KB000129466. Responsable: equipo de telecomunicaciones.
2. Cerrar AWV en los puertos 80 y 443 hacia internet y buscar archivos .php, .sh, .log u .out en /home/e-smith/awc/slides/. Responsable: SOC.
3. Señal de que funcionó: cuentas de servicio de MiCollab con contraseña cambiada y ningún acceso anómalo al directorio en los logs.

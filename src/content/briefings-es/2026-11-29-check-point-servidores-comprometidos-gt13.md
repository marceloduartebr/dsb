---
title: "GreyNoise identifica servidores de gestión Check Point comprometidos en 22 organizaciones"
description: "La campaña GT13 robó bases de datos de firewall, credenciales y archivos de la CA interna entre el 17 de octubre y el 2 de noviembre, con uso de la CVE-2026-16232."
pubDate: 2026-11-29T08:32:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hackers-compromise-check-point-servers-in-22-organizations/"
cover: "https://covers.duarte.top/covers/20261125-check-point-servidores-comprometidos-gt13-0813.jpg"
tipo: incidente
pais: global
tags: ["check-point", "firewall", "cve", "threat-intel"]
---

En una línea: el servidor que gestiona el firewall se convirtió en fuente de credenciales y certificados para los atacantes.

## Qué ocurrió
GreyNoise detectó una campaña, rastreada como GT13, que comprometió 24 servidores Check Point Security Management en 22 organizaciones de 17 países, entre el 17 de octubre y el 2 de noviembre de 2026, cuando la empresa perdió visibilidad. Entre las víctimas hay gobierno, servicios financieros, energía, transporte, minería y manufactura. Los ataques partieron de 99 IP, y un servidor Rejetto HTTP File Server comprometido mediante la CVE-2026-61500 sirvió de relay. En la postexplotación se observó la CVE-2026-16232, un bypass de autenticación en SmartConsole que Check Point marcó en julio como zero-day explotado. Los intrusos robaron bases de datos de firewall, credenciales, configuraciones y archivos de la CA interna, descargaron políticas de seguridad e intentaron movimiento lateral. El acceso inicial no fue determinado.

## Por qué importa
Las consolas de gestión de seguridad concentran credenciales, configuraciones y material criptográfico, pero rara vez entran en el inventario de datos sensibles. Comprometerlas le da al atacante las llaves del resto del entorno.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
|---|---|---|
| Compromiso del servidor de gestión | 24 servidores en 22 organizaciones, según GreyNoise | Crítica |
| Bypass de autenticación CVE-2026-16232 | Explotación observada en la postexplotación | Crítica |
| Robo de credenciales y archivos de la CA | Actividad registrada por GreyNoise | Alta |

## Qué hacer esta semana
1. Confirmar la corrección de la CVE-2026-16232 y buscar los IoC publicados por GreyNoise en los servidores Check Point (responsable: Ingeniería de Red).
2. Rotar credenciales y revisar certificados emitidos por la CA interna si hay cualquier indicio (responsable: IAM y PKI).
3. Incluir las consolas de seguridad en el inventario de activos con datos sensibles y en el monitoreo del SOC (responsable: Seguridad de Datos).

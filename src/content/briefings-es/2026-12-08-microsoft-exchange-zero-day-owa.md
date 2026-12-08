---
title: "Zero-day en OWA de Exchange se explota y solo hay una mitigación de emergencia"
description: "Microsoft confirma la explotación de la CVE-2026-145693 mediante un correo preparado, sin parche disponible, y Exchange 2016 y 2019 no tendrán corrección."
pubDate: 2026-12-08T08:35:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html"
cover: "https://covers.duarte.top/covers/20261207-microsoft-exchange-zero-day-owa-1815.jpg"
tipo: vulnerabilidades
pais: global
tags: ["exchange", "zero-day", "owa", "microsoft", "e-mail"]
---

**En una línea:** basta con abrir un correo en OWA para que el atacante actúe en el buzón de la víctima, y la única defensa hoy es una mitigación que debe estar realmente aplicada.

## Qué ocurrió
El domingo 6 de diciembre de 2026, Microsoft publicó la alerta de la CVE-2026-145693 (CVSS 9,3), una falla de cross-site scripting en Outlook Web Access de Exchange Server Subscription Edition, y afirmó que ya se detectó su explotación. Un correo especialmente preparado ejecuta JavaScript en el navegador de quien lo abre en OWA, bajo condiciones de interacción que la empresa no detalló; el script puede leer y enviar mensajes de la víctima, y el atacante no necesita cuenta propia. No hay actualización de seguridad: Microsoft reactivó la mitigación de emergencia usada antes para la CVE-2026-42897, aplicada automáticamente por el Exchange Emergency Mitigation Service en servidores con la actualización de junio de 2026 o posterior, y disponible mediante el script EOMT para servidores aislados. La mitigación no protege sesiones en Internet Explorer ni en el modo IE de Edge. Según BleepingComputer, Exchange 2016 y 2019, fuera de soporte, también son vulnerables y no recibirán corrección. Exchange Online no está afectado. No hay atribución a ningún grupo.

## Por qué importa
Exchange on-premises sigue siendo común en gobierno, salud, industria y servicios financieros en América Latina. El buzón concentra años de adjuntos con datos personales, contratos y documentos regulados. Con un vector que actúa dentro de la sesión del usuario, el servidor puede parecer íntegro mientras el contenido de los buzones se lee y se reenvía.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Correo preparado ejecuta JavaScript en OWA | Alerta de Microsoft, explotación detectada | Crítica |
| Sin parche, solo mitigación | Microsoft: mitigación de emergencia, sin fecha de corrección | Alta |
| Exchange 2016 y 2019 sin corrección futura | BleepingComputer | Alta |
| Mitigación eliminada o bloqueada después de julio | The Hacker News: no vuelve sola | Media |

## Qué hacer esta semana
1. Confirmar en cada servidor que la mitigación está aplicada (`Get-ExchangeServer | Format-List Name,MitigationsApplied,MitigationsBlocked`) y ejecutar EOMT en los aislados — equipo de mensajería.
2. Mapear qué buzones guardan datos personales o regulados y priorizar la revisión de accesos a OWA desde el 6/12 en esos buzones — seguridad y privacidad.
3. Señal de que funcionó: todos los servidores con la mitigación activa, ningún acceso en modo IE y un plan con fecha para salir de Exchange 2016 y 2019.

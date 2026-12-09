---
title: "Nestlé investiga un ataque mientras dos grupos afirman tener datos de casi 1 millón de empleados"
description: "La empresa solo confirma la investigación y dice que la operación sigue normal; los delincuentes piden US$ 80 millones y hablan de fotos de documentos."
pubDate: 2026-12-09T17:05:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/nestle-investigating-potential-cyberattack-as-hackers-claim-data-theft/"
cover: "https://covers.duarte.top/covers/20261208-nestle-ciberataque-1723.jpg"
tipo: incidente
pais: eu
tags: ["ransomware", "suica", "identidades", "dados-de-funcionarios"]
---

**En una línea:** "sin impacto en las operaciones" no dice nada sobre los datos; Nestlé aún no sabe, o no dice, qué salió.

## Qué ocurrió
El 7 de diciembre de 2026, Nestlé publicó que investiga indicios de un incidente de ciberseguridad, contrató especialistas externos y no identificó impacto en las operaciones. Según SecurityWeek, el grupo Emperador incluyó a la empresa en su sitio de filtraciones y afirma tener 51 GB en 360 mil archivos, con cerca de 988 mil registros de empleados, más de 138 mil fotos de documentos y datos de pago, y pide US$ 80 millones hasta el 26 de diciembre. El grupo The Cabal también listó a Nestlé y dice tener más de 987 mil registros de usuarios de Azure AD/Entra ID. La empresa no confirmó el robo de datos.

## Por qué importa
Los números casi idénticos de los dos grupos sugieren el mismo origen de los datos, ya sea un intermediario de acceso en común o la republicación de uno por el otro. Si se confirma, el objetivo fue el directorio de identidades, que concentra quién es quién en la empresa y sirve de punto de partida para nuevos fraudes.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Directorio de identidades (Entra ID) | Afirmación de 987 mil registros de usuarios; no confirmada por la empresa | Alta |
| Documentos de identidad | Afirmación de 138 mil fotos de documentos; no confirmada | Alta |
| Extorsión con plazo | Rescate de US$ 80 millones hasta el 26 de diciembre | Media |

## Qué hacer esta semana
1. Listar qué atributos personales guarda el directorio de identidades más allá de lo necesario para autenticar — IAM y Privacidad.
2. Ubicar dónde están las fotos de documentos de empleados y visitantes, y quién puede acceder a ellas — Seguridad y RR. HH.
3. Señal de que funcionó: la empresa puede decir, en horas, qué datos expondría una filtración del directorio.

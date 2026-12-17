---
title: "Escocia: autoridad sanitaria es multada tras la filtración de 474.000 personas con contraseñas de cinco caracteres"
description: "El regulador británico multa a NHS Dumfries and Galloway con £102.900; un respaldo tenía pacientes desde 2004, incluidos 78.913 fallecidos."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/nhs-cyberattack-scotland-ransomware"
cover: "https://covers.duarte.top/covers/20261216-nhs-dumfries-galloway-multa-1302.jpg"
tipo: noticia
pais: eu
tags: ["multa", "saude", "ransomware", "reino-unido", "gdpr"]
---

**En una línea:** la multa es pequeña; el problema es que un respaldo con dos décadas de pacientes estaba a una contraseña de cinco caracteres de distancia.

## Qué ocurrió
El regulador británico de protección de datos (Information Commission, antes ICO) anunció el 16 de diciembre de 2026 una multa de £102.900 a NHS Dumfries and Galloway, autoridad sanitaria de Escocia, por el ataque del grupo INC Ransom en 2024. El monto inicial de £490.000 se redujo por la cooperación, por la protección del presupuesto público y por un acuerdo anticipado; la multa ya fue pagada.

Según The Record, el intruso entró en febrero de 2024 por la VPN con credenciales válidas de una cuenta que no debería tener acceso remoto. La National Crime Agency avisó a la institución dos días después. El 14 de marzo hubo una segunda intrusión, con copia de la base del Active Directory. Fueron cerca de 4,7 TB y más de 8,7 millones de archivos; 7,1 millones se publicaron tras la negativa a pagar el rescate.

Al menos 474.741 personas fueron afectadas, incluido un respaldo con hasta 459.254 pacientes registrados desde 2004 o 2005 (78.913 ya fallecidos), cerca de 12.487 empleados y candidatos y registros de salud ocupacional de 24 organizaciones externas. Entre los datos hay historias clínicas de salud mental de niños, pruebas genéticas, información de salud sexual y copias de pasaportes.

## Por qué importa
El regulador enumeró fallas básicas: contraseñas de cinco caracteres sin bloqueo de las más comunes, ausencia de MFA en el acceso remoto y en las cuentas de administrador, cuentas con acceso excesivo y ningún monitoreo capaz de detectar exfiltración de gran volumen. Los auditores habían alertado dos veces antes del ataque. La institución dijo primero que la mayoría de los pacientes probablemente no se había visto afectada; en junio de 2024 pasó a orientar a todos los hogares de la región a suponer que sus datos habían sido copiados.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Credencial válida en VPN sin MFA | Cuenta sin necesidad de acceso remoto usada en la entrada | Alta |
| Retención excesiva | Respaldo con pacientes desde 2004, incluidos fallecidos | Alta |
| Datos sensibles e inmutables | Salud mental de niños, pruebas genéticas | Crítica |
| Detección | Más de siete días sin detección; herramienta comprada y no instalada | Alta |

## Qué hacer esta semana
1. Listar las cuentas con acceso remoto y eliminar las que no lo necesitan; exigir MFA en las restantes y en todo administrador — responsable: IAM.
2. Inventariar respaldos y copias antiguas con datos personales sensibles, con conteo de titulares y plazo de retención — responsable: DPO con el equipo de datos.
3. Señal de que funcionó: la empresa puede decir, sin una investigación forense, cuántas personas y qué categorías de datos hay en cada repositorio crítico.

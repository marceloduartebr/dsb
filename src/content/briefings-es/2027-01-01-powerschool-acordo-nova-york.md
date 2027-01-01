---
title: "PowerSchool paga US$ 1,2 millones a Nueva York por la filtración de datos escolares"
description: "El acuerdo cita falta de MFA, monitoreo insuficiente y datos de exclientes que la empresa debería haber borrado."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "Procuradoria-Geral de Nova York"
sourceUrl: "https://ag.ny.gov/press-release/2026/attorney-general-james-secures-12-million-education-technology-company-failed"
cover: "https://covers.duarte.top/covers/20270101-powerschool-acordo-nova-york-1228.jpg"
tipo: noticia
pais: us
tags: ["powerschool", "educacao", "retencao-de-dados", "mfa", "sancao"]
---

**En una línea:** el acuerdo sanciona la falta de controles básicos y la conservación de datos que ya deberían haberse borrado.

## Qué ocurrió

La fiscal general de Nueva York, Letitia James, anunció el 31 de diciembre un acuerdo de US$ 1,2 millones con PowerSchool, junto con el Departamento de Educación del estado.

Según la investigación, hacia agosto de 2024 unos intrusos usaron la credencial de un ingeniero de soporte técnico de una subcontratista para entrar en PowerSource, el portal de soporte del sistema de información escolar. En aquel momento, la empresa no exigía autenticación multifactor a ciertos usuarios administrativos.

Entre el 21 y el 28 de diciembre de 2024, la misma credencial se usó para acceder a datos de 1.486.090 alumnos y profesores en Nueva York. Había nombres, fechas de nacimiento, contactos y, en algunos casos, alergias y número de Seguro Social, este último de cerca de 90.723 personas.

PowerSchool no supo del ataque hasta el 28 de diciembre, cuando recibió un correo de los intrusos.

## Por qué importa

Los intrusos también se llevaron archivos de exclientes que PowerSchool no había borrado, pese a políticas internas y contratos que exigían la eliminación.

El acuerdo obliga a la empresa a mantener un programa de seguridad con detección de actividad anómala, límites de acceso a los datos de alumnos, aviso anual a los clientes sobre retención y eliminación, y borrado de los datos en un plazo de hasta 90 días tras el fin del contrato.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Credencial de subcontratado sin MFA | Señalada por la investigación estatal | Crítica |
| Acceso sin detección durante cuatro meses | De agosto a diciembre de 2024 | Alta |
| Datos de exclientes no borrados | Archivos sustraídos en la intrusión | Alta |

## Qué hacer esta semana

1. Exigir MFA en todos los portales de soporte, incluso para cuentas de terceros. Responsable: identidad.
2. Identificar datos de contratos finalizados que aún estén en producción, copias de seguridad o adjuntos de tickets. Responsable: privacidad y TI.
3. Crear una alerta para consultas masivas hechas por cuentas de soporte. Responsable: SOC.
4. Señal de que funcionó: comprobante de eliminación por cada cliente finalizado y ninguna cuenta de soporte sin MFA.

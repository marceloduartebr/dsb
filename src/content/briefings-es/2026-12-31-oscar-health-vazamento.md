---
title: "Oscar Health: tres intrusiones en menos de un mes exponen datos de 8,1 millones de personas"
description: "Una cuenta de empleado, registros falsos de prestadores y credenciales robadas dieron acceso a SSN y datos clínicos en la aseguradora de salud estadounidense."
pubDate: 2026-12-31T17:03:21-03:00
sourceName: "Oscar Health"
sourceUrl: "https://www.hioscar.com/datasecuritynotice"
cover: "https://covers.duarte.top/covers/20261231-oscar-health-vazamento-0802.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "saude", "identidade", "terceiros", "estados-unidos"]
---

**En una línea:** la aseguradora perdió datos por tres caminos distintos, y uno de ellos fue el registro de prestadores falsos en su propio portal.

## Qué ocurrió

Oscar Health, aseguradora de salud de Estados Unidos, describió tres incidentes en un aviso actualizado el 23 de diciembre de 2026:

- **Cuenta de empleado:** accedida sin autorización y usada para copiar datos de afiliados el 22 y el 23 de noviembre. La empresa identificó el caso el día 23.
- **Cuentas falsas de prestador:** el 24 de noviembre, Oscar constató que se habían registrado de forma fraudulenta cuentas de prestadores de salud en su portal. Se usaron para obtener datos de elegibilidad y, en algunos casos, para presentar cobros fraudulentos. La empresa dice que esos cobros fueron o están siendo revertidos.
- **Credenciales comprometidas:** alrededor del 12 de diciembre, la empresa constató el uso de credenciales de prestadores, corredores y afiliados. Según Oscar, parecen haberse obtenido fuera de la empresa, por ejemplo en dispositivos de los titulares de las cuentas. En algunos casos hubo descarga de datos.

El registro del fiscal general de Texas, publicado el 28 de diciembre, lista 8.103.237 personas afectadas, de las cuales 1.584.789 en el estado. El aviso de Oscar no informa un total. La empresa dice que la gran mayoría de los afiliados no fue afectada por más de uno de los casos.

Los datos varían según la persona e incluyen nombre, dirección, fecha de nacimiento, SSN, diagnósticos, tratamientos, resultados de exámenes, medicamentos, número de afiliado e historial de cobros al plan. Las cartas comenzaron a enviarse el 23 de diciembre, con monitoreo de identidad gratuito.

Oscar afirma que los incidentes no afectaron la atención y que no espera un impacto material en sus operaciones o finanzas.

## Por qué importa

Los datos de salud ya se usaron para cometer fraude: la propia empresa confirma cobros falsos hechos con información de afiliados. Los diagnósticos y exámenes tampoco se pueden cambiar como una contraseña.

El caso muestra además que el portal de socios forma parte de la superficie de exposición. Empleado, prestador, corredor y afiliado entran por puertas diferentes y llegan a datos de la misma base.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Cuenta de empleado | Copia de datos el 22 y el 23/11, confirmada por la empresa | Alta |
| Registro fraudulento de prestador | Consulta de elegibilidad y cobros falsos, confirmados por la empresa | Alta |
| Credenciales obtenidas fuera de la empresa | Acceso a los portales y descarga de datos en algunos casos | Alta |
| Escala | 8.103.237 personas, según el registro de Texas; sin total en el aviso de Oscar | Crítica |

## Qué hacer esta semana

1. Revisar los registros de socios creados en los últimos 90 días y confirmar la identidad por un canal independiente — Gestión de terceros.
2. Limitar cuántos registros puede consultar por día cada cuenta de socio y alertar sobre volúmenes fuera de lo normal — Seguridad y dueños de las aplicaciones.
3. Exigir MFA resistente al phishing en los portales de socios e invalidar las sesiones de credenciales encontradas en infostealers — Identidad.
4. Mapear a qué bases con datos sensibles llega cada portal — Privacidad y datos.
5. Señal de que funcionó: el equipo puede listar, por cuenta de socio, qué registros se consultaron en la última semana.

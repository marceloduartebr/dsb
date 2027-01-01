---
title: "vCenter: una nueva falla explotada entra en el KEV, y la corrección de noviembre no basta"
description: "La CVE-2026-149566 exige administrador, pero permite ejecutar comandos en el servidor; el plazo federal en EE. UU. es el 2/1."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "SOCRadar"
sourceUrl: "https://socradar.io/blog/trellix-hx-vmware-vcenter-exploited-flaws-cisa-kev/"
cover: "https://covers.duarte.top/covers/20270101-vmware-vcenter-kev-0804.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vmware", "kev", "cve", "vcenter"]
---

**En una línea:** la nota 7,2 parece moderada porque la falla exige administrador, y dos fallas anteriores del mismo producto daban acceso sin contraseña.

## Qué ocurrió

El 30/12/2026, la CISA incluyó en el catálogo KEV la CVE-2026-149566 (CVSS 7,2), una inyección de comandos en el flujo de envío de correo (sendmail) de VMware vCenter. Las agencias federales civiles de EE. UU. tienen hasta el 02/01/2027 para corregirla.

El atacante necesita acceso de red y privilegios de administrador en vCenter. Con eso, ejecuta cualquier comando en el servidor. La CISA no detalla los ataques ni cómo se obtuvo el acceso de administrador. El aviso de Broadcom, actualizado el 18/12, no menciona explotación.

Las versiones corregidas son 9.1.2.0100, 9.0.2.0400 y 8.0 U3n. Quien instaló la 8.0 U3m o la 9.1.2 en noviembre aún necesita actualizar. No hay medida alternativa, y el aviso no lista una corrección para vCenter 7.0.

Otras dos fallas de vCenter, CVE-2026-123890 y CVE-2026-123903, permiten eludir la autenticación y también constan como explotadas. No hay evidencia pública de que se hayan usado junto con la nueva.

## Por qué importa

Exigir administrador reduce la nota de la falla. En la práctica, una credencial robada o una cuenta creada durante la explotación de las fallas de noviembre ya cumple ese requisito.

vCenter controla las máquinas virtuales de la empresa. Quien ejecuta comandos en ese servidor queda muy cerca de los datos de todas ellas.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| CVE-2026-149566 en vCenter | En el KEV desde el 30/12, con explotación confirmada por la CISA | Alta |
| Corrección incompleta | 8.0 U3m y 9.1.2 de noviembre no cubren la nueva falla | Alta |
| vCenter 7.0 | Sin corrección listada en el aviso de Broadcom | Alta |

## Qué hacer esta semana

1. Comprobar el número exacto de la versión de vCenter y actualizar a 8.0 U3n, 9.0.2.0400 o 9.1.2.0100 — Infraestructura.
2. Revisar las cuentas de administrador de vCenter creadas desde noviembre y eliminar las que no tienen dueño — Identidad.
3. Señal de que funcionó: todas las instancias en la versión corregida y cada administrador con un responsable identificado.

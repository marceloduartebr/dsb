---
title: "AdvancedMD se desconecta para contener una intrusión y deja 14 mil consultorios sin sistema"
description: "El proveedor no ve indicios de datos de pacientes afectados, pero la contención detuvo agenda, historia clínica y prescripción."
pubDate: 2026-12-24T08:32:41-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/cyberattack-disrupts-healthcare-platform-used-by-65000-us-practitioners/"
cover: "https://covers.duarte.top/covers/20261223-advancedmd-invasao-0802.jpg"
tipo: incidente
pais: us
tags: ["saude", "terceiros", "saas", "continuidade", "estados-unidos"]
---

**En una línea:** la contención del proveedor puede ser correcta y, aun así, detener la operación de quienes dependen de él.

## Qué ocurrió
AdvancedMD, proveedor de software de salud con sede en Utah, apagó toda su plataforma en la nube el 17 de diciembre de 2026, tras identificar actividad no autorizada en sus sistemas. Según SecurityWeek, la plataforma atiende a más de 65 mil profesionales, en más de 14 mil consultorios, además de más de 900 empresas de facturación médica. Quedaron fuera de servicio historias clínicas, agenda, prescripción electrónica, telesalud y cobros.

La empresa dice que la interrupción fue resultado de la medida preventiva, "no de la intrusión en sí", y que, hasta el momento, no cree que datos personales o de salud de clientes y pacientes estén involucrados. La previsión de retorno se aplazó varias veces, y no se esperaba que la plataforma volviera el 22 de diciembre. No se divulgó la naturaleza del ataque, y ningún grupo conocido se atribuyó la autoría. Se presentó una demanda colectiva en la Justicia federal de Utah en nombre de prestadores afectados.

## Por qué importa
Un único proveedor concentra el dato clínico y el proceso de miles de consultorios. Entre los afectados están LifeStance Health y clínicas menores, como Northern Neurology, de Alaska, que pidió a los pacientes copias de historias clínicas y exámenes. Aun sin filtración confirmada, la indisponibilidad del dato ya afecta la atención.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Actividad no autorizada en el entorno del proveedor | Aviso de AdvancedMD | Alta |
| Dependencia de una única plataforma SaaS | Parada en más de 14 mil consultorios | Alta |
| Exposición de datos de pacientes | La empresa no ve indicios hasta ahora; investigación en curso | Indefinida |

## Qué hacer esta semana
1. Enumerar los procesos críticos que dependen de un único proveedor SaaS y los datos que solo existen en él — responsable: continuidad de negocio.
2. Probar la exportación periódica de esos datos y su lectura fuera de la plataforma — responsable: TI y área de negocio.
3. Señal de que funcionó: el equipo logra operar un día entero con la copia externa, sin acceso al proveedor.

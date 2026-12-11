---
title: "Caixa apaga sistemas internos desde hace tres semanas y aún no dice si hubo acceso a datos"
description: "Cuatro TRF suspendieron plazos en causas de la Caixa por la indisponibilidad de los sistemas jurídicos, mientras el banco solo habla de impacto financiero."
pubDate: 2026-12-11T08:35:00-03:00
sourceName: "TRF4"
sourceUrl: "https://www.trf4.jus.br/trf4/controlador.php?acao=noticia_visualizar&id_noticia=30701"
cover: "https://covers.duarte.top/covers/20261211-caixa-sistemas-juridicos-contencao-0730.jpg"
tipo: incidente
pais: br
tags: ["ataque-hacker", "setor-financeiro", "brasil", "lgpd"]
---

**En una línea:** la Caixa lleva tres semanas en contención cibernética, con sistemas jurídicos fuera de línea, y responde sobre dinero, no sobre datos.

## Qué ocurrió
Mediante la Portaria 1073/2026, publicada el 4 de diciembre, el TRF4 suspendió del 30/11 al 11/12 los plazos de los procesos en que la Caixa Econômica Federal es parte, con posibilidad de prórroga. El motivo, según un oficio del propio banco, es la indisponibilidad de los sistemas corporativos, departamentales y jurídicos internos por medidas preventivas y de contención del área de TI y ciberseguridad, adoptadas a partir del 20 de noviembre. El TRF1, el TRF3 y el TRF6 también suspendieron plazos hasta el 11/12.

En una nota a la prensa, la Caixa dice que las acciones de protección pueden provocar indisponibilidad temporal en sistemas internos y que no se identificaron impactos financieros para el banco ni perjuicios a los recursos e inversiones de los clientes. Una columna publicada el 10/12 afirma, con fuentes no identificadas, que datos de clientes fueron expuestos y usados en estafas por WhatsApp y que las áreas de licitaciones y jurídica fueron afectadas. El banco no confirmó esa información.

## Por qué importa
La Caixa es el banco que opera el FGTS, programas sociales y vivienda para millones de brasileños. Cuando la respuesta pública se limita a "sin impacto financiero", queda abierta la pregunta que hace la LGPD: qué datos personales estaban en los sistemas afectados y si alguien accedió a ellos. Sin esa respuesta, no hay forma de saber a quién hay que avisar.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Indisponibilidad de sistemas jurídicos y corporativos | Oficio de la Caixa citado en la Portaria 1073/2026 del TRF4 | Alta |
| Posible exposición de datos de clientes | Columna con fuentes no identificadas; no confirmada por la Caixa | Por confirmar |
| Estafas por WhatsApp con falsos gerentes | Relato de la misma columna | Media |

## Qué hacer esta semana
1. Listar, para cada sistema interno que podría apagarse en una contención, qué datos personales guarda y de quién — responsable: DPO con arquitectura.
2. Ensayar la respuesta "qué fue accedido" para un sistema jurídico o de contratos, con base en registros de acceso reales — responsable: SOC.
3. Señal de que funcionó: la empresa logra decir en horas, y no en semanas, qué titulares estaban en las bases apagadas.

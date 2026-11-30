---
title: "Ataque al proveedor de Contabilis paraliza la nómina de al menos 18 municipios de Sergipe"
description: "Un único proveedor de contabilidad salió del aire y se llevó consigo la nómina de municipios que ahora no saben qué fue alterado."
pubDate: 2026-11-30T08:32:00-03:00
sourceName: "Infonet"
sourceUrl: "https://infonet.com.br/noticias/economia/problemas-ciberneticos-afetam-folha-salarial-de-duas-prefeituras-de-se/"
cover: "https://covers.duarte.top/covers/20261129-contabilis-prefeituras-sergipe-0754.jpg"
tipo: incidente
pais: br
tags: ["ataque", "terceiros", "setor-publico", "folha-de-pagamento", "brasil"]
---

**En una línea:** cuando la nómina de 18 municipios depende de un solo proveedor, la pregunta "¿qué fue alterado?" no tiene dueño.

## Qué ocurrió
Desde el 25 de noviembre de 2026, Contabilis, el sistema de contabilidad y RR. HH. de 3Tecnos usado por municipios de Sergipe, está fuera de servicio. El proveedor informó indicios de una posible intrusión cibernética y sacó la plataforma del aire como medida de seguridad. Según Infonet y AJN1, al menos 18 municipios fueron afectados, entre ellos Aracaju, Nossa Senhora do Socorro, Itabaiana, Barra dos Coqueiros, Tomar do Geru y Divina Pastora, además de la Fundación de Salud Parreiras Horta (FSPH), que confirmó fallas en la nómina.

Tomar do Geru informó alteraciones indebidas en datos de registro y movimientos financieros no reconocidos, suspendió el procesamiento de la nómina de noviembre y presentó una denuncia policial. Barra dos Coqueiros avisó que el pago previsto para el 30 de noviembre solo saldrá cuando los sistemas vuelvan y también presentó denuncia. Nossa Senhora do Socorro organizó una guardia de fin de semana para auditar los datos cuando se restablezca el acceso. Se dio aviso a la Secretaría de Seguridad Pública de Sergipe. En un comunicado, 3Tecnos dice que las bases de datos fueron preservadas y que, hasta ahora, no hay confirmación de filtración.

## Por qué importa
El sistema concentra datos de servidores públicos (CPF, datos bancarios, salarios) de varios municipios. La divergencia entre el proveedor ("datos preservados") y un municipio ("registro alterado") solo se resuelve con un registro de quién cambió qué. Sin ese rastro, cada municipio depende de la palabra del tercero para responder al servidor, a la ANPD y al Tribunal de Cuentas.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Compromiso de un proveedor compartido (SaaS de contabilidad y RR. HH.) | 3Tecnos informa indicios de intrusión; al menos 18 municipios afectados | Alta |
| Alteración de datos de registro y bancarios de servidores | Tomar do Geru informa registros indebidos y movimientos no reconocidos | Alta |
| Interrupción de la nómina | Los pagos del 30 de noviembre dependen del regreso del sistema | Media |
| Exposición de datos personales | El proveedor dice que no hay confirmación de filtración; investigación en curso | Por confirmar |

## Qué hacer esta semana
1. Listar qué datos personales de empleados guarda cada proveedor de nómina y contabilidad, y dónde — DPO con Compras.
2. Exigir por contrato el envío de logs de cambios en registros y datos bancarios, con plazo de entrega ante un incidente — Jurídico con TI.
3. Señal de que funcionó: ante un incidente en el proveedor, la empresa puede decir en 24 horas qué registros cambiaron y con qué credencial.

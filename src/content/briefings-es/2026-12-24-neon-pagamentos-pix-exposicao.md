---
title: "Neon: 471.843 claves Pix expuestas en una ventana de 119 días"
description: "El Banco Central habla de exposición de datos de registro; la fintech habla de consultas inusuales y niega una filtración."
pubDate: 2026-12-24T08:32:42-03:00
sourceName: "Agência Brasil"
sourceUrl: "https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/bc-comunica-exposicao-de-dados-de-471-mil-chaves-pix"
cover: "https://covers.duarte.top/covers/20261223-neon-chaves-pix-0802.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "pix", "banco-central", "fintech", "brasil"]
---

**En una línea:** cuando la consulta es legítima en la forma, solo el volumen y la traza por registro muestran que se convirtió en recolección de datos.

## Qué ocurrió
El Banco Central de Brasil informó el 22 de diciembre de 2026 la exposición de datos vinculados a 471.843 claves Pix de clientes de Neon Pagamentos. La exposición ocurrió del 1 de agosto al 27 de noviembre, por fallas puntuales en sistemas de la institución. Según la prensa, quedaron expuestos nombre, CPF, institución, agencia, número y tipo de cuenta, clave Pix y estadísticas de fraude. Contraseñas, saldos y extractos no se vieron afectados, según el BC.

Neon afirma haber identificado un patrón inusual de consultas a datos de registro en el Directorio de Identificadores de Cuentas Transaccionales (DICT) y dice que no identificó una filtración. El BC investigará el caso y puede aplicar sanciones. Es el séptimo incidente con Pix en 2026 y el 27.º desde noviembre de 2020. Según el relevamiento de Gazeta do Povo, es el segundo mayor de la serie, detrás del caso de Sisbajud, del CNJ.

## Por qué importa
Los datos de registro no mueven dinero, pero dan credibilidad a las estafas: quien llama ya sabe el nombre, el CPF, la agencia y la cuenta. El aviso oficial a los afectados se hará solo por la aplicación o por la banca en línea de Neon. El caso también muestra el límite del control de acceso: una consulta autorizada, repetida en volumen, puede exponer una base sin disparar las alertas tradicionales.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Consultas inusuales a datos de registro de Pix | Comunicado del BC y nota de Neon | Alta |
| Ventana larga de exposición | 1 de agosto a 27 de noviembre | Alta |
| Estafas con datos reales del cliente | Alerta del BC sobre contactos falsos | Media |

## Qué hacer esta semana
1. Definir límite y alerta de volumen por credencial en las API que devuelven datos personales — responsable: seguridad de la información.
2. Confirmar que los logs guardan qué registro se consultó, por quién y cuándo — responsable: ingeniería de datos y DPO.
3. Señal de que funcionó: una simulación de consulta masiva genera una alerta el mismo día, con la lista de titulares afectados.

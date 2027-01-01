---
title: "BRB suspende Pix tras un incidente de seguridad y no da plazo para reanudar los envíos"
description: "El banco dice que las cuentas y los datos de clientes no se vieron comprometidos, pero no explica cómo empezó el incidente."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "Money Times"
sourceUrl: "https://www.moneytimes.com.br/pix-do-brb-fica-fora-do-ar-apos-ocorrencia-de-seguranca-laml/"
cover: "https://covers.duarte.top/covers/20261231-brb-pix-suspenso-1212.jpg"
tipo: incidente
pais: br
tags: ["pix", "banco", "brasil"]
---

**En una línea:** BRB desconectó Pix para contener un incidente en su entorno interno y entró en el último día del año sin el envío de transferencias.

**Actualización (01/01/2027):** BRB informó el 31 de diciembre que la recepción de Pix se normalizó. El envío seguía sin estar disponible, sin fecha de regreso, según la última nota del banco, citada en un reportaje de la mañana del 1 de enero (hora de Brasilia).

## Qué ocurrió
BRB, el Banco de Brasilia, suspendió Pix, el sistema brasileño de pagos instantáneos, el miércoles 30 de diciembre de 2026, tras identificar lo que llamó una "ocurrencia de seguridad restringida al entorno interno de la institución", relacionada con ese sistema. En la mañana del jueves 31, los clientes aún no podían enviar Pix.

En un comunicado al mercado, el banco afirma que las cuentas, los recursos y los datos personales de los clientes no se vieron comprometidos y que ningún cliente sufrió pérdidas. Dice haber activado protocolos de seguridad y equipos especializados. Las transferencias TED, las transferencias entre cuentas de BRB, las tarjetas y los retiros siguieron disponibles. Sin embargo, según el calendario de Febraban, la federación de bancos, no hay compensación de TED el 31 de diciembre ni el 1 de enero; se reanuda el lunes 4.

Gazeta do Povo, que cita a Poder360, relata que los invasores llegaron a una capa intermedia del sistema de procesamiento de Pix e intentaron desviar dinero del propio banco. La recepción se normalizó el 31 de diciembre, según el banco. El comunicado de BRB no confirma un ataque de hackers ni informa si hubo pérdidas para la institución.

## Por qué importa
La capa entre el sistema del banco y la red de Pix mueve dinero con credenciales y certificados de la propia institución. Quien llega a ella puede no necesitar la contraseña de ningún cliente, y por eso la frase "cuentas de clientes intactas" responde solo a una parte de la pregunta.

Desconectar el servicio fue la contención disponible, y el costo apareció en la víspera de Año Nuevo. La otra parte es de evidencia: afirmar que los datos personales quedaron fuera depende de saber qué registros pasan por esa capa y quién los consultó.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso a la capa intermedia de Pix | Relato de la prensa, no confirmado por el banco | Alta |
| Indisponibilidad del envío de Pix | Confirmada por BRB, sin plazo de regreso | Alta |
| Datos personales de clientes | El banco dice que no se vieron comprometidos | En investigación |

## Qué hacer esta semana
1. Mapear los sistemas intermedios de pago, con las credenciales, los certificados y los datos personales que cada uno guarda — responsable: seguridad y medios de pago.
2. Probar la desconexión aislada de Pix, con límites, alertas y plan de comunicación para feriados — responsable: operaciones y continuidad.
3. Señal de que funcionó: el equipo corta solo la capa afectada y muestra, con registros, qué datos se consultaron en ella.

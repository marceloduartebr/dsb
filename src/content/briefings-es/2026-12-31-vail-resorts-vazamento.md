---
title: "Vail Resorts: una filtración expone 8,9 millones de correos de clientes y empleados"
description: "La empresa habla de acceso a una parte limitada de los sistemas; los datos publicados incluyen compras de Epic Pass, datos parciales de tarjeta y remuneración."
pubDate: 2026-12-31T17:03:21-03:00
sourceName: "Have I Been Pwned"
sourceUrl: "https://haveibeenpwned.com/Breach/Vail"
cover: "https://covers.duarte.top/covers/20261230-vail-resorts-vazamento-1726.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "extorsao", "turismo", "estados-unidos"]
---

**En una línea:** una parte limitada de los sistemas puede contener datos de millones de personas, y la empresa aún no ha dicho de cuántas.

## Qué ocurrió

Vail Resorts, operadora estadounidense de estaciones de esquí, confirmó en diciembre de 2026 un acceso no autorizado. En un correo a los empleados, obtenido por el [Vail Daily](https://www.vaildaily.com/news/current-and-former-vail-resorts-employees-should-be-on-high-alert-following-data-breach/) el día 16, el CIO Chris Smith afirmó que el invasor accedió a "una parte limitada" de los sistemas, como parte de una campaña contra decenas de otras grandes empresas. Según él, la actividad fue detectada y contenida, y los sistemas críticos no se vieron afectados. Se avisó a las autoridades federales.

El grupo de extorsión Inception se atribuyó el ataque y publicó los archivos. El 30 de diciembre, Have I Been Pwned (HIBP) incluyó el caso en su base, con 8,9 millones de direcciones de correo únicas, el 78% de ellas ya presentes en filtraciones anteriores.

Los datos varían según la persona. El HIBP lista nombre, contacto, fecha de nacimiento, respuestas a encuestas, compras de Epic Pass y datos parciales de tarjeta. Algunos registros de clientes traen el rango de ingresos estimado, y los registros de empleados incluyen cargo y remuneración. Las contraseñas no aparecen en la lista.

En las declaraciones públicas consultadas, Vail no informa cuántas personas fueron afectadas, si se llevaron datos de clientes ni cómo entró el invasor.

## Por qué importa

La extensión técnica de un incidente y el alcance sobre las personas son medidas distintas. La primera aparece en días; la segunda depende de saber qué datos había en cada sistema accedido. Sin ese mapa, la cifra llega al público a través de terceros.

La combinación también favorece las estafas: quien conoce la compra, la fecha de nacimiento y parte de la tarjeta puede redactar un cobro convincente. Para los empleados, el cargo y la remuneración sirven de anzuelo en mensajes sobre nómina e impuestos.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Datos de clientes publicados | 8,9 millones de correos verificados por el HIBP, con compras y datos parciales de tarjeta | Alta |
| Datos de empleados | Cargo y remuneración en parte de los registros, según el HIBP | Alta |
| Estafas dirigidas | Riesgo derivado de los datos expuestos; la empresa alertó a los empleados sobre solicitudes de inicio de sesión | Alta |
| Forma de entrada | No informada por la empresa | Indefinida |

## Qué hacer esta semana

1. Listar las bases que reúnen clientes y empleados, con el volumen de personas y los tipos de dato en cada una — gobernanza de datos.
2. Localizar campos derivados, como ingresos estimados y perfil de consumo, y borrar los que no tienen finalidad ni plazo definidos — privacidad y marketing.
3. Preparar un aviso a clientes y empleados sobre cobros falsos y falsos contactos de RR. HH. — comunicación y seguridad.
4. Señal de que funcionó: para cualquier sistema de la lista, el equipo responde en horas cuántas personas hay en él y qué datos quedarían expuestos.

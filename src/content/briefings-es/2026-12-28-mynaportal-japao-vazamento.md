---
title: "Japón: un ataque a sistemas de Mynaportal puede haber expuesto a 300 mil personas"
description: "Parte de los datos procede de solicitudes que el ciudadano empezó a rellenar y nunca envió."
pubDate: 2026-12-28T12:32:50-03:00
sourceName: "Agência Digital do Japão"
sourceUrl: "https://www.digital.go.jp/press/20261225_01"
cover: "https://covers.duarte.top/covers/20261225-mynaportal-japao-vazamento-1719.jpg"
tipo: incidente
pais: global
tags: ["japao", "governo", "vazamento", "retencao", "identidade"]
---

**En una línea:** un formulario abandonado también es una base de datos personales, y necesita un plazo de borrado.

## Qué ocurrió
La Agencia Digital de Japón informó el 25 de diciembre de 2026 de que los datos de unas 300 mil personas pueden haberse filtrado tras un acceso no autorizado a dos sistemas que se usan desde Mynaportal, el portal de servicios al ciudadano. Son el sistema de solicitudes electrónicas y el servicio único para la creación de empresas.

El 19 de diciembre, la agencia detectó varios errores en los sistemas, comenzó a investigar, constató el acceso externo y suspendió los dos servicios el mismo día.

La información incluye nombre, dirección, correo electrónico y teléfono. En unos 9 mil casos figura también el My Number, el número nacional de identificación, y en unos 11 mil, el número de la cuenta bancaria indicado en el formulario. Según el comunicado, se trata de parte de los datos de solicitudes, como los guardados cuando el usuario interrumpió el formulario sin completar el trámite.

Las cifras aún pueden cambiar, y el recuento de correos y teléfonos no ha terminado. La agencia dice no haber confirmado usos indebidos hasta ahora y notificará a las personas a medida que las identifique. El regreso de los servicios está previsto lo antes posible en enero.

## Por qué importa
Quien abandona un formulario supone que no quedó nada guardado. Si el sistema guarda el borrador, el dato existe, con el mismo riesgo que una solicitud enviada y, muchas veces, sin responsable ni plazo de eliminación.

La suspensión también tiene un costo: los trámites relacionados con cambio de domicilio, pasaporte y jubilación pasaron a la ventanilla o al correo postal. La consulta de la propia información de salud sigue disponible.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso externo a los sistemas de solicitudes | Comunicado de la Agencia Digital | Crítica |
| Datos de solicitudes interrumpidas entre los expuestos | Comunicado de la Agencia Digital | Alta |
| Estafas en nombre de organismos públicos | Alerta de la agencia; sin uso indebido confirmado | Alta |

## Qué hacer esta semana
1. Identificar qué formularios guardan borradores y qué campos personales conservan — responsable: producto y DPO.
2. Definir un plazo corto de eliminación para las solicitudes no completadas y aplicarlo a lo que ya está almacenado — responsable: ingeniería de datos.
3. Señal de que funcionó: una búsqueda de borradores fuera de plazo vuelve vacía, y la empresa sabe decir de quién son los que quedan.

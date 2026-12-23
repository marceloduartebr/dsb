---
title: "Caixa Geral de Depósitos: app fuera de servicio y una duda sobre datos solo visualizados"
description: "El banco estatal portugués no ve indicios de compromiso; la prensa habla de una posible visualización de datos, sin prueba de extracción."
pubDate: 2026-12-23T08:32:12-03:00
sourceName: "Observador"
sourceUrl: "https://observador.pt/especiais/dados-podem-ter-sido-expostos-mas-nucleo-informatico-do-banco-nao-foi-afetado-o-que-se-sabe-sobre-o-ciberataque-a-caixa/"
cover: "https://covers.duarte.top/covers/20261222-caixa-geral-de-depositos-ciberataque-0735.jpg"
tipo: incidente
pais: eu
tags: ["portugal", "banco", "gdpr", "homebanking"]
---

**En una línea:** un dato visto por quien no debía también es un incidente, incluso sin prueba de que se haya copiado.

## Qué ocurrió
Caixa Geral de Depósitos (CGD), banco estatal de Portugal, confirmó el 21 de diciembre de 2026 un ciberataque detectado por sus sistemas internos el domingo, día 20. Según Observador, la alerta fue un inicio de sesión indebido. El banco suspendió por precaución el sitio web, la banca en línea y la aplicación Caixadirecta, y avisó a las autoridades.

El sitio institucional volvió el lunes. El Centro Nacional de Ciberseguridad de Portugal prevé una reanudación progresiva del resto en dos días. Las tarjetas, los retiros de efectivo y los cajeros Multibanco siguieron funcionando.

Sobre los datos, hay dos versiones. CGD afirma que no identificó "ningún indicio de compromiso de los datos o de las cuentas" de los clientes. Observador relata una eventual "visualización" de datos de clientes, sin evidencia de extracción, e informa que el banco no respondió a sus preguntas hasta la publicación. La investigación continúa.

## Por qué importa
El GDPR trata como violación de datos personales también el acceso no autorizado, y no solo la copia o la filtración. La diferencia entre "vieron" y "se llevaron" cambia la gravedad, pero no elimina la obligación de evaluar el riesgo para los titulares. Para eso hace falta un registro de consultas: qué cuenta abrió qué ficha y cuándo.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Inicio de sesión indebido en un sistema del banco | Relato de Observador; ataque confirmado por CGD | Alta |
| Posible visualización de datos de clientes | Relato de Observador, no confirmado por el banco | Alta |
| Estafas que usan el ataque como pretexto | Alerta de CGD a los clientes | Media |

## Qué hacer esta semana
1. Verificar si los sistemas con datos de clientes registran la lectura, y no solo la modificación y la exportación. Responsable: seguridad y dueños de los sistemas.
2. Definir con el DPO cómo evaluar un acceso sin prueba de copia, incluido el plazo de notificación. Responsable: DPO y área jurídica.
3. Señal de que funcionó: a partir de una cuenta de prueba, el equipo lista todos los registros de clientes que esa cuenta consultó en 24 horas.

---
title: "Coinbase: una intrusión en Au10tix expone datos de verificación de identidad"
description: "La plataforma de criptomonedas puso fin al contrato con el proveedor, pero este aún guarda datos de clientes."
pubDate: 2026-12-22T17:02:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/coinbase-discloses-vendor-data-breach-exposing-kyc-verification-info/"
cover: "https://covers.duarte.top/covers/20261221-coinbase-au10tix-vazamento-1741.jpg"
tipo: incidente
pais: us
tags: ["coinbase", "au10tix", "kyc", "terceiros", "biometria"]
---

**En una línea:** terminar el contrato con el proveedor no borra los documentos que este ya guarda.

## Qué ocurrió
Coinbase comenzó a notificar a clientes el 18 de diciembre de 2026 sobre una intrusión en Au10tix, que realizaba la verificación de identidad de la plataforma. Según la carta, Au10tix descubrió el 25 de noviembre que un atacante explotó una vulnerabilidad en uno de sus sistemas y accedió a registros de varios clientes corporativos.

Quedaron expuestos nombres, datos de documentos oficiales, como número y fecha de nacimiento, y enlaces a imágenes de documentos y fotos enviadas en la verificación. Coinbase dice no haber encontrado evidencia de acceso a SSN, tarjetas, cuentas bancarias o contraseñas y afirma no conocer uso indebido hasta ahora.

El total de afectados no fue divulgado. Una comunicación al fiscal general de Texas cita 17.382 residentes del estado. Coinbase terminó la relación con Au10tix, trasladó la verificación a otro proveedor y dice haber tomado medidas adicionales para proteger los datos que aún están en poder de la empresa, según Decrypt.

## Por qué importa
Número de documento, fecha de nacimiento y foto son el conjunto que otra empresa pide para abrir una cuenta. La propia Coinbase advierte que los datos pueden servir para eso. Y la exigencia de verificar clientes crea una copia de esos registros fuera del perímetro de quien responde por ellos.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Vulnerabilidad explotada en el verificador de identidad | Carta de Coinbase y aviso de Au10tix | Crítica |
| Datos de documentos y enlaces a imágenes expuestos | Carta de Coinbase a los clientes | Crítica |
| Datos remanentes en el exproveedor | Declaración de Coinbase, según Decrypt | Alta |

## Qué hacer esta semana
1. Listar los proveedores de verificación de identidad, activos y dados de baja, que aún guardan documentos o fotos de clientes. Responsable: DPO.
2. Incluir en la terminación del contrato la eliminación de los registros, con plazo y comprobación. Responsable: legal y compras.
3. Señal de que funcionó: para cada proveedor, la empresa sabe cuántos registros existen, de quiénes son y cuándo se eliminarán.

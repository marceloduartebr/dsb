---
title: "La Fiscalía de Paraná expone 530 claves Pix y el aviso llega 110 días después"
description: "El acceso indebido duró casi cuatro semanas en agosto y recién se convirtió en un comunicado del Banco Central en diciembre."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "BPMoney"
sourceUrl: "https://bpmoney.com.br/politica/banco-central/dados-530-chaves-pix-expostos-parana-agosto/"
cover: "https://covers.duarte.top/covers/20261216-mp-parana-pix-vazamento-1720.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "pix", "banco-central", "setor-publico", "brasil"]
---

**En una línea:** quien recibe acceso privilegiado a datos de Pix también necesita saber, registro por registro, qué se consultó.

## Qué ocurrió
El Banco Central de Brasil informó el 16 de diciembre de 2026 la exposición de datos de registro de 530 claves Pix por el uso indebido de un sistema del Ministerio Público del Estado de Paraná (MP-PR). Según BPMoney, el acceso comenzó el 3 de agosto y se interrumpió el 28 de agosto, cuando el equipo técnico del MP-PR identificó el problema en una verificación de rutina. Quedaron expuestos CPF o CNPJ (identificación fiscal de persona o empresa), nombre, clave y tipo de clave, situación de registro, agencia, número y tipo de cuenta, institución y fecha de apertura. Según el Banco Central, contraseñas, saldos y movimientos no se vieron afectados, y hasta ahora no hubo divulgación pública de los datos. Es el sexto incidente con claves Pix en 2026.

## Por qué importa
El dato no estaba en un banco, sino en un organismo con acceso legítimo para investigaciones. Este tipo de tercero rara vez aparece en el inventario de quién es dueño del dato, pero tiene un acceso amplio. Los datos de registro completos, con cuenta y agencia, alimentan estafas de ingeniería social que citan información real de la víctima.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Uso indebido de un sistema con acceso a datos de Pix | Comunicado del Banco Central, respuesta del MP-PR | Alta |
| Ventana larga hasta la detección | Acceso del 3 al 28 de agosto | Media |
| Estafas con datos de registro reales | Alerta del Banco Central sobre contactos falsos | Media |

## Qué hacer esta semana
1. Listar los terceros y organismos con acceso a datos de clientes y el volumen que consulta cada uno — responsable: DPO.
2. Activar una pista de auditoría por registro consultado en esos accesos, con alertas para consultas fuera del patrón — responsable: seguridad de la información.
3. Señal de que funcionó: poder responder en horas qué registros consultó un socio en un período.

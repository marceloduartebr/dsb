---
title: "HashiCorp suspende HCP Terraform tras una intrusión en su entorno de nube"
description: "Dos días después del robo de claves de release, la empresa saca del aire el servicio que guarda los state files de sus clientes."
pubDate: 2026-12-11T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/"
cover: "https://covers.duarte.top/covers/20261210-hashicorp-hcp-terraform-invasao-0801.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "hashicorp", "terraform", "nuvem", "segredos"]
---

**En una línea:** cuando se invade el servicio que guarda el state de la infraestructura, el secreto en texto claro pasa a ser el dato más expuesto.

## Qué ocurrió
El 9 de diciembre de 2026, HashiCorp, empresa de IBM, suspendió HCP Terraform, la versión alojada de Terraform, tras identificar un acceso no autorizado a su entorno de nube. La información llegó en la actualización del boletín de seguridad HCSEC-2026-64, reportada por BleepingComputer. La empresa no informó cuándo comenzó el acceso, si se accedió a datos de clientes ni cuántos clientes resultaron afectados, y dice que notificará a los perjudicados. Las instalaciones propias y on-premises no se vieron afectadas.

El mismo boletín cubre el incidente detectado el 5 de diciembre, en el que dos cuentas de bot en GitHub se usaron para extraer claves de release, credenciales del servicio de firma y tokens de al menos seis repositorios. HashiCorp no confirmó si los dos casos están relacionados. Según la empresa, la clave de firma principal no fue comprometida, no hubo firmas indebidas entre el 4 y el 8 de diciembre y se verificaron los releases de Vault, Terraform, Packer, Boundary, Consul y Nomad.

## Por qué importa
HCP Terraform guarda state files y variables de workspaces. Esos archivos describen la infraestructura y con frecuencia contienen contraseñas, claves de acceso y tokens de nube. La exposición no se queda en el proveedor: llega a las cuentas de nube de cada cliente.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso al entorno de HCP Terraform | Boletín HCSEC-2026-64 (9/12) | Alta |
| Secretos en state files y variables | Naturaleza del servicio; alcance no divulgado | Alta |
| Credenciales de CI y release robadas | Mismo boletín, caso del 5/12 | Alta |
| Paquetes adulterados | La empresa dice haber verificado releases y providers | Media |

## Qué hacer esta semana
1. Listar los secretos guardados en state files y variables de los workspaces de HCP Terraform y rotarlos, empezando por las credenciales de nube — responsable: equipo de plataforma.
2. Revisar los logs de acceso de las cuentas de nube vinculadas a Terraform desde inicios de diciembre y fijar dependencias con lock files — responsable: SOC.
3. Señal de que funcionó: ninguna credencial en uso hoy que existiera en los states antes del 9 de diciembre.

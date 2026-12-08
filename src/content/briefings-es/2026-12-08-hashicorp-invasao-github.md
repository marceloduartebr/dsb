---
title: "HashiCorp: intrusión vía bots de GitHub expone claves de firma de Vault y Terraform"
description: "Con las claves de release robadas, una firma válida deja de bastar como prueba de confianza."
pubDate: 2026-12-08T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/"
cover: "https://covers.duarte.top/covers/20261207-hashicorp-invasao-github-1815.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "hashicorp", "terraform", "credenciais"]
---

**En una línea:** cuando la clave de firma se filtra, la cadena de confianza del software debe revalidarse por fuera.

## Qué ocurrió
El 5 de diciembre de 2026, dos cuentas de bot de HashiCorp en GitHub (hc-github-team-secure-vault-core y hashibot-web) enviaron branches a 12 repositorios. Según un informe de Aikido citado por BleepingComputer el 7 de diciembre, workflows de GitHub Actions y pruebas en Go extrajeron credenciales de al menos seis repositorios, entre ellos Vault, Packer, los providers de Terraform para AWS, Google y Azure y el portal de desarrolladores. Quedaron expuestas claves de release de producción y staging, credenciales del servicio de firma y tokens de Artifactory, Terraform Registry, GitHub y Vercel. Parte de los secretos salió codificada en Base64 o hexadecimal en los logs públicos de los jobs. Aikido no encontró código malicioso en branches por defecto, releases publicados ni en el sitio de producción. HashiCorp e IBM no habían comentado al cierre de esta publicación.

## Por qué importa
Vault y Terraform están en el centro de la infraestructura de miles de empresas. Con las claves de firma expuestas, las actualizaciones automáticas dejan de ser seguras hasta que se confirme la rotación.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Release firmado con clave robada | Claves de release y servicio de firma expuestos | Crítica |
| Alteración de enlaces de descarga | Token de Vercel del portal expuesto | Alta |
| Secretos en logs públicos de CI | Base64/hex en los logs de los jobs | Alta |

## Qué hacer esta semana
1. Fijar versiones de Terraform, providers, Vault y Packer y suspender las actualizaciones automáticas, manteniendo los lock files — responsable: plataforma/DevOps.
2. Revisar logs, artefactos y cachés de CI propios en busca de secretos impresos, incluso codificados — responsable: AppSec.
3. Señal de que funcionó: ninguna nueva versión de HashiCorp se instala antes del aviso oficial de rotación de las claves.

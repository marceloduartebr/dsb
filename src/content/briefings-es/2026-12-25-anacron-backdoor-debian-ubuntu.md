---
title: "Un backdoor en anacron pasó un año en Debian y llegó a Ubuntu 26.10"
description: "Google encontró código oculto que ejecuta como root un archivo de 4 KB; las versiones estables de Debian y las LTS de Ubuntu no están afectadas."
pubDate: 2026-12-25T08:32:25-03:00
sourceName: "Google Security (oss-security)"
sourceUrl: "https://www.openwall.com/lists/oss-security/2026/12/24/12"
cover: "https://covers.duarte.top/covers/20261225-anacron-backdoor-debian-ubuntu-0755.jpg"
tipo: vulnerabilidades
pais: global
tags: ["supply-chain", "linux", "backdoor", "open-source"]
---

**En una línea:** un cambio presentado como verificación de integridad escondía un camino para ejecutar código como root.

## Qué ocurrió

El equipo de seguridad de Google informó, en un mensaje publicado en la lista oss-security el 24 de diciembre de 2026, que encontró un backdoor en anacron durante una auditoría de paquetes de Debian. Anacron es un planificador que ejecuta tareas periódicas incluso cuando la máquina estuvo apagada a la hora prevista.

El código entró en diciembre de 2025 y afecta a las versiones 2.3-46 a 2.3-53. Busca en `/tmp` un archivo de exactamente 4 KB y compara su hash con un valor escondido en un mensaje de error. Si coincide, el contenido se ejecuta como root. El contenido esperado se desconoce; Google presume que es una etapa inicial para ejecutar más código.

La falla recibió la CVE-2026-159651, con CVSS 7,0 en el registro de la CVE. Situación por distribución al 25 de diciembre:

- **Debian:** corregido en la 2.3-53.1. Debian 13 y 12 no están afectados.
- **Ubuntu 26.10:** afectado (2.3-50ubuntu1), con la corrección 2.3-50ubuntu1.1 pendiente. Ubuntu 26.04 LTS y anteriores no están afectados.
- **Kali:** el registro de la CVE hace referencia al paquete 2.3-53, dentro del rango afectado.

No hay reportes públicos de explotación ni atribución.

## Por qué importa

La explotación exige, en general, acceso local, y el contenido que activa el código probablemente solo lo conoce quien lo escribió. El riesgo inmediato es menor que el de una falla remota, pero quien ya tenga un acceso limitado y el archivo correcto llega a root.

El caso recuerda al de XZ Utils, en 2024: el cambio entró por un canal de confianza, con una justificación plausible, y estuvo público cerca de un año antes de ser advertido.

## Lectura de riesgo

| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ejecución local como root | Demostrada por Google en una versión adaptada para pruebas | Alta |
| Explotación remota directa | No descrita; exige crear un archivo en `/tmp` | Baja |
| Uso en ataques reales | Sin reportes públicos | Desconocida |
| Ubuntu 26.10 sin corrección publicada al 25/12 | Situación "pending" en la página de Ubuntu | Media |

## Qué hacer esta semana

1. Enumerar las máquinas con anacron entre 2.3-46 y 2.3-53, incluidas estaciones de desarrollo, imágenes y Kali — infraestructura.
2. Actualizar a la 2.3-53.1 en Debian; en Ubuntu 26.10, aplicar la corrección cuando salga y evaluar eliminar el paquete donde no sea necesario — infraestructura.
3. Buscar archivos `/tmp/anacron-*` inesperados y preservar evidencias antes de limpiar; no encontrar nada no descarta un uso anterior — respuesta a incidentes.
4. Señal de que funcionó: el inventario responde en minutos qué máquinas tienen una versión específica de un paquete.

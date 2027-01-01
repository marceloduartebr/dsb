---
title: "NIST adelanta plazos y da un año para abandonar P-256 y Ed25519"
description: "Las curvas elípticas de menos de 384 bits quedan vetadas para nuevas firmas y claves después del 31 de diciembre de 2027."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "NIST"
sourceUrl: "https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition"
cover: "https://covers.duarte.top/covers/20261231-nist-criptografia-prazo-2027-1212.jpg"
tipo: noticia
pais: us
tags: ["criptografia", "pos-quantica", "regulacao", "estados-unidos"]
---

**En una línea:** el plazo para reemplazar parte de la criptografía más usada se redujo a un año, y el primer paso es saber dónde está.

## Qué ocurrió
NIST, el organismo de estándares de Estados Unidos, publicó el 30 de diciembre de 2026 un nuevo cronograma para abandonar algoritmos de clave pública vulnerables a la computación cuántica. Las fechas sustituyen a las del SP 800-131A y del NIST IR 8547.

- **Ahora:** las curvas elípticas de menos de 384 bits, como P-256 y Ed25519, entran en descontinuación, con la recomendación de migrar ya. Diffie-Hellman con parámetros del tipo FIPS 186 queda vetado para nuevas claves.
- **Después del 31/12/2027:** esas curvas quedan vetadas, excepto para verificar firmas antiguas y recuperar claves de información ya protegida.
- **Después del 31/12/2028:** RSA y las curvas de 384 bits o más entran en descontinuación.
- **Después del 31/12/2032:** la previsión es vetar de forma general los algoritmos vulnerables.

El mismo día, NSA, CISA, NIST y otros organismos divulgaron una declaración conjunta. Según The Hacker News, pide la mitigación inmediata de DSA, de grupos antiguos de Diffie-Hellman (22, 23 y 24 de IKE) y de la criptografía basada en emparejamiento de curvas, y atribuye el riesgo a descubrimientos matemáticos de laboratorios de IA de EE. UU. Los textos no identifican a los laboratorios ni citan ataques a sistemas en uso.

El NCSC, del Reino Unido, dijo que la actualización no cambia su posición y mantuvo el 1 de enero de 2031 como meta para las acciones de mayor prioridad.

## Por qué importa
P-256 y Ed25519 aparecen en certificados, claves SSH, tokens y firma de software. El cronograma sirve de referencia para el gobierno de EE. UU. y tiende a llegar a proveedores y contratos de otros países.

El orden de la migración depende del dato. La información que debe seguir siendo confidencial durante diez años puede copiarse hoy y descifrarse después, y por eso va antes que un sistema con datos de vida corta.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| DSA, DH antiguo y emparejamiento de curvas | La declaración conjunta pide mitigación inmediata | Alta |
| P-256 y Ed25519 en uso amplio | Cronograma de NIST, veto después de 2027 | Alta |
| Ataque práctico a sistemas en uso | Ninguno citado por los organismos | Baja hoy |

## Qué hacer esta semana
1. Inventariar dónde hay P-256, Ed25519, DSA y grupos 22 a 24 de IKE: certificados, VPN, SSH, tokens y firma de código — responsable: seguridad e infraestructura.
2. Cruzar ese inventario con los datos que requieren confidencialidad prolongada y exigir a los proveedores el plan para ML-KEM y ML-DSA — responsable: arquitectura y compras.
3. Señal de que funcionó: existe una lista de sistemas ordenada por la vida útil del dato, con responsable y fecha de cambio.

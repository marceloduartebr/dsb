---
title: "Ejército Argentino: siete cuentas con contraseñas válidas y cerca de 20 GB de correos"
description: "Un informe interno citado por la prensa describe accesos por VPN desde Francia; el gobierno no lo confirmó."
pubDate: 2026-12-30T12:33:50-03:00
sourceName: "Los Andes"
sourceUrl: "https://www.losandes.com.ar/politica/hackearon-cuentas-del-ejercito-argentino-habrian-filtrado-19-gb-informacion-y-estaria-siendo-vendida-n6019482"
cover: "https://covers.duarte.top/covers/20261229-post-391-1221.jpg"
tipo: incidente
pais: ar
tags: ["vazamento", "credenciais", "argentina"]
---

**En una línea:** el acceso descrito usó credenciales correctas, y todavía no se ha informado qué había en los buzones.

## Qué ocurrió
Un informe interno del Ejército Argentino, revelado por Clarín y citado por Los Andes, Perfil y El Sol, describe accesos indebidos a cuentas de correo institucionales.

- **16/12:** primer acceso, a la cuenta de un alto mando.
- **23 y 24/12:** siete cuentas usadas para entrar por el portal de VPN, con usuarios y contraseñas válidos, desde la misma conexión en Francia.
- **Volumen:** cinco de esas cuentas habrían transferido cerca de 20 GB desde el servidor de correo.
- **Respuesta:** las siete cuentas fueron desactivadas y se cerró el portal de acceso remoto.

La cuenta del ministro de Defensa y las de varios generales estarían entre las comprometidas. Dos perfiles en redes sociales afirman tener 19 GB, con 144 mil registros de personal. Esa afirmación no tiene verificación oficial.

El Ministerio de Defensa y el Ejército no habían confirmado el caso públicamente hasta la publicación de los reportajes.

## Por qué importa
Una contraseña correcta no prueba que quien entró sea el dueño de la cuenta. Las señales útiles estaban en el contexto: varias cuentas de mando en la misma conexión, en otro país, con transferencia de gran volumen.

También está el problema del contenido. El correo acumula adjuntos y datos personales fuera de cualquier inventario, y bloquear la cuenta no dice qué se copió.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Credenciales válidas por VPN | Informe interno citado por la prensa; sin confirmación oficial | Alta |
| Copia de buzones | Cerca de 20 GB, según el mismo informe | Alta |
| Registros de personal | 144 mil, afirmación de los supuestos autores, no verificada | En investigación |

## Qué hacer esta semana
1. Alertar cuando varias cuentas entran desde el mismo origen inusual — operaciones de seguridad.
2. Exigir MFA resistente al phishing en la VPN y limitar el volumen de descarga por cuenta — identidad e infraestructura.
3. Señal de que funcionó: una prueba con dos cuentas en la misma conexión externa genera alerta y bloqueo el mismo día.

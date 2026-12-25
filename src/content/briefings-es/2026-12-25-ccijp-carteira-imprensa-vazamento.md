---
title: "Francia: filtración en la comisión del carné de prensa afecta a 156.839 cuentas"
description: "Un perfil comprometido dio acceso a los datos de otras cuentas, y quedaron expuestas direcciones de periodistas bajo amenaza."
pubDate: 2026-12-25T17:02:29-03:00
sourceName: "CCIJP"
sourceUrl: "https://ccijp.fr/la-commission-de-la-carte-de-presse-victime-dune-cyberattaque-ayant-entraine-le-vol-de-donnees-personnelles/"
cover: "https://covers.duarte.top/covers/20261225-ccijp-carteira-imprensa-vazamento-0755.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "jornalistas", "franca", "dados-pessoais", "controle-de-acesso"]
---

**En una línea:** la misma dirección particular que para mucha gente es un dato común se convierte en riesgo físico para un periodista amenazado, y la protección debe tener en cuenta esa diferencia.

## Qué ocurrió
La Commission de la carte d'identité des journalistes professionnels (CCIJP), que emite el carné de prensa en Francia, confirmó el 22 de diciembre de 2026 el robo de datos personales de su plataforma de solicitudes. Son 156.839 cuentas, de titulares o no del carné, incluidos periodistas jubilados.

La comisión dice que supo del ataque el 21 de diciembre y suspendió la plataforma. Las primeras investigaciones indican que, a partir de un perfil comprometido, una falla de seguridad permitió acceder a información de otras cuentas. Se llevaron datos de identidad, contactos personales y fotografías, además de datos de identidad y contactos profesionales de cuentas de empleadores. Los datos bancarios no se vieron afectados, según la CCIJP.

Have I Been Pwned informa que el material se publicó en un foro de hackers. El servicio contó cerca de 85 mil correos electrónicos únicos y enumera también fecha y lugar de nacimiento, nacionalidad, teléfono y dirección.

El caso se notificó a la CNIL, la autoridad francesa de protección de datos, y la Fiscalía de París abrió una investigación. Un sospechoso de 19 años fue detenido en Tours el 22 de diciembre, según franceinfo.

## Por qué importa
La base reúne a personas que pueden ser blanco de ataques por su trabajo. La propia CCIJP pidió especial atención a quienes usan seudónimo, cubren temas sensibles o ya han recibido amenazas. Un periodista citado por franceinfo relató que llevaba ocho años protegiéndose con un apartado postal.

La comisión explica que mantiene datos históricos para acreditar el tiempo de profesión y conceder el carné honorario. La finalidad existe, pero no obliga a dejar todos los campos, como dirección y teléfono, accesibles en la plataforma en línea.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Acceso a cuentas de terceros | Perfil comprometido y falla que abría datos de otras cuentas | Crítica |
| Dirección e identidad de personas amenazadas | Datos personales publicados en un foro, según Have I Been Pwned | Crítica |
| Phishing en la renovación de los carnés de 2027 | Alerta de la propia CCIJP | Alta |
| Histórico de jubilados | Incluidos en las 156.839 cuentas | Alta |

## Qué hacer esta semana
1. Probar si un usuario autenticado puede abrir el registro de otro cambiando identificadores en la URL o en la API — responsable: seguridad de aplicaciones.
2. Marcar en la base los grupos para los que dirección, foto o teléfono representan un riesgo físico y restringir esos campos — responsable: privacidad y dueño del sistema.
3. Retirar del entorno en línea el histórico que solo sirve para acreditaciones eventuales — responsable: arquitectura de datos.
4. Señal de que funcionó: una cuenta que consulta registros en secuencia es bloqueada y genera una alerta el mismo día.

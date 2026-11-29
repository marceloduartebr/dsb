---
title: "pCloud Pass: ataque expone correos y la alerta llega hasta la cuenta que pidió su eliminación"
description: "pCloud confirma un ataque a su gestor de contraseñas y dice que las bóvedas siguen cifradas, pero no informa si fueron copiadas."
pubDate: 2026-11-29T08:32:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/pcloud-confirms-password-manager-hack-after-suspicious-login-alerts/"
cover: "https://covers.duarte.top/covers/20261128-pcloud-pass-ataque-1246.jpg"
tipo: incidente
pais: eu
tags: ["gerenciador-de-senhas", "vazamento", "retencao-de-dados", "europa"]
---

**En una línea:** el cifrado protegió las bóvedas, pero el incidente muestra un registro que sobrevive a la solicitud de eliminación.

## Qué ocurrió
pCloud confirmó un ciberataque a pCloud Pass, su gestor de contraseñas. Según la empresa, el ataque fue contenido rápidamente, un pequeño número de correos de usuarios quedó expuesto y hubo intentos de inicio de sesión; el sistema envió notificaciones automáticas a esas direcciones. Clientes relataron alertas de un dispositivo desconocido conectado a sus cuentas, incluso con autenticación en dos factores activa, y uno de ellos dijo haber recibido la alerta en el correo de una cuenta cuya eliminación había pedido casi un año antes. BleepingComputer publicó el caso el 27 de noviembre de 2026.

## Por qué importa
pCloud afirma que las contraseñas y notas se cifran en el dispositivo y solo pueden abrirse con la contraseña maestra, y que el almacenamiento en la nube no fue afectado. La empresa no dijo si se accedió a bóvedas cifradas o si fueron copiadas, lo que permitiría intentos de descifrado offline, sin límite de intentos ni 2FA. Es el tercer gestor de contraseñas afectado en noviembre.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
|---|---|---|
| Correos expuestos | Confirmado por pCloud | Media |
| Intentos de inicio de sesión en cuentas con 2FA | Relatos de clientes | Media |
| Copia de bóvedas cifradas | No informado por la empresa | Alta si se confirma |
| Dato de cuenta eliminada todavía activo | Relato de un cliente | Media |

## Qué hacer esta semana
1. Verificar que las solicitudes de eliminación de clientes lleguen a todos los sistemas y copias, incluidos los entornos de prueba — DPO e ingeniería.
2. Revisar qué proveedores guardan correos de clientes y excliente, y por cuánto tiempo — privacidad y compras.
3. Señal de que funcionó: una muestra de cuentas eliminadas no aparece en ninguna base de producción, backup o QA.

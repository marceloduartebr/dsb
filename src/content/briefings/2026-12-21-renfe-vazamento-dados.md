---
title: "Renfe confirma roubo de dados de usuários: extração no dia 13, detecção no dia 14"
description: "A operadora ferroviária espanhola perdeu e-mails, telefones, senhas cifradas e números do Más Renfe, e ainda não sabe quantos clientes foram atingidos."
pubDate: 2026-12-21T08:35:00-03:00
sourceName: "Xataka"
sourceUrl: "https://www.xataka.com/seguridad/renfe-confirma-robo-datos-usuarios-detectar-ciberataque-pasado-lunes"
cover: "https://covers.duarte.top/covers/20261221-renfe-vazamento-dados-0718.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "transporte", "espanha", "gdpr"]
---

**Em uma linha:** a Renfe só detectou a invasão depois que os dados já tinham saído, e três dias após a confirmação ainda não sabe quantos usuários foram expostos.

## O que aconteceu
A Renfe Viajeros confirmou em 18 de dezembro de 2026 o roubo de dados de usuários cadastrados no seu site. Pelas conclusões preliminares divulgadas pela empresa, o ataque começou em 11 de dezembro, os dados foram extraídos em 13 de dezembro e o acesso não autorizado aos sistemas corporativos foi detectado em 14 de dezembro.

Foram afetados e-mails, telefones, senhas protegidas por hash e números do cartão de fidelidade Más Renfe. A empresa afirma não haver registro de comprometimento de dados de cartão bancário nem de números de documentos de identidade. O número de afetados não foi informado.

A Renfe trocou senhas, aplicou correções, restringiu conexões, abriu investigação forense com especialistas externos, denunciou o caso à Guardia Civil e notificou a AEPD. Também recomenda que os usuários troquem suas senhas.

## Por que importa
A ordem das datas mostra o problema: a exfiltração aconteceu antes da detecção. Sem um mapa de quais dados pessoais estavam em cada sistema, a empresa precisa reconstruir o alcance depois do fato, o que atrasa a notificação aos titulares e a resposta à AEPD. O caso se soma a uma sequência de incidentes confirmados na Espanha em dezembro (Redsys, Agência Tributária, Aena).

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso não autorizado a sistemas corporativos | Confirmado pela Renfe; vetor não divulgado | Alta |
| Reuso de senhas por clientes | Hashes de senha roubados; algoritmo não informado | Alta |
| Phishing com dados de contato e do programa de fidelidade | E-mails, telefones e números Más Renfe expostos | Média |

## O que fazer nesta semana
1. Mapear onde ficam e-mails, telefones e identificadores de fidelidade dos clientes e quais sistemas têm acesso a eles — dono: DPO com arquitetura de dados.
2. Verificar o algoritmo de hash de senhas de clientes e o tempo de detecção de exportações volumosas — dono: CISO.
3. Sinal de que funcionou: a empresa consegue listar, em horas, quais titulares estavam em uma base específica.
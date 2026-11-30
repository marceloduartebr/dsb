---
title: "Sanitas: invasão ao app MiSanitas expõe DNI e lista de laudos de clientes"
description: "Sem diagnósticos, mas com nome, documento e especialidade: o suficiente para golpes muito convincentes."
pubDate: 2026-11-30T17:02:00-03:00
sourceName: "Xataka"
sourceUrl: "https://www.xataka.com/seguridad/sanitas-confirma-ciberataque-a-su-app-advierte-riesgo-alto-fraude-estafas"
cover: "https://covers.duarte.top/covers/20261129-sanitas-vazamento-app-1909.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "saude", "espanha", "rgpd", "phishing"]
---

**Em uma linha:** metadado de saúde exposto não troca de senha: o risco de fraude dura muito além do incidente.

## O que aconteceu
Em 24 de novembro de 2026, a Sanitas detectou tentativas massivas de acesso não autorizado a perfis de clientes no app MiSanitas, e algumas tiveram sucesso. Segundo o e-mail enviado aos clientes, ao qual a Xataka teve acesso, ficaram expostos nome, sobrenomes, DNI e a lista de laudos da seção "Informes médicos". A empresa afirma que diagnósticos e resultados não foram acessados, que confirmou a exfiltração após investigação interna, que a situação foi controlada em horas e que comunicou a polícia e a AEPD. O número de afetados e o vetor de entrada não foram divulgados.

## Por que importa
Dados de saúde são categoria especial no RGPD, e a lista de laudos revela a especialidade procurada. Com nome, DNI e esse contexto, golpes que se passam pela clínica ou pela seguradora ficam críveis. A própria Sanitas fala em "risco alto" de phishing e engenharia social.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
|---|---|---|
| Acesso massivo a contas do app (possível credential stuffing) | Tentativas massivas relatadas pela empresa | Alta |
| Exposição de identificadores imutáveis (DNI) | E-mail aos clientes | Alta |
| Metadados de saúde (lista de laudos) | E-mail aos clientes | Alta |
| Phishing direcionado pós-incidente | Alerta da própria empresa | Média |

## O que fazer nesta semana
1. Incluir metadados de saúde (listas de laudos, especialidades, agendas) no inventário de dados sensíveis — DPO.
2. Revisar limites de tentativa, MFA e detecção de acesso em massa nos apps de cliente — time de segurança de aplicações.
3. Sinal de que funcionou: conseguir listar, por cliente, que campos um app expõe após o login.

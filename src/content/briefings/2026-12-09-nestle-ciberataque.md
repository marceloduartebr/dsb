---
title: "Nestlé investiga ataque enquanto dois grupos alegam ter dados de quase 1 milhão de funcionários"
description: "A empresa confirma só a investigação e diz que a operação segue normal; os criminosos pedem US$ 80 milhões e falam em fotos de documentos."
pubDate: 2026-12-09T17:05:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/nestle-investigating-potential-cyberattack-as-hackers-claim-data-theft/"
cover: "https://covers.duarte.top/covers/20261208-nestle-ciberataque-1723.jpg"
tipo: incidente
pais: eu
tags: ["ransomware", "suica", "identidades", "dados-de-funcionarios"]
---

**Em uma linha:** "sem impacto nas operações" não diz nada sobre os dados; a Nestlé ainda não sabe, ou não diz, o que saiu.

## O que aconteceu
Em 7 de dezembro de 2026, a Nestlé publicou que investiga indícios de um incidente de cibersegurança, contratou especialistas externos e não identificou impacto nas operações. Segundo a SecurityWeek, o grupo Emperador colocou a empresa em seu site de vazamentos e afirma ter 51 GB em 360 mil arquivos, com cerca de 988 mil registros de funcionários, mais de 138 mil fotos de documentos e dados de pagamento, pedindo US$ 80 milhões até 26 de dezembro. O grupo The Cabal também listou a Nestlé e diz ter mais de 987 mil registros de usuários do Azure AD/Entra ID. A empresa não confirmou o roubo de dados.

## Por que importa
Os números quase idênticos dos dois grupos sugerem a mesma origem dos dados, seja um intermediário de acesso em comum ou a republicação de um pelo outro. Se confirmado, o alvo foi o diretório de identidades, que concentra quem é quem na empresa e serve de ponto de partida para novas fraudes.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Diretório de identidades (Entra ID) | Alegação de 987 mil registros de usuários; não confirmada pela empresa | Alta |
| Documentos de identidade | Alegação de 138 mil fotos de documentos; não confirmada | Alta |
| Extorsão com prazo | Resgate de US$ 80 milhões até 26 de dezembro | Média |

## O que fazer nesta semana
1. Listar quais atributos pessoais o diretório de identidades guarda além do necessário para autenticar — IAM e Privacidade.
2. Localizar onde ficam fotos de documentos de funcionários e visitantes, e quem pode acessá-las — Segurança e RH.
3. Sinal de que funcionou: a empresa consegue dizer, em horas, que dados um vazamento do diretório exporia.
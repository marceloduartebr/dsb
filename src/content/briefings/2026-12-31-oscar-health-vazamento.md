---
title: "Oscar Health: três invasões em menos de um mês expõem dados de 8,1 milhões de pessoas"
description: "Conta de funcionário, cadastros falsos de prestador e credenciais roubadas deram acesso a SSN e dados clínicos na operadora de saúde americana."
pubDate: 2026-12-31T17:03:21-03:00
sourceName: "Oscar Health"
sourceUrl: "https://www.hioscar.com/datasecuritynotice"
cover: "https://covers.duarte.top/covers/20261231-oscar-health-vazamento-0802.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "saude", "identidade", "terceiros", "estados-unidos"]
---

**Em uma linha:** a operadora perdeu dados por três caminhos distintos, e um deles foi o registro de prestadores falsos no próprio portal.

## O que aconteceu

A Oscar Health, operadora de planos de saúde dos Estados Unidos, descreveu três incidentes em aviso atualizado em 23 de dezembro de 2026:

- **Conta de funcionário:** acessada sem autorização e usada para copiar dados de beneficiários em 22 e 23 de novembro. A empresa identificou o caso no dia 23.
- **Contas falsas de prestador:** em 24 de novembro, a Oscar constatou que contas de prestadores de saúde haviam sido registradas de forma fraudulenta em seu portal. Elas foram usadas para obter dados de elegibilidade e, em alguns casos, para apresentar cobranças fraudulentas. A empresa diz que essas cobranças foram ou estão sendo revertidas.
- **Credenciais comprometidas:** por volta de 12 de dezembro, a empresa constatou o uso de credenciais de prestadores, corretores e beneficiários. Segundo a Oscar, elas parecem ter sido obtidas fora da empresa, por exemplo em dispositivos dos titulares das contas. Em alguns casos, houve download de dados.

O registro do procurador-geral do Texas, publicado em 28 de dezembro, lista 8.103.237 pessoas afetadas, das quais 1.584.789 no estado. O aviso da Oscar não informa um total. A empresa diz que a grande maioria dos beneficiários não foi afetada por mais de um dos casos.

Os dados variam por pessoa e incluem nome, endereço, data de nascimento, SSN, diagnósticos, tratamentos, resultados de exames, medicamentos, número de beneficiário e histórico de cobranças ao plano. As cartas começaram a ser enviadas em 23 de dezembro, com monitoramento de identidade gratuito.

A Oscar afirma que os incidentes não afetaram o atendimento e que não espera impacto material em suas operações ou finanças.

## Por que importa

O dado de saúde já foi usado para fraude: a própria empresa confirma cobranças falsas feitas com informações de beneficiários. Diagnósticos e exames também não podem ser trocados como uma senha.

O caso mostra ainda que o portal de parceiros faz parte da superfície de exposição. Funcionário, prestador, corretor e beneficiário entram por portas diferentes e chegam a dados da mesma base.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Conta de funcionário | Cópia de dados em 22 e 23/11, confirmada pela empresa | Alta |
| Cadastro fraudulento de prestador | Consulta de elegibilidade e cobranças falsas, confirmadas pela empresa | Alta |
| Credenciais obtidas fora da empresa | Acesso aos portais e download de dados em alguns casos | Alta |
| Escala | 8.103.237 pessoas, segundo o registro do Texas; sem total no aviso da Oscar | Crítica |

## O que fazer nesta semana

1. Revisar os cadastros de parceiros criados nos últimos 90 dias e confirmar a identidade por um canal independente — Gestão de terceiros.
2. Limitar quantos registros cada conta de parceiro pode consultar por dia e alertar sobre volumes fora do padrão — Segurança e donos das aplicações.
3. Exigir MFA resistente a phishing em portais de parceiros e invalidar sessões de credenciais encontradas em infostealers — Identidade.
4. Mapear quais bases com dados sensíveis cada portal alcança — Privacidade e dados.
5. Sinal de que funcionou: a equipe consegue listar, por conta de parceiro, quais registros foram consultados na última semana.

---
title: "Jagex confirma exposição de e-mails de jogadores de RuneScape e reseta todos os tokens de autenticação"
description: "Invasão tirou o login do ar no sábado; hashes de senha e dados do autenticador podem ter sido acessados, e a empresa ainda não diz quantas contas."
pubDate: 2026-12-01T08:35:00-03:00
sourceName: "Jagex"
sourceUrl: "https://secure.runescape.com/m=news/november-28-downtime"
cover: "https://covers.duarte.top/covers/20261130-jagex-runescape-invasao-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "mfa", "reino-unido", "games"]
---

**Em uma linha:** quando a informação do autenticador fica no mesmo perímetro da base de usuários, uma invasão leva senha e segundo fator de uma vez.

## O que aconteceu
Em 28 de novembro de 2026, a Jagex, desenvolvedora britânica de RuneScape e Old School RuneScape, detectou acesso não autorizado a parte de seus sistemas. Como precaução, derrubou os servidores de login dos dois jogos, redefiniu todos os tokens de autenticação e depois restabeleceu o acesso.

Segundo o aviso oficial, podem ter sido acessados endereços de e-mail, hashes de senha e informações de token do autenticador. Em atualização posterior, a empresa confirmou que os e-mails foram expostos e alertou para phishing. A investigação inicial não encontrou exposição de dados de pagamento, de jogo ou de outras informações sensíveis. A Jagex não informou quantas contas foram afetadas nem como o invasor entrou.

Os jogadores precisam trocar a senha (e qualquer senha reutilizada) e reconfigurar o autenticador, já que os apps deixaram de funcionar após o reset. Onze dias antes, em 17 de novembro, a empresa havia tornado obrigatória a Jagex Account, que concentra até 50 personagens em um único login.

## Por que importa
O MFA costuma ser tratado como o controle que compensa senhas fracas ou reutilizadas. Quando o material que gera os códigos (a semente do autenticador) está acessível no mesmo ambiente que e-mails e hashes, o controle cai junto com o resto. O reset em massa resolve o risco imediato, mas mostra que não havia como isolar quem foi atingido.

E-mails expostos alimentam phishing direcionado, e a própria empresa avisou para não confiar em nada "pelo valor de face". Hashes de senha, dependendo do algoritmo, podem ser quebrados offline e testados em outros serviços.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Exposição de e-mails | Confirmada pela Jagex na atualização | Alta (phishing direcionado) |
| Hashes de senha | "Podem ter sido acessados", segundo o aviso | Alta se o algoritmo for fraco; risco de reúso |
| Dados do autenticador (2FA) | "Podem ter sido acessados"; todos os tokens resetados | Alta |
| Dados de pagamento | Não encontrados na investigação inicial | Baixa, segundo a empresa |
| Alcance | Número de contas não divulgado | Indefinido |

## O que fazer nesta semana
1. Mapear onde ficam as sementes de MFA (TOTP) e quem tem leitura sobre elas, separando-as da base de usuários — dono: arquitetura de identidade.
2. Ensaiar um reset em massa de fatores com comunicação pronta para usuários e suporte — dono: IAM e atendimento.
3. Sinal de que funcionou: em um incidente, a equipe consegue dizer em horas quais contas tiveram e-mail, hash e semente no ambiente atingido.

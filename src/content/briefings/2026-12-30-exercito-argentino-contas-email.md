---
title: "Exército da Argentina: sete contas com senhas válidas e cerca de 20 GB de e-mails"
description: "Relatório interno citado pela imprensa descreve acesso pela VPN a partir da França; o governo não confirmou."
pubDate: 2026-12-30T12:33:50-03:00
sourceName: "Los Andes"
sourceUrl: "https://www.losandes.com.ar/politica/hackearon-cuentas-del-ejercito-argentino-habrian-filtrado-19-gb-informacion-y-estaria-siendo-vendida-n6019482"
cover: "https://covers.duarte.top/covers/20261229-post-391-1221.jpg"
tipo: incidente
pais: ar
tags: ["vazamento", "credenciais", "argentina"]
---

**Em uma linha:** o acesso descrito usou credenciais corretas, e o que havia nas caixas postais ainda não foi informado.

## O que aconteceu
Um relatório interno do Exército argentino, revelado pelo Clarín e citado por Los Andes, Perfil e El Sol, descreve acesso indevido a contas de e-mail institucionais.

- **16/12:** primeiro acesso, à conta de um alto comandante.
- **23 e 24/12:** sete contas usadas para entrar pelo portal de VPN, com usuários e senhas válidos, a partir da mesma conexão na França.
- **Volume:** cinco dessas contas teriam transferido cerca de 20 GB do servidor de e-mail.
- **Resposta:** as sete contas foram desativadas e o portal de acesso remoto foi fechado.

A conta do ministro da Defesa e as de generais estariam entre as comprometidas. Dois perfis em redes sociais afirmam ter 19 GB, com 144 mil registros de pessoal. Essa alegação não tem verificação oficial.

O Ministério da Defesa e o Exército não haviam confirmado o caso publicamente até as reportagens.

## Por que importa
Senha correta não prova que quem entrou é o dono da conta. Os sinais úteis estavam no contexto: várias contas de comando na mesma conexão, em outro país, com transferência de grande volume.

Há também o problema do conteúdo. E-mail acumula anexos e dados pessoais fora de qualquer inventário, e bloquear a conta não diz o que foi copiado.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Credenciais válidas pela VPN | Relatório interno citado pela imprensa; sem confirmação oficial | Alta |
| Cópia de caixas postais | Cerca de 20 GB, segundo o mesmo relatório | Alta |
| Registros de pessoal | 144 mil, alegação dos supostos autores, não verificada | Em apuração |

## O que fazer nesta semana
1. Alertar quando várias contas entram pela mesma origem incomum — operações de segurança.
2. Exigir MFA resistente a phishing na VPN e limitar o volume de download por conta — identidade e infraestrutura.
3. Sinal de que funcionou: um teste com duas contas na mesma conexão externa gera alerta e bloqueio no mesmo dia.

---
title: "Yale New Haven Health pagará US$ 7 milhões após exceção de MFA abrir caminho a invasor"
description: "Acordo com três estados dos EUA cobre a violação que atingiu 5,83 milhões de pacientes."
pubDate: 2026-12-30T08:30:02-03:00
sourceName: "New York Attorney General"
sourceUrl: "https://ag.ny.gov/press-release/2026/attorney-general-james-secures-7-million-yale-new-haven-health-failing-protect"
cover: "https://covers.duarte.top/covers/20261229-post-392-1221.jpg"
tipo: noticia
pais: us
tags: ["mfa", "saude", "regulacao"]
---

**Em uma linha:** o controle barrou o invasor até alguém desligar parte dele por um tempo.

## O que aconteceu
A Yale New Haven Health, rede de saúde de Connecticut, pagará US$ 7 milhões a Nova York, Connecticut e Massachusetts. O acordo foi anunciado em 28/12/2026.

Segundo a investigação dos estados:

- Um invasor tentou repetidamente entrar na VPN usando 28 endereços IP e credenciais de 561 contas comprometidas.
- Em outubro de 2024, um engenheiro de firewall desativou temporariamente certos procedimentos de autenticação multifator, e o invasor entrou.
- Em 48 horas, ele comprometeu outras contas e instalou ransomware, que criptografou 20 servidores.
- O banco acessado tinha dados de cerca de 5,83 milhões de pacientes: nome, data de nascimento, contatos, número de Social Security e um indicador usado para identificar pacientes com câncer.

O acordo exige controles de acesso e autenticação, monitoramento, criptografia, segmentação, retenção e descarte de dados, detecção de intrusão, testes de invasão e avaliações anuais por cinco anos.

Ao The Record, a rede disse que notificou todos os pacientes afetados e que o incidente não comprometeu o atendimento.

## Por que importa
A exceção temporária é um risco com dono, prazo e monitoramento, ou é só um controle desligado. As tentativas anteriores mostram que havia alguém testando a porta.

O outro ponto é o alcance. Um acesso pela VPN levou, em dois dias, a uma base com milhões de registros sensíveis. Por isso o acordo trata também de segmentação e de descarte de dados.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Exceção de MFA na VPN | Constatada na investigação dos estados | Crítica |
| Credenciais comprometidas | 561 contas usadas nas tentativas | Alta |
| Base única de pacientes | Cerca de 5,83 milhões de pessoas afetadas | Crítica |

## O que fazer nesta semana
1. Levantar todas as exceções de MFA ativas, com responsável e data de término — identidade.
2. Criar expiração automática e alerta reforçado enquanto a exceção durar — segurança de rede.
3. Sinal de que funcionou: nenhuma exceção sem prazo, e a reversão é verificada por outra pessoa.

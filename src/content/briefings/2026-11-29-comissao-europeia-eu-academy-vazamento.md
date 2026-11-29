---
title: "Comissão Europeia confirma vazamento de dados de usuários da EU Academy"
description: "Nomes e e-mails de usuários da plataforma de cursos foram expostos no ataque com ferramenta de IA iniciado em 22 de outubro; o número de afetados não foi divulgado."
pubDate: 2026-11-29T08:32:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/european-commission-confirms-data-theft-in-eu-academy-breach/"
cover: "https://covers.duarte.top/covers/20261125-comissao-europeia-eu-academy-vazamento-0813.jpg"
tipo: incidente
pais: eu
tags: ["uniao-europeia", "vazamento", "phishing", "inventario-de-dados"]
---

Em uma linha: a Comissão confirmou o vazamento na EU Academy, mas ainda não sabe ou não diz quantas pessoas foram atingidas.

## O que aconteceu
Em coletiva na segunda-feira, 23 de novembro de 2026, o porta-voz da Comissão Europeia, Thomas Regnier, confirmou que os atacantes também invadiram a EU Academy, plataforma de cursos online sobre políticas da UE, e que houve vazamento de dados pessoais de usuários, incluindo nomes e e-mails. A campanha contra a Comissão começou em 22 de outubro, com o framework de pentest com IA ARTEX, e já havia afetado aplicações como o sistema de RH Sysper. O acesso público à EU Academy foi desativado e os usuários receberam um aviso sobre possíveis tentativas de phishing. O número de afetados não foi divulgado e a investigação continua.

## Por que importa
O incidente avança de indisponibilidade para exposição confirmada de dados pessoais. Nomes e e-mails de uma plataforma institucional alimentam phishing direcionado, e a falta de um número mostra a dificuldade de mapear quem estava na base.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
|---|---|---|
| Invasão de plataforma de ensino | Confirmação do porta-voz em coletiva | Alta |
| Exposição de nomes e e-mails | Vazamento confirmado pela Comissão | Média |
| Phishing direcionado posterior | Aviso aos usuários da EU Academy | Média |

## O que fazer nesta semana
1. Inventariar as plataformas de treinamento e LMS e os dados pessoais que cada uma guarda (dono: Segurança de Dados).
2. Definir retenção e expurgo de contas inativas nessas plataformas (dono: DPO).
3. Preparar um modelo de alerta de phishing para usuários de sistemas expostos (dono: Comunicação e SOC).

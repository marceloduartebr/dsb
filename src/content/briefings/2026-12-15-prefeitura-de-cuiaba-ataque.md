---
title: "Cuiabá desliga Refis e arrecadação após ataque e ainda não sabe dizer o que foi exposto"
description: "Dois servidores da prefeitura foram atingidos; os sistemas tributários saíram do ar sem prazo, e a pergunta sobre dados segue sem resposta."
pubDate: 2026-12-15T17:01:00-03:00
sourceName: "Midia Jur"
sourceUrl: "https://www.midiajur.com.br/geral/ataque-hacker-invade-servidores-da-prefeitura-de-cuiaba-e-tira-sistemas-do-ar/90261"
cover: "https://covers.duarte.top/covers/20261214-prefeitura-de-cuiaba-ataque-1727.jpg"
tipo: incidente
pais: br
tags: ["ataque", "setor-publico", "brasil", "lgpd"]
---

**Em uma linha:** conter o ataque é o primeiro passo; saber quais dados de contribuintes estavam nos servidores atingidos é o que define a notificação.

## O que aconteceu
Em 14 de dezembro de 2026, a Prefeitura de Cuiabá (MT) informou que um ataque cibernético atingiu dois servidores da sua infraestrutura de tecnologia. A Secretaria Adjunta Especial de Tecnologia e Inovação (SAETI) identificou a intrusão e suspendeu de forma preventiva o REFIS (Programa de Recuperação Fiscal) e o GAT (Sistema de Gestão de Arrecadação Tributária). Os contribuintes estão sem acesso às duas plataformas e não há data para a normalização: segundo a SAETI, os sistemas só voltam depois de concluídos os procedimentos técnicos. A prefeitura não informou o vetor do ataque, a autoria nem se houve acesso, vazamento ou comprometimento de dados.

## Por que importa
Sistemas de arrecadação municipal concentram CPF, CNPJ, endereços, inscrições imobiliárias, débitos e acordos de parcelamento. Um órgão público que trata esses dados responde à LGPD e precisa avaliar a comunicação à ANPD e aos titulares quando o incidente puder gerar risco relevante. Sem saber o que estava em cada servidor, essa avaliação não sai do lugar.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso não autorizado a servidores municipais | Nota da prefeitura: dois servidores atingidos | Alta |
| Exposição de dados fiscais de contribuintes | Não confirmada nem descartada | Alta |
| Indisponibilidade de arrecadação | REFIS e GAT fora do ar, sem prazo | Média |

## O que fazer nesta semana
1. Mapear quais bases de dados pessoais cada servidor crítico hospeda ou alcança — dono: TI com o encarregado de dados.
2. Ter pronto o roteiro de avaliação de notificação à ANPD, com critérios de risco e prazos — dono: encarregado de dados e jurídico.
3. Sinal de que funcionou: em um exercício, a equipe responde em menos de um dia quais titulares seriam afetados por um servidor comprometido.

---
title: "DoorDash diz que atacantes usaram IA para explorar falha e ainda não sabe dizer se clientes foram afetados"
description: "Cinco semanas de sondagem automatizada expuseram dados de contato de entregadores; o alcance entre clientes e restaurantes segue em aberto."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/"
cover: "https://covers.duarte.top/covers/20261204-doordash-ataque-ia-0727.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "inteligencia-artificial", "estados-unidos"]
---

**Em uma linha:** a janela de sondagem tem datas, o alcance não tem número.

## O que aconteceu
A DoorDash revelou em 3 de dezembro de 2026 que atacantes usaram ferramentas automatizadas de IA para explorar uma vulnerabilidade e acessar dados da plataforma. Segundo o BleepingComputer, a sondagem ocorreu entre 22 de outubro e 25 de novembro; a empresa descobriu a atividade em novembro, encerrou o acesso, corrigiu os sistemas, avisou a polícia e contratou uma empresa independente. Os dados expostos são sobretudo de contato (nome, e-mail, telefone, endereço de entrega e ponto de retirada) e, para parte dos entregadores, número de entregas, data da primeira entrega e bônus de indicação. A empresa diz que senhas, dados bancários completos, cartões, documentos e CNH de entregadores não foram acessados. Confirmou impacto em entregadores, mas não disse se clientes e restaurantes foram atingidos nem quantas pessoas.

## Por que importa
Ataques automatizados encurtam o tempo entre achar uma falha e levar dados. A resposta continua manual: saber quais perfis de usuário estavam nos sistemas alcançados exige um inventário que muitas plataformas de três lados (cliente, entregador, comerciante) não mantêm por sistema.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Exploração automatizada de vulnerabilidade com IA | Confirmação da DoorDash ao BleepingComputer | Alta |
| Phishing com endereço e ponto de retirada reais | Tipos de dado expostos | Média |
| Alcance indefinido entre clientes e comerciantes | Empresa não informou | Média |

## O que fazer nesta semana
1. Listar, por sistema exposto à internet, quais perfis de usuário (cliente, parceiro, fornecedor) têm dados nele — dono: arquitetura com o time de dados.
2. Revisar alertas de varredura automatizada contra APIs públicas e o tempo até a triagem — dono: SOC.
3. Sinal de que funcionou: diante de um acesso, a equipe diz em horas quais grupos de titulares foram alcançados.

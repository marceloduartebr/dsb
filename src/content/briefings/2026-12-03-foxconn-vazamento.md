---
title: "Foxconn confirma invasão após grupo pedir US$ 15 milhões por 55 GB de dados"
description: "A operação segue normal, mas a empresa ainda não disse quais dados de funcionários e fornecedores saíram dos servidores."
pubDate: 2026-12-03T17:06:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/foxconn-confirms-security-breach-after-hackers-demand-15-million/"
cover: "https://covers.duarte.top/covers/20261203-foxconn-vazamento-0801.jpg"
tipo: incidente
pais: global
tags: ["extorsao", "vazamento", "manufatura", "dados-de-funcionarios"]
---

**Em uma linha:** extorsão sem criptografia não para a fábrica, mas deixa a empresa sem saber, em público, quais dados pessoais perdeu.

## O que aconteceu
Em 29 de novembro, o grupo WhiteArmor afirmou em seu site de vazamentos ter roubado 55 GB de dados da Foxconn (Hon Hai), cerca de 30.120 arquivos, e pediu US$ 15 milhões em bitcoin, com prazo até 19 de dezembro para publicar o material. Segundo o grupo, os arquivos incluem cadastros de recrutamento e de funcionários (número de identidade chinesa, telefone, endereço residencial), dados de fornecedores, registros de acesso às fábricas e informações de licitações. A Foxconn confirmou o incidente: diz que não detectou criptografia maliciosa, que os sistemas de TI seguem operando, que isolou os servidores comprometidos e corrigiu as vulnerabilidades, sem impacto material nas finanças. A empresa não confirmou o tipo nem o volume dos dados. O mesmo grupo já tinha cobrado US$ 5 milhões da Maersk por 100 GB que diz ter levado.

## Por que importa
A extorsão por roubo de dados, sem ransomware, deixa a operação de pé e transfere todo o risco para as pessoas cujos dados estavam nos servidores: candidatos, funcionários e fornecedores. Documentos de identidade e endereços residenciais não se trocam como senha. E dados de licitações e de acesso às fábricas interessam a concorrentes e a criminosos.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Roubo de dados para extorsão | Reivindicação do WhiteArmor e confirmação do incidente pela Foxconn | Alta |
| Exposição de dados de funcionários e candidatos | Lista de arquivos alegada pelo grupo (não confirmada pela empresa) | Alta |
| Dados de fornecedores e de licitações | Alegação do grupo | Média |
| Vulnerabilidade explorada em servidores | A Foxconn diz ter corrigido as falhas, sem detalhar | Média |

## O que fazer nesta semana
1. Listar quais servidores guardam dados de RH, recrutamento e acesso físico, e quem é o dono de cada um — CISO com RH.
2. Revisar o prazo de retenção de cadastros de candidatos não contratados e apagar o que passou do prazo — DPO.
3. Sinal de que funcionou: diante de um servidor isolado, a equipe responde em horas, não em semanas, quais categorias de dados pessoais estavam nele.
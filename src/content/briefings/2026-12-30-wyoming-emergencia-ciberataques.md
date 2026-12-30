---
title: "Wyoming decreta emergência após quatro ciberataques e confirma roubo de dados pessoais"
description: "Oito dias depois de dizer que não via indício de roubo, o estado americano confirma que dados de funcionários públicos e cidadãos foram levados."
pubDate: 2026-12-30T08:34:02-03:00
sourceName: "Cowboy State Daily"
sourceUrl: "https://cowboystatedaily.com/2026/12/28/personal-data-breached-in-wyo-cyber-attacks-national-guard-activates/"
cover: "https://covers.duarte.top/covers/20261229-wyoming-emergencia-ciberataques-0802.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "setor-publico", "estados-unidos", "resposta-a-incidentes"]
---

**Em uma linha:** o estado passou de "sem indício" a "confirmado" em oito dias, e ainda não sabe dizer quais dados saíram nem de quantas pessoas.

## O que aconteceu

O governador do Wyoming, Mark Gordon, decretou estado de emergência em 28 de dezembro de 2026 e confirmou que dados pessoais foram roubados em uma série de ciberataques. Entre os afetados há servidores públicos e cidadãos. O estado não informou quantidade nem tipo de dado, e disse que avisará as pessoas individualmente.

O decreto cita quatro incidentes:

- **8 de dezembro:** a CGI, fornecedora do sistema financeiro e de folha, tirou sistemas do ar após atividade suspeita em seu data center. Pagamentos a fornecedores do estado atrasaram. Segundo as autoridades, esse caso não comprometeu dados do Wyoming.
- **9 de dezembro:** exploração em massa que atingiu servidores do estado.
- **20 e 25 de dezembro:** ataques a servidores web e a vulnerabilidades de aplicações.

O ataque de Natal começou às 2h e, segundo o diretor de tecnologia do estado, Jeff Clines, teve apoio de inteligência artificial. Clines também disse que os ataques dos dias 20 e 25 miraram a infraestrutura web e que houve tentativa de roubar chaves de máquina, usadas para proteger tráfego web sensível.

Folha de pagamento e previdência funcionam normalmente. Alguns sites e serviços, como os da Secretaria de Estado, foram afetados. Cinco integrantes da Guarda Nacional e cerca de seis profissionais da CISA apoiam a resposta. Não há atribuição de autoria.

## Por que importa

Em 20 de dezembro, o estado havia informado que não encontrara indício de roubo de dados pessoais. A mudança mostra o limite de uma declaração feita antes de saber quais dados estavam nos servidores atingidos.

O caso faz parte de uma onda maior: Maryland, Missouri e Kansas decretaram emergência neste mês, e mais de 25 estados sofreram ataques, segundo Clines. Não há confirmação de que tenham o mesmo autor.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Servidores web e vulnerabilidades de aplicações | Citados no decreto para os ataques de 20 e 25/12 | Alta |
| Chaves de máquina de servidores web | Tentativa de roubo relatada pelo diretor de tecnologia | Alta |
| Dados pessoais de funcionários e cidadãos | Roubo confirmado; tipo e volume não informados | Alta |
| Fornecedor do sistema financeiro | Sistemas fora do ar e pagamentos atrasados | Média |

## O que fazer nesta semana

1. Listar os servidores web expostos à internet e os dados pessoais que cada um acessa — infraestrutura e privacidade.
2. Corrigir as aplicações expostas e trocar as chaves de máquina onde houver suspeita de invasão — aplicações.
3. Revisar o modelo de comunicado inicial para separar o que foi verificado do que ainda falta verificar — jurídico e comunicação.
4. Sinal de que funcionou: para qualquer servidor exposto, a equipe informa em uma hora quais categorias de dados ele alcança.

---
title: "NHG Health: pesquisa de satisfação abre acesso a dados de 1,1 milhão de pessoas"
description: "Rede pública de Singapura descobriu em dezembro três acessos ao CRM ocorridos em agosto e setembro."
pubDate: 2026-12-28T08:33:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/singapore-healthcare-data-breach-impacts-11-million-people/"
cover: "https://covers.duarte.top/covers/20261225-nhg-health-singapura-vazamento-1215.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "saude", "crm", "singapura"]
---

**Em uma linha:** o prontuário ficou em outro sistema, mas o CRM guardava códigos de doenças crônicas ao lado do nome e do documento de identidade.

## O que aconteceu

A NHG Health, rede pública de saúde de Singapura, e a Synapxe, responsável pela tecnologia da saúde pública do país, informaram em 24 de dezembro de 2026 que dados pessoais de cerca de 1,1 milhão de pessoas foram acessados sem autorização.

O acesso ao sistema de relacionamento com pacientes (CRM) ocorreu em três ocasiões, em agosto e setembro. Foi descoberto em 22 de dezembro, durante uma verificação de ameaças. A porta de entrada foi um aplicativo de pesquisa de satisfação: a apuração preliminar aponta uma fraqueza na aplicação e o uso indevido de uma chave de sessão, o que dificultou separar o acesso do invasor do acesso legítimo.

Os dados incluem nome, contato, número do documento nacional de identidade (NRIC), idade e códigos administrativos de doenças crônicas. Prontuários e dados financeiros ficam em sistemas separados e, segundo o comunicado, não foram acessados.

O ministro da Saúde, Ong Ye Kung, disse que não há evidência de alteração ou extração dos dados nem pedido de resgate. Para ele, pode ter sido um ataque oportunista com ferramentas de IA. As autoridades não confirmaram qual ferramenta foi usada. A agência de cibersegurança, a comissão de proteção de dados e a polícia foram acionadas, e a causa exata segue em investigação.

## Por que importa

Pesquisa de satisfação costuma entrar no inventário como ferramenta de marketing. Quando ela conversa com o CRM, herda o alcance do CRM.

Um código administrativo também é dado de saúde se permite saber que alguém tem uma doença crônica. No Brasil, a LGPD trata dado de saúde como sensível, esteja ele no prontuário ou em um campo de cadastro.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| App de pesquisa exposto à internet | Porta de entrada confirmada na apuração preliminar | Alta |
| Uso indevido de chave de sessão | Confirmado; dificultou a detecção | Alta |
| Códigos de doenças crônicas no CRM | Acesso confirmado | Alta |
| Extração dos dados | Sem evidência, segundo o ministro | Em apuração |

## O que fazer nesta semana

1. Listar os aplicativos de pesquisa e formulários conectados ao CRM e o que cada credencial consegue ler — dono do CRM.
2. Procurar campos que revelem condição de saúde fora dos sistemas clínicos — privacidade e dados.
3. Reduzir a validade das chaves de sessão e alertar sobre leitura em volume por contas de integração — segurança.
4. Sinal de que funcionou: a credencial da pesquisa lê apenas os campos da pesquisa.

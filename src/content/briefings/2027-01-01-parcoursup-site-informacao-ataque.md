---
title: "Parcoursup: ataque atinge site de informação, e ministério diz que candidatos foram preservados"
description: "Nomes e e-mails profissionais de funcionários e prestadores foram expostos; candidaturas ficam em outra plataforma."
pubDate: 2027-01-01T17:03:52-03:00
sourceName: "Radio SCOOP"
sourceUrl: "https://www.radioscoop.com/infos/parcoursup-touche-par-une-cyberattaque-ce-que-l-on-sait-du-piratage_370985"
cover: "https://covers.duarte.top/covers/20270101-parcoursup-ataque-0804.jpg"
tipo: incidente
pais: eu
tags: ["setor-publico", "educacao", "franca", "vazamento"]
analytics:
  sector: education
  size: public-body
  tech: [web-cms]
---

**Em uma linha:** separar o site público da plataforma de candidaturas limitou o dano, segundo o ministério, mas o conteúdo do site ainda precisa de explicação.

## O que aconteceu

O Ministério do Ensino Superior da França confirmou em 31/12/2026 um ataque ao parcoursup.gouv.fr, site com informações gerais sobre o acesso às universidades.

Segundo o ministério, foram atingidos nomes, sobrenomes e e-mails profissionais de funcionários do Parcoursup e de prestadores que atuam no site. Essas pessoas já foram avisadas. O governo afirma que nenhum dado pessoal de candidato foi afetado, porque as candidaturas ficam em outra plataforma.

O site foi retirado do ar por precaução, com volta prevista para o início da próxima semana. O calendário está mantido, com inscrições a partir de 18/01. O ministério vai prestar queixa.

O site especializado FrenchBreaches analisou um arquivo publicado pelo suposto invasor e contou cerca de 2 milhões de registros técnicos, incluindo 32.049 envios de formulários online. O próprio veículo ressalta que esse número não equivale a vítimas e que não estabeleceu quantos campos contêm dados pessoais reais. O ministério não confirmou essa análise.

## Por que importa

A separação entre o portal informativo e a plataforma de candidaturas é uma boa decisão de arquitetura, e é ela que sustenta a afirmação do governo.

Sites institucionais, porém, acumulam formulários de contato, contas de editores e registros antigos. São bases pequenas, que costumam ficar fora do inventário de dados.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Dados de funcionários e prestadores | Nomes e e-mails profissionais, confirmados pelo ministério | Média |
| Formulários do site | 32.049 envios no arquivo, segundo o FrenchBreaches; sem confirmação oficial | Média |
| Golpes contra candidatos | Inscrições abrem em 18/01, com o tema em evidência | Média |

## O que fazer nesta semana

1. Listar os formulários do site institucional e verificar onde as respostas ficam guardadas e por quanto tempo — Marketing e Privacidade.
2. Confirmar que o site público não compartilha credenciais nem rede com sistemas de clientes — Infraestrutura.
3. Sinal de que funcionou: respostas antigas de formulários foram eliminadas e as que restam têm dono e prazo.

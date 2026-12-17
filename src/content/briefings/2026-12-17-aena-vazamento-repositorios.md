---
title: "Aena confirma vazamento em repositórios de documentos e ainda não sabe o que saiu"
description: "A operadora dos aeroportos espanhóis avisou cinco órgãos, mas não disse que documentos foram levados nem quantas pessoas estão neles."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "Infobae"
sourceUrl: "https://www.infobae.com/espana/2026/12/16/aena-investiga-una-filtracion-de-datos-tras-un-acceso-no-autorizado-a-sus-sistemas/"
cover: "https://covers.duarte.top/covers/20261217-aena-vazamento-repositorios-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "infraestrutura critica", "aeroportos", "espanha", "gdpr"]
---

**Em uma linha:** a Aena notificou rápido, mas o alcance do vazamento depende de saber o que havia em repositórios de documentos, a parte menos mapeada de qualquer empresa.

## O que aconteceu
A Aena, operadora dos aeroportos da Espanha, informou em 16 de dezembro de 2026 que um agente externo acessou sem autorização vários repositórios documentais da empresa em 14 de dezembro, com vazamento de informação neles armazenada. A companhia diz ter adotado medidas técnicas e organizativas para conter o incidente, informou a Polícia Nacional, a Agência Espanhola de Proteção de Dados (AEPD), o CCN-CERT, o Escritório de Coordenação de Cibersegurança (OCC) e o Centro Nacional de Proteção de Infraestruturas Críticas (CNPIC), e contatou os coletivos afetados, pedindo desculpas a clientes, usuários e trabalhadores. A operação dos aeroportos segue normal. A empresa recomendou troca de senhas e atenção a comunicações suspeitas.

## Por que importa
A Aena não informou o tipo de documento levado, o volume, quem está afetado nem o vetor de entrada, e diz que a investigação ainda determina o alcance definitivo. Repositórios de documentos misturam contratos, cópias de identidade, planilhas exportadas e correspondência, sem esquema que permita medir a exposição de uma vez.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso externo a repositórios documentais | Confirmado pela Aena, ocorrido em 14/12 | Alta |
| Dados de clientes, usuários e trabalhadores | Pedido de desculpas aos três grupos; volume não informado | Alta |
| Phishing e uso de credenciais | Recomendação de troca de senhas e alerta a mensagens suspeitas | Média |

## O que fazer nesta semana
1. Rodar descoberta de dados pessoais nos três maiores repositórios de documentos e compartilhamentos — dono: time de dados com segurança.
2. Definir retenção e remover cópias de documentos de identidade que não têm mais finalidade — dono: DPO.
3. Sinal de que funcionou: a empresa consegue dizer, por repositório, quantos arquivos contêm dados pessoais e de quais categorias.

---
title: "Woolworths confirma acesso a base de 14 milhões de clientes e ainda não sabe quantos foram afetados"
description: "A rede australiana sabe o tamanho do banco invadido, mas não quantos registros saíram: a lacuna que define a resposta a um vazamento."
pubDate: 2026-12-05T08:35:00-03:00
sourceName: "Woolworths Group"
sourceUrl: "https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/woolworths-group-cyber-incident.html"
cover: "https://covers.duarte.top/covers/20261205-woolworths-vazamento-0803.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "varejo", "programa-de-fidelidade", "australia"]
---

**Em uma linha:** a Woolworths confirmou que cibercriminosos acessaram a base com cerca de 14 milhões de registros de clientes do Everyday Rewards e ainda avalia quantos foram afetados.

## O que aconteceu
Em 4 de dezembro de 2026, a Woolworths Group, maior rede de supermercados da Austrália, informou ter identificado acesso não autorizado de cibercriminosos ao seu banco de dados de clientes, que reúne cerca de 14 milhões de registros de membros do programa de fidelidade Everyday Rewards e de clientes de compras online. Os campos expostos incluem nome e sobrenome, data de nascimento, endereço, e-mail, telefone e número do cartão Everyday Rewards. Segundo a empresa, dados de cartão de crédito, dados bancários, senhas e documentos de identidade não foram afetados, e clientes da Nova Zelândia estão fora do incidente.

Como precaução, a Woolworths restringiu o acesso ao app e ao site do Everyday Rewards e manteve a base fora do ar até o fim da investigação, conduzida com especialistas externos. O Australian Cyber Security Centre e o Office of the Australian Information Commissioner foram notificados. O número de pessoas efetivamente afetadas ainda está sendo avaliado.

## Por que importa
Programas de fidelidade concentram o cadastro mais completo do varejo: identidade, endereço, contato e histórico de consumo num único sistema, muitas vezes compartilhado com parceiros. Data de nascimento e endereço não mudam, e o conjunto alimenta golpes de engenharia social por anos. O fato de a empresa conhecer o tamanho da base, mas não o alcance real do acesso, mostra a lacuna entre ter os dados e ter evidência de quem tocou em quê.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Base central de fidelidade com 14 milhões de registros | Comunicado da Woolworths de 4/12/2026 | Alta |
| Dados permanentes (data de nascimento, endereço) | Campos listados pela empresa | Alta |
| Phishing e fraude contra clientes | Contato e número do cartão de fidelidade expostos | Média |

## O que fazer nesta semana
1. Inventariar as bases de fidelidade e CRM: campos pessoais, volume, quem acessa e quais parceiros recebem cópias — dono: DPO com o time de CRM.
2. Garantir log de consultas e exportações nessas bases, com retenção suficiente para reconstruir um acesso — dono: CISO.
3. Sinal de que funcionou: diante de um acesso suspeito, a empresa diz quantos registros saíram, não só quantos existiam.

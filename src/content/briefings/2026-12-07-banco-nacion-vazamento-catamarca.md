---
title: "Banco Nación renova cartões de poucos clientes enquanto Justiça federal faz busca em agência de Catamarca por vazamento de dados"
description: "Rastreamento de IP apontou para um terminal dentro da agência; o banco fala em medida preventiva e não confirma ataque."
pubDate: 2026-12-07T08:35:00-03:00
sourceName: "El Esquiú"
sourceUrl: "https://elesquiu.com/policiales/2026/12/3/allanaron-la-sucursal-del-banco-nacion-en-catamarca-por-una-filtracion-de-datos-605690.html"
cover: "https://covers.duarte.top/covers/20261205-banco-nacion-vazamento-catamarca-0803.jpg"
tipo: incidente
pais: ar
tags: ["vazamento", "setor-financeiro", "argentina", "ameaca-interna"]
---

**Em uma linha:** quando o vazamento sai de um terminal legítimo da própria agência, o controle que falta é saber o que cada acesso consultou.

## O que aconteceu
Segundo o El Esquiú (3 de dezembro de 2026), a Polícia Federal Argentina fez busca na tarde de 2 de dezembro na agência central do Banco de la Nación Argentina em Catamarca, por exhorto do Juzgado Federal nº 3 da Cidade de Buenos Aires, a cargo do juiz Daniel Rafecas. A investigação apura o vazamento de informação confidencial de clientes a partir da agência; o rastreamento de IP apontou para um terminal no prédio, apreendido para perícia. Relatos não oficiais citados pelo jornal dizem que dados de clientes e cartões teriam sido usados em empréstimos fraudulentos, cobranças indevidas e venda de informações de devedores. Clientes com cartões Mastercard receberam aviso de bloqueio preventivo para compras online e reemissão automática.

Em 3 de dezembro, o banco informou pelo X que a renovação de cartões de débito e crédito de "un número muy acotado de clientes" é "exclusivamente preventiva y focalizada". O banco não confirmou ataque, não informou número de afetados e não relacionou oficialmente a medida à busca.

## Por que importa
Um acesso que parte de terminal e credencial legítimos não é barrado por controles de perímetro. Sem registro do que cada sessão consultou, o banco não consegue dizer quantos clientes tiveram dados expostos, e a reemissão de cartões trata só parte do risco.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso indevido a partir de terminal interno | Busca judicial e apreensão do equipamento | Alta |
| Uso de dados de clientes em fraude | Relatos não oficiais | Alta, a confirmar |
| Dados de cartão expostos | Reemissão preventiva anunciada pelo banco | Média |

## O que fazer nesta semana
1. Ativar ou revisar o registro de consultas por usuário e por terminal nos sistemas de atendimento — dono: segurança e TI de agências.
2. Definir alerta para volume de consultas fora do padrão em um único terminal ou usuário — dono: SOC.
3. Sinal de que funcionou: você consegue listar, para qualquer terminal, os registros de clientes consultados num período.

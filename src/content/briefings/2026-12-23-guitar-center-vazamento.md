---
title: "Guitar Center: dados de cartão de 4,37 milhões expostos e cartas só na antevéspera do Natal"
description: "A varejista detectou o incidente em 27 de novembro, avisou os estados em 16 de dezembro e não explicou como os dados foram acessados."
pubDate: 2026-12-23T08:32:12-03:00
sourceName: "Hackread"
sourceUrl: "https://hackread.com/guitar-center-data-breach-exposes-info-4m-people/"
cover: "https://covers.duarte.top/covers/20261222-guitar-center-vazamento-0735.jpg"
tipo: incidente
pais: us
tags: ["guitar-center", "varejo", "cartoes", "eua"]
---

**Em uma linha:** 4,37 milhões de pessoas passaram as compras de fim de ano sem um aviso individual de que dados de pagamento estavam expostos.

## O que aconteceu
A Guitar Center, varejista americana de instrumentos musicais, comunicou a autoridades estaduais dos EUA um vazamento que atinge 4.372.397 pessoas, número que consta no registro do Departamento de Justiça do Oregon. O mesmo registro indica descoberta em 27 de novembro de 2026, comunicação ao estado em 16 de dezembro e envio dos avisos em 23 de dezembro.

Segundo o Hackread, com base no documento de Massachusetts, foram expostos códigos de contas financeiras, números de cartões de crédito e débito e informações dessas contas. Em Vermont, são 8.631 residentes afetados. A empresa oferece 12 meses de monitoramento de crédito.

Ainda não se sabe como o invasor entrou, por quanto tempo teve acesso, se os dados vieram da loja online, das lojas físicas ou de outro sistema, nem quem é o responsável. Os registros públicos consultados não esclarecem se códigos de segurança dos cartões foram expostos.

## Por que importa
Entre a descoberta e a data prevista para as cartas passam 26 dias, justamente no período de compras de fim de ano. Dado de cartão perde valor quando o cartão é bloqueado, e por isso o tempo de aviso pesa. A outra pergunta é de inventário: quantos números de cartão a empresa mantinha, em quais sistemas e por qual motivo.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Exposição de números de cartão e contas | Registros estaduais, segundo o Hackread | Crítica |
| Intervalo de 26 dias até o aviso individual | Registro do Departamento de Justiça do Oregon | Alta |
| Origem e duração do acesso desconhecidas | Ausentes dos registros públicos | Alta |

## O que fazer nesta semana
1. Procurar números de cartão fora do ambiente de pagamento: relatórios, backups, logs e planilhas — dono: segurança e donos dos dados.
2. Eliminar ou tokenizar o que não tiver justificativa de negócio registrada — dono: pagamentos e compliance.
3. Sinal de que funcionou: uma nova varredura não encontra número de cartão legível fora do escopo PCI DSS.

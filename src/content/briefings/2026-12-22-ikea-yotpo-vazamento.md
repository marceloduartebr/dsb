---
title: "IKEA: vazamento em fornecedor de avaliações atinge 935 mil belgas"
description: "Dados de convites para avaliar produtos, enviados até agosto de 2024, ainda estavam no fornecedor em dezembro de 2026."
pubDate: 2026-12-22T08:32:00-03:00
sourceName: "ITdaily"
sourceUrl: "https://itdaily.com/blogs/security/yotpo-data-breach-belgian-ikea-customers/"
cover: "https://covers.duarte.top/covers/20261221-ikea-yotpo-vazamento-1741.jpg"
tipo: incidente
pais: eu
tags: ["ikea", "yotpo", "terceiros", "retencao", "gdpr"]
---

**Em uma linha:** o convite para avaliar um produto venceu em 2024, mas o nome e o e-mail do cliente continuaram no fornecedor.

## O que aconteceu
A Ingka Group, maior franqueada da IKEA, confirmou em 17 de dezembro de 2026 um vazamento de dados originado na Yotpo, que administra avaliações de produtos para a rede. Na Bélgica, cerca de 935 mil clientes IKEA Family tiveram nome, sobrenome e e-mail levados, segundo a porta-voz da IKEA Bélgica à VRT NWS, citada pelo ITdaily. São pessoas convidadas a avaliar um produto antes de 31 de agosto de 2024.

Em Singapura, o aviso inclui também número e data de pedidos, segundo o Cyber Security News. A IKEA Bélgica diz que dados de cartão não foram expostos. A Ingka não informou o total de afetados nem a lista completa de países.

A Yotpo avisou seus clientes em 10 de dezembro que um terceiro alegava ter acessado dados e declarou o acesso contido no dia 14. A empresa não explicou publicamente como o invasor entrou.

## Por que importa
O dado exposto parece simples, e a porta-voz belga disse que a informação não é sensível. Mas nome, e-mail e, em alguns mercados, número de pedido bastam para um falso reembolso convincente. A questão central é a retenção: por que contatos de uma campanha encerrada em 2024 seguiam no ambiente do fornecedor.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso não autorizado ao fornecedor de avaliações | Aviso da Yotpo e confirmação da Ingka | Alta |
| Contatos antigos mantidos após o uso | Convites anteriores a 31/08/2024, segundo a IKEA Bélgica | Alta |
| Phishing com dados reais de pedido | Aviso da IKEA Singapura | Média |

## O que fazer nesta semana
1. Levantar quais fornecedores de marketing e avaliações recebem dados de clientes e desde quando — dono: marketing e DPO.
2. Pedir a exclusão dos registros sem uso e a evidência dessa exclusão — dono: DPO e compras.
3. Sinal de que funcionou: para cada fornecedor existe prazo de retenção definido e o registro mais antigo respeita esse prazo.

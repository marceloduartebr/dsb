---
title: "DigiCert: skimmer de cartões entrou no carrinho pelo serviço de tradução"
description: "A Sansec achou o código em 22 de dezembro; não se sabe por quanto tempo ficou ativo nem quantos compradores foram afetados."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "Sansec"
sourceUrl: "https://sansec.io/research/quickfetch-supply-chain-attacks"
cover: "https://covers.duarte.top/covers/20261223-digicert-skimmer-onelink-1925.jpg"
tipo: incidente
pais: us
tags: ["skimmer", "supply-chain", "cartoes", "terceiros", "eua"]
---

**Em uma linha:** o script de um fornecedor roda na página de pagamento com o mesmo alcance do código da própria empresa, e precisa entrar no inventário de quem acessa dados de cartão.

## O que aconteceu
A Sansec, empresa de segurança de e-commerce, encontrou em 22 de dezembro de 2026 um skimmer de cartões no carrinho de compras da DigiCert, que vende os certificados usados em HTTPS. O código entrou pelo OneLink, serviço de tradução da TransPerfect. O OneLink hospeda um arquivo de configuração por cliente, e o invasor acrescentou JavaScript ao arquivo da DigiCert em todas as versões de idioma. Os arquivos de outros 77 clientes do OneLink estavam limpos.

Quando o comprador clica para pagar, o skimmer coleta número do cartão, validade, CVV, nome, endereço, telefone e e-mail. A Sansec não informa por quanto tempo o código ficou ativo nem quantas pessoas foram afetadas. O relatório trata só do carrinho e não descreve impacto na emissão de certificados. Até a tarde de 23 de dezembro, não localizamos posicionamento público da DigiCert.

A Sansec atribui o ataque ao grupo que chama de QuickFetch, ativo desde pelo menos junho. Em 21 de dezembro, o grupo alterou dois scripts hospedados pela Clarip, um deles usado no site da Barnes & Noble; ambos foram limpos no mesmo dia. No México, a Sansec cita a venda de ingressos Boletia, cujo arquivo na fila virtual Queue-Fair foi alterado em 10 de dezembro, e a operadora de parques Xcaret, com um script de publicidade da Preciso alterado. Também achou um código preparado para a varejista colombiana Alkosto, sem confirmação de roubo de dados.

## Por que importa
O ataque não exigiu alterar o servidor da loja. Bastou mudar um arquivo hospedado por um fornecedor. Segundo a Sansec, os arquivos alterados desde outubro estavam, na maioria, em armazenamento na Amazon, na Microsoft e no Google, o que aponta para chaves roubadas ou armazenamento aberto para escrita.

O skimmer é entregue e devolve os dados por WebRTC, a tecnologia de chamadas de vídeo do navegador. A regra connect-src da Content Security Policy não bloqueia esse canal, e ferramentas que só observam requisições HTTP não veem o roubo.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Script de terceiro na página de pagamento | Skimmer no carrinho da DigiCert via OneLink | Crítica |
| Saída de dados por WebRTC | Canal descrito pela Sansec, fora do alcance do connect-src | Alta |
| Arquivo do fornecedor em nuvem com escrita indevida | Hipótese da Sansec, com base em três provedores | Alta |
| Alcance desconhecido | Sem período de exposição nem número de afetados | Alta |

## O que fazer nesta semana
1. Listar todos os scripts de terceiros que carregam no carrinho e no checkout, com dono e justificativa, e retirar os que não são necessários ao pagamento — dono: e-commerce e segurança de aplicações.
2. Procurar nos registros de DNS e nas páginas de pagamento os domínios publicados pela Sansec, como wxqzav.com e selusogrowh.com — dono: operações de segurança.
3. Perguntar aos fornecedores de tradução, publicidade, acessibilidade e análise quem pode alterar o arquivo da sua conta e como a mudança é registrada — dono: gestão de terceiros.
4. Sinal de que funcionou: qualquer mudança em script do checkout gera alerta no mesmo dia, com responsável identificado.

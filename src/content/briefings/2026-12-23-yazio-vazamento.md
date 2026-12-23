---
title: "Yazio: invasão em ambiente de análise expõe dados de 26,5 milhões"
description: "Peso, altura e metas de dieta estavam ligados a nome e e-mail no ambiente de análise do app alemão."
pubDate: 2026-12-23T17:02:41-03:00
sourceName: "CyberInsider"
sourceUrl: "https://cyberinsider.com/yazio-data-breach-26-million-users/"
cover: "https://covers.duarte.top/covers/20261222-yazio-vazamento-1226.jpg"
tipo: incidente
pais: eu
tags: ["yazio", "vazamento", "dados-de-saude", "credenciais", "gdpr"]
---

**Em uma linha:** o invasor não precisou do aplicativo; bastou uma credencial técnica do ambiente interno de análise, onde dados corporais estavam ligados a pessoas identificáveis.

## O que aconteceu
O Yazio, aplicativo alemão de contagem de calorias e nutrição, teve dados de usuários acessados em 15 e 16 de novembro de 2026. A empresa descobriu a invasão em 18 de novembro e publicou o primeiro aviso em 2 de dezembro, segundo a Malwarebytes e a Bitdefender.

De acordo com a notificação entregue ao procurador-geral da Califórnia, citada pelo CyberInsider, o invasor usou credenciais técnicas comprometidas para entrar em um ambiente interno de análise de dados. O alcance só ficou conhecido com o registro publicado pelo procurador-geral do Texas em 18 de dezembro: 26,5 milhões de usuários.

Os dados variam conforme a conta: nome, e-mail, data de nascimento, peso, altura, metas de dieta e informações de assinatura e cobrança. Para um grupo menor, também cidade, código postal e dados de serviços conectados, como a Polar. O Yazio afirma que senhas, números completos de cartão e contas bancárias não foram acessados e que não há evidência de publicação ou uso indevido.

A empresa bloqueou o acesso, trocou credenciais e chaves, revogou as conexões com a Polar e notificou a autoridade de proteção de dados. Segundo a Malwarebytes, houve pedido de dinheiro, e o Yazio diz que não pagou.

## Por que importa
Ambientes de análise costumam receber cópias amplas da base de produção e têm outro conjunto de acessos. Quando os identificadores seguem junto, uma única credencial técnica expõe o perfil completo da pessoa. Dados corporais e data de nascimento não podem ser trocados depois do incidente e tornam golpes de emagrecimento ou de cobrança mais convincentes.

O Yazio também avisa que pode não conseguir contatar quem apagou a conta ou usou o app sem cadastro. A pergunta que fica para qualquer empresa é o que ainda existe sobre essas pessoas fora do sistema principal.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Credencial técnica comprometida | Notificação à Califórnia, citada pelo CyberInsider | Alta |
| Dados corporais ligados a nome e e-mail no ambiente de análise | Tipos de dados listados pela empresa | Alta |
| Phishing com dados reais de assinatura | Alerta do próprio Yazio | Média |

## O que fazer nesta semana
1. Listar quais campos pessoais e de saúde existem no ambiente de análise e remover ou pseudonimizar os que não têm uso definido — dono: dados e DPO.
2. Inventariar credenciais técnicas com acesso a esse ambiente, trocar as antigas e reduzir permissões — dono: segurança e engenharia de dados.
3. Sinal de que funcionou: uma consulta com credencial de análise não devolve nome, e-mail ou data de nascimento, e registros de contas apagadas não aparecem.

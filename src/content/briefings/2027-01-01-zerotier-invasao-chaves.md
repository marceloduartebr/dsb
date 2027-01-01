---
title: "ZeroTier confirma invasão e pede que clientes recriem suas redes virtuais"
description: "Suposto zero-day deu acesso a sistemas internos; empresa não consegue confirmar se chaves de controladores foram acessadas."
pubDate: 2027-01-01T17:03:52-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/zerotier-discloses-breach-linked-to.html"
cover: "https://covers.duarte.top/covers/20261231-zerotier-invasao-chaves-1743.jpg"
tipo: incidente
pais: us
tags: ["terceiros", "redes", "zero-day", "chaves"]
analytics:
  sector: technology
  tech: [network-edge]
  vector: exploited-vulnerability
---

**Em uma linha:** sem conseguir confirmar se as chaves foram acessadas, a fornecedora pede que o cliente trate a própria rede como exposta e a recrie.

## O que aconteceu

A ZeroTier, fornecedora de redes virtuais, confirmou acesso não autorizado aos seus sistemas entre 18 e 22/12/2026. A entrada foi atribuída a um suposto zero-day na plataforma Legacy Central. A natureza da falha não foi divulgada.

O ataque teve como alvo a rede interna, bancos de dados e dados limitados de cobrança, e possivelmente repositórios de código. A empresa diz que trocou todas as credenciais e chaves, corrigiu a falha, implantou servidores novos e reforçou o monitoramento.

O ponto mais sensível são as chaves dos controladores hospedados pela ZeroTier. Com elas, um invasor poderia mudar a configuração da rede de um cliente e incluir dispositivos não autorizados. A empresa diz que não consegue confirmar se as chaves foram acessadas e que não tem evidência de que isso tenha ocorrido.

Controladores mantidos pelo próprio cliente e o software ZeroTier One não foram afetados, segundo a empresa. Ela não informou quantos clientes podem ter sido atingidos.

## Por que importa

Uma rede virtual costuma ligar justamente o que não deveria estar na internet: servidores internos, acesso remoto, equipamentos de campo. Um dispositivo a mais nessa rede já está do lado de dentro.

A orientação de recriar as redes passa ao cliente um trabalho que só é viável para quem sabe quais dispositivos estão conectados.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Chaves de controladores hospedados | Acesso possível; sem confirmação nem evidência | Alta |
| Sistemas internos e cobrança | Acesso não autorizado confirmado; dados de cobrança limitados | Média |
| Dispositivos incluídos sem autorização | Cenário descrito pela empresa; clientes devem auditar | Alta |

## O que fazer nesta semana

1. Descobrir se a empresa ou algum prestador usa ZeroTier com controlador hospedado, recriar as redes e migrar os dispositivos — Redes.
2. Refazer o cadastro de MFA e revisar administradores, dispositivos e configurações desconhecidas — Identidade e Segurança.
3. Sinal de que funcionou: cada dispositivo da rede nova tem dono identificado, e a rede antiga foi desativada.

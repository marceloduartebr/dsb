---
title: "HaloPSA sai do ar no mundo todo após exploit público que dispensa login"
description: "Nuvem da Halo voltou corrigida em menos de oito horas; provedores com servidor próprio precisam instalar a nova versão e procurar sinais de acesso."
pubDate: 2026-12-28T08:32:56-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/halo-takes-its-entire-hosted-psa.html"
cover: "https://covers.duarte.top/covers/20261228-halopsa-execucao-codigo-0746.jpg"
tipo: vulnerabilidades
pais: global
tags: ["halopsa", "msp", "exploit", "terceiros", "api"]
---

**Em uma linha:** o sistema de chamados do provedor de TI pode guardar chaves dos clientes, e agora existe um exploit público contra um deles.

## O que aconteceu

O pesquisador Sean Bales publicou em 27 de dezembro o Halo2Shell, uma cadeia de exploração com código funcional contra o HaloPSA, plataforma usada por provedores de serviços gerenciados (MSPs) e equipes de TI.

A cadeia parte do endpoint `/api/tickets`, onde uma consulta SQL insegura pode ser alcançada sem login e usada para criar uma aplicação de API com privilégio de administrador. As etapas seguintes gravam arquivos e executam código no servidor. Bales relatou ter chegado a privilégios SYSTEM em testes com a versão 2.250.112, resultado que depende da configuração do servidor.

A Halo tirou do ar todas as instâncias hospedadas às 22h37 UTC do dia 27 (19h37 em Brasília). Às 6h25 UTC do dia 28 (3h25 em Brasília), informou que todas estavam corrigidas e de volta, e que havia disponibilizado arquivos com a nova versão para clientes com servidor próprio. O incidente continua aberto para investigação e monitoramento.

Não há CVE atribuído nem lista oficial de versões afetadas. A Halo disse não ter encontrado evidência de invasão nos logs do seu firewall de aplicação, e a Huntress não observou exploração nos ambientes que monitora.

## Por que importa

O HaloPSA pode armazenar credenciais de acesso aos sistemas dos clientes. Um servidor comprometido no provedor abre caminho para vários ambientes ao mesmo tempo.

A correção não remove acesso obtido antes dela. Segundo a Field Effect, aplicações de API não autorizadas, credenciais comprometidas e arquivos maliciosos podem sobreviver à atualização.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Execução de código sem login | Exploit funcional publicado em 27/12 | Crítica |
| Servidor próprio sem a nova versão | Correção exige instalação manual | Crítica |
| Credenciais de clientes no sistema de chamados | A plataforma pode armazená-las | Alta |

## O que fazer nesta semana

1. Instalar a nova versão nos servidores próprios. Até lá, bloquear no firewall de aplicação as requisições POST a `/api/tickets` e `/api/kbarticle/vote` ou tirar o servidor do ar. Dono: operações do MSP.
2. Procurar aplicações de API desconhecidas com perfil de administrador, senhas de administrador redefinidas e arquivos estranhos nas pastas de anexos. Não usar o exploit público como teste, porque ele redefine uma senha de administrador. Dono: segurança.
3. Perguntar ao provedor de TI se ele usa HaloPSA, em qual modelo, e quais credenciais da empresa estão lá. Dono: gestão de fornecedores.
4. Sinal de que funcionou: versão corrigida confirmada, revisão de acessos documentada e credenciais trocadas onde houve dúvida.

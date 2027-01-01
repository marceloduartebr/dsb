---
title: "d0wnp0ur: kit de ataque ao iOS 27 chega a sites reais 14 horas após o exploit público"
description: "Falha do Safari já tinha correção havia duas semanas; pesquisadores veem o kit ser montado ao vivo."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "iVerify"
sourceUrl: "https://www.iverify.com/blog/attackers-build-d0wnp0ur-ios-27-exploit-kit"
cover: "https://covers.duarte.top/covers/20261231-ios-27-d0wnp0ur-safari-1743.jpg"
tipo: vulnerabilidades
pais: global
tags: ["ios", "safari", "exploit-kit", "dispositivos-moveis"]
---

**Em uma linha:** a correção existia havia duas semanas, mas o kit de ataque foi para sites reais cerca de 14 horas depois de o exploit ficar público.

## O que aconteceu

Pesquisadores da Report URI e da iVerify encontraram em 28/12/2026 um kit de ataque ao iOS 27, batizado de d0wnp0ur, em um número pequeno de sites. Basta abrir a página em um iPhone vulnerável para o código ser entregue.

O kit usa a CVE-2026-132519, no Safari, e a CVE-2026-113897, para ler arquivos fora do navegador. A correção da primeira foi listada pela Apple em 14/12. Um exploit funcional foi publicado em 27/12, e cerca de 14 horas depois já estava em uso.

O código ainda é instável. No iOS 27.0.1, em iPhone virtual, leu e enviou um arquivo inofensivo do sistema em 3 de 21 tentativas. Os atacantes alteraram o kit pelo menos 449 vezes até a noite de 30/12.

A iVerify afirma não ter visto o kit levar cookies, mensagens ou senhas de nenhum aparelho. Em laboratório, uma versão com pequena modificação conseguiu ler cookies do Safari. O número de vítimas não é conhecido.

## Por que importa

Um cookie de sessão válido pode abrir uma conta já autenticada, sem pedir senha nem segundo fator. Se o iPhone acessa e-mail e sistemas da empresa, a sessão aberta nele também interessa ao atacante.

O intervalo é o outro alerta. A empresa que dá duas ou mais semanas para atualizar celulares ficou exposta quando o exploit saiu.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Safari no iOS 27.0 a 27.2.1 | CVE-2026-132519 em uso em sites reais; exploração instável | Alta |
| Cookies de sessão | Leitura obtida em laboratório com kit modificado; sem roubo observado | Alta |
| Sites que carregam o script | Número pequeno observado; alguns podem estar comprometidos | Média |

## O que fazer nesta semana

1. Exigir iOS e iPadOS 27.3.1 ou posterior, e 26.7.4 nos iPads que ficam na versão 26, inclusive em aparelhos pessoais com acesso a dados da empresa — Gestão de dispositivos.
2. Restringir o acesso de aparelhos entre 27.0 e 27.2.1 e encerrar as sessões dos que podem ter sido expostos — Identidade.
3. Sinal de que funcionou: nenhum aparelho nessas versões acessa e-mail ou sistemas corporativos.

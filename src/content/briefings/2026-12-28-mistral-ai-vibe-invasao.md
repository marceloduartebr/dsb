---
title: "Mistral AI não sabe dizer o que havia nos ambientes invadidos do Vibe"
description: "Invasor acessou sandboxes do assistente criadas em 3 e 4 de novembro, e clientes só foram avisados em 24 de dezembro."
pubDate: 2026-12-28T17:02:52-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html"
cover: "https://covers.duarte.top/covers/20261228-mistral-vibe-invasao-0746.jpg"
tipo: incidente
pais: eu
tags: ["mistral-ai", "agentes-de-ia", "segredos", "codigo-fonte", "franca"]
---

**Em uma linha:** quando o fornecedor de IA não consegue dizer quais dados estavam no ambiente invadido, só o inventário do cliente responde.

## O que aconteceu

A francesa Mistral AI avisou clientes de que um invasor não identificado acessou um número limitado de sandboxes do Vibe, os espaços temporários em nuvem onde o assistente executa tarefas de código e de escritório. O e-mail é datado de 24 de dezembro, segundo o Startup Fortune. No dia 27, a empresa confirmou o caso à AFP.

Só foram alcançadas sandboxes criadas em 3 e 4 de novembro e ativas durante o ataque. Conforme a tarefa, elas podiam conter código-fonte de repositórios do GitHub, arquivos enviados ao Vibe e o conteúdo e o histórico das sessões.

A Mistral diz que conteve o acesso em horas, revogou as credenciais de sistema roubadas e desligou os ambientes afetados. Também afirma que não consegue confirmar com precisão quais dados estavam em cada sandbox nem o que foi copiado.

A empresa não informou quando descobriu a invasão, como ela ocorreu, quantos clientes foram afetados nem se algum token do GitHub ficou ao alcance do invasor. Não há registro público de token usado ou de repositório alterado.

## Por que importa

Em tarefas de código, a sandbox recebe um token do GitHub que permite ler repositórios escolhidos e enviar alterações em nome do usuário. Ler o código que já foi clonado para a sandbox não gera novo registro no GitHub, então um log limpo não descarta a leitura.

O prazo agrava o quadro. Os eventos de Git ficam sete dias no log de auditoria do GitHub. Quem não exportava esses registros já não tinha como consultá-los quando o aviso chegou.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Segredos deixados em sandbox de IA | A Mistral pediu a troca de credenciais que pudessem estar nos ambientes | Alta |
| Exposição de código-fonte | Repositórios clonados podiam estar nas sandboxes; cópia não confirmada | Alta |
| Perda de evidência | Aviso 50 dias depois; eventos de Git são guardados por sete dias | Alta |

## O que fazer nesta semana

1. Levantar as tarefas executadas no Vibe em 3 e 4 de novembro, com repositórios, arquivos e serviços conectados. Dono: líder de engenharia.
2. Trocar, no serviço que as emitiu, todas as credenciais que essas tarefas usaram e revisar o uso delas depois de 4 de novembro. Dono: segurança.
3. Revisar as permissões do aplicativo da Mistral no GitHub e salvar os logs que ainda existem. Dono: administrador do GitHub.
4. Sinal de que funcionou: existe uma lista de quais dados e segredos cada agente de IA recebe, e ela não depende do fornecedor.

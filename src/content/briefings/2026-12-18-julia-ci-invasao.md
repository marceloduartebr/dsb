---
title: "Julia: chaves expostas em log público desde 2023 abrem o CI da linguagem a invasores"
description: "Segredos do CI ficaram mais de três anos em saída pública de build, e o alerta veio de uma empresa de fora."
pubDate: 2026-12-18T08:31:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/hackers-breach-julia-programming.html"
cover: "https://covers.duarte.top/covers/20261217-julia-ci-invasao-1923.jpg"
tipo: incidente
pais: global
tags: ["supply chain", "segredos", "ci-cd", "aws", "open source"]
---

**Em uma linha:** um segredo esquecido em log público por mais de três anos virou acesso ao pipeline que distribui uma linguagem inteira.

## O que aconteceu
Os mantenedores da linguagem Julia informaram que invasores roubaram segredos ativos dos sistemas de integração contínua (CI) que compilam e distribuem a linguagem. O caso veio à tona quando a equipe de segurança da turbopuffer relatou que um usuário IAM da conta AWS do Julia tentava acessar seus sistemas. Foram levadas quatro chaves de acesso à AWS (quase todas as chamadas falharam por permissões restritas), dois tokens de publicação no PyPI (enzyme-ad e enzyme-jax, sem uso registrado), uma chave SSH de deploy, uma chave de acesso ao Cloudflare R2 e a chave usada para gerar hash de IPs nos logs do servidor de pacotes.

A causa apontada pelo projeto: uma cópia da chave que sela os segredos do CI foi versionada por engano num repositório, e essa chave era reutilizada em segredos de todo o ecossistema. Segundo a SafeDep, o vazamento remonta a 4 de agosto de 2023, quando uma instalação do Conda que falhou num benchmark imprimiu o ambiente do job, com chaves e um token do Buildkite, numa página pública de resultados. A SafeDep data os primeiros pushes do invasor em 7 de dezembro de 2026, nove dias antes da divulgação.

## Por que importa
O projeto não encontrou artefatos adulterados nem versões maliciosas e diz que usuários não precisam agir, mas não descarta a cópia de logs de acesso do servidor de pacotes (IPs e 30 dias de estatísticas de uso). Uma chave GPG de assinatura e um certificado Apple foram revogados; a recomendação é atualizar para 1.13.5 ou 1.10.14. Segundo a SafeDep, o invasor também tentou assumir papéis em contas AWS de seis organizações sem relação com o projeto.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Segredo em saída pública de build | Ambiente do job impresso em página de resultados desde 2023 | Alta |
| Reuso de chave entre segredos | Mesma chave selava segredos de todo o ecossistema | Alta |
| Detecção por terceiro | Alerta partiu da turbopuffer, não do projeto | Média |

## O que fazer nesta semana
1. Varrer logs de CI, páginas de resultados e histórico do git atrás de credenciais e rotacionar o que aparecer — engenharia de plataforma.
2. Trocar tokens de longa duração por OIDC onde o fornecedor permitir — segurança de aplicações.
3. Sinal de que funcionou: existe um inventário de onde cada segredo do pipeline está guardado e de onde ele já apareceu.

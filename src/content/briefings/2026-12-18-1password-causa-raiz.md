---
title: "1Password: falso recrutador, token do GitHub e release sem revisão levaram a dados de clientes"
description: "Relatório de causa raiz mostra que a regra de revisão existia, mas o atacante marcou release sem passar por ela; código ficou 24 minutos no ar."
pubDate: 2026-12-18T17:05:00-03:00
sourceName: "1Password"
sourceUrl: "https://1password.com/blog/security-incident-root-cause-remediation-nov-2026"
cover: "https://covers.duarte.top/covers/20261218-1password-causa-raiz-1400.jpg"
tipo: incidente
pais: global
tags: ["incidente", "supply-chain", "github", "ci-cd", "engenharia-social"]
---

**Em uma linha:** a política de revisão estava escrita; o controle técnico que a garantia na hora da release, não.

## O que aconteceu
Em 17 de dezembro de 2026, a 1Password publicou o relatório de causa raiz e remediação do incidente divulgado em 25 de novembro. Segundo a empresa, em 14 de novembro um desenvolvedor contatado por um falso recrutador fez um desafio de programação ao vivo no computador pessoal. Entre 14 e 17 de novembro, o atacante usou uma conexão SSH para passar ao dispositivo Linux corporativo do desenvolvedor e roubou um token OAuth da CLI do GitHub. Em 17 de novembro, baixou repositórios privados. Em 19 de novembro, marcou para release um código sem revisão em pull request; o pipeline o publicou, e o serviço baixou um subconjunto de linhas de duas tabelas de banco de dados no ambiente hospedado nos EUA. O rollback veio 24 minutos depois de a versão maliciosa entrar no ar. Workflows no ramo não revisado também acessaram segredos do repositório, depois girados.

A 1Password concluiu que os cofres criptografados não foram levados e não divulgou o número de clientes afetados. Entre as medidas: bloqueio técnico de acesso remoto de entrada a dispositivos corporativos, Linux só com a pilha completa de segurança, criação de tags de release restrita a automação aprovada, credenciais de publicação por job e códigos de recuperação com 10 caracteres alfanuméricos.

## Por que importa
O caminho até os dados de clientes começou num computador pessoal e passou por uma regra de revisão que não cobria a marcação de release. Políticas de acesso a dados têm a mesma fragilidade: sem registro de qual identidade leu quais tabelas, a empresa só descobre o alcance depois, reconstruindo.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Engenharia social com falso recrutador | Relatório de causa raiz da 1Password | Alta |
| Token do GitHub em dispositivo sem a pilha completa de segurança | Relatório de causa raiz da 1Password | Alta |
| Release sem revisão com acesso a dados de produção | Código no ar por 24 minutos e exportação de linhas de duas tabelas | Alta |

## O que fazer nesta semana
1. Verificar se a criação de tags e releases exige a mesma aprovação do merge — dono: engenharia de plataforma.
2. Registrar e alertar leituras em massa de tabelas com dados pessoais por identidades de pipeline — dono: segurança de dados.
3. Sinal de que funcionou: um teste de exportação por um job não aprovado gera alerta com tabelas e campos em minutos.

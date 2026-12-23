---
title: "W3C: invasor entra pelo validador de HTML e circula 32 horas pela rede interna"
description: "Uma falha em um serviço público de validação abriu caminho até hashes de senhas, e-mails e bancos internos da organização que define os padrões da web."
pubDate: 2026-12-23T17:02:39-03:00
sourceName: "W3C"
sourceUrl: "https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/"
cover: "https://covers.duarte.top/covers/20261222-w3c-validador-html-invasao-1727.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "credenciais", "movimentacao-lateral", "w3c"]
---

**Em uma linha:** um serviço público de baixo perfil, com credenciais de longo alcance por perto, foi suficiente para expor senhas, e-mails e bancos internos do W3C.

## O que aconteceu

Em 19 de dezembro de 2026, um invasor explorou uma falha no Nu HTML Checker, o software de código aberto por trás do validador de HTML do W3C, e executou comandos nos servidores que hospedam o serviço. Nas cerca de 32 horas seguintes, avançou para outros sistemas internos com chaves SSH e senhas que encontrou, inclusive credenciais usadas pelos sistemas de configuração e de backup.

A invasão foi descoberta em 20 de dezembro, a partir de um alerta sobre um token de acesso que o W3C não havia criado. A última atividade observada do invasor foi às 16h40 UTC daquele dia.

O W3C trata como exposto tudo o que o invasor podia ler:

- credenciais das contas do W3C, armazenadas como hashes;
- bancos de dados internos, com registros de membros e participantes;
- caixas de e-mail de parte da equipe e do conselho;
- documentos internos e chamados de suporte;
- código-fonte, configurações e credenciais de comunicação entre servidores.

Todas as senhas de contas foram redefinidas. A organização afirma que não há evidência de uso indevido dos dados até o momento e que verificou que as especificações e os documentos publicados não foram alterados. As buscas do invasor por termos financeiros nos e-mails sugerem motivação financeira. O número de contas afetadas não foi informado, e a investigação continua.

A falha (GHSA-h42g-x9f9-rgvr) tem CVSS 9,8, não exige login e foi corrigida na versão 26.12.22. O aviso publicado no GitHub não traz número de CVE.

## Por que importa

O validador é um serviço público de apoio, mas a partir dele o invasor encontrou credenciais que levavam a outros sistemas. O próprio W3C atribui o avanço a um serviço público que alcançava uma parte grande demais da rede interna e a credenciais antigas com acesso amplo.

Há também um risco para quem usa a ferramenta: o Nu HTML Checker pode ser instalado por qualquer organização. O aviso recomenda tratar instâncias públicas como possivelmente comprometidas.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Execução remota de comandos sem login no Nu HTML Checker | Aviso GHSA-h42g-x9f9-rgvr, CVSS 9,8 | Crítica |
| Movimentação lateral com chaves SSH e senhas encontradas | Relatório do W3C | Alta |
| Ataque offline aos hashes e reuso de senhas | W3C alerta que os hashes podem ser atacados offline | Alta |
| Phishing com trechos de conversas reais | W3C recomenda atenção a mensagens que citem conversas verdadeiras | Média |

## O que fazer nesta semana

1. Localizar instâncias do Nu HTML Checker (`vnu.jar`, `vnu.war`, imagem Docker), atualizar para a versão 26.12.22 e trocar as credenciais que o usuário do serviço podia ler — AppSec e Infraestrutura.
2. Trocar a senha da conta do W3C e a de qualquer outro serviço em que ela tenha sido reutilizada — Identidade e equipes de desenvolvimento.
3. Listar as credenciais presentes em servidores expostos à internet e os dados que cada uma alcança, começando por backup e gestão de configuração — Segurança e Dados.
4. Sinal de que funcionou: nenhuma credencial encontrada em servidor público dá acesso a backup, configuração ou bancos internos.

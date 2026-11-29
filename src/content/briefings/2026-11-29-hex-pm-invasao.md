---
title: "Hex: 13 minutos de invasão e nenhum registro do que foi lido"
description: "O registro de pacotes de Elixir e Erlang bloqueou o ataque em 17 minutos, mas não consegue dizer quais dados saíram."
pubDate: 2026-11-29T17:02:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/hex-package-manager-warns-of-potential-data-breach/"
cover: "https://covers.duarte.top/covers/20261128-hex-pm-invasao-1246.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "cve", "registro-de-pacotes", "logs"]
---

**Em uma linha:** detectar em minutos não basta quando as leituras do banco não deixam rastro.

## O que aconteceu
Em 23 de novembro de 2026, um atacante explorou uma falha de desserialização sem autenticação no hex.pm (CVE-2026-129514, CVSS 10), que permitia executar comandos por um corpo de requisição em formato Erlang adulterado. Entre 18h16 e 18h29 UTC foram 69 requisições maliciosas contra seis servidores web. Às 18h30 os servidores foram substituídos por versões corrigidas e às 18h33 uma regra de firewall bloqueou o tráfego. O Hex diz não ter achado alteração de pacotes, mudança no banco nem acesso persistente.

## Por que importa
O Hex não descarta que o banco tenha sido lido: e-mails, hashes de senhas e de chaves de API, sessões, segredos de 2FA e logs de auditoria. Leituras do banco e da documentação privada não eram registradas, e leituras feitas de um servidor comprometido parecem legítimas. Todas as credenciais de servidor foram trocadas, todos os usuários foram desconectados e a recomendação é trocar senha e redefinir o 2FA. Falhas da mesma classe foram corrigidas no Ash Framework (CVE-2026-124283), no db_connection (CVE-2026-133555) e no flop (CVE-2026-130411).

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
|---|---|---|
| RCE sem autenticação no hex.pm | CVE-2026-129514, CVSS 10 | Crítica |
| Leitura de segredos e hashes | Não descartada pelo Hex | Alta |
| Pacotes adulterados | Sem evidência, segundo o Hex | Baixa |
| Phishing com e-mails expostos | Alerta do próprio Hex | Média |

## O que fazer nesta semana
1. Trocar senhas e 2FA de contas no hex.pm e rotacionar chaves de API usadas em CI — engenharia de plataforma.
2. Buscar pacotes apenas em repo.hex.pm e atualizar Ash, db_connection e flop — times de desenvolvimento Elixir.
3. Sinal de que funcionou: as bases críticas da empresa registram quem leu quais dados, e não só quem os alterou.

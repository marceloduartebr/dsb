---
title: "Trend Micro confirma vazamento de dados do portal de parceiros após ataque com o NemesIIS"
description: "Um servidor IIS expôs nomes, e-mails e senhas de clientes; a empresa não diz quantos nem como as senhas eram guardadas."
pubDate: 2026-12-19T08:50:00-03:00
sourceName: "Cybersecurity News"
sourceUrl: "https://cybersecuritynews.com/trend-micro-data-breach/"
cover: "https://covers.duarte.top/covers/20261215-trend-micro-vazamento-1716.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "nemesiis", "credenciais", "aspnet", "fornecedores"]
---

**Em uma linha:** a falha atingiu um único servidor, mas o aviso não diz quantas contas nem como as senhas estavam guardadas.

## O que aconteceu
Em 15 de dezembro de 2026, a Trend Micro divulgou, em aviso em japonês, que um ataque explorando o NemesIIS (CVE-2026-142748) expôs dados do portal de parceiros de parte dos seus clientes. A falha permite executar código sem login em servidores IIS com ASP.NET clássico no .NET Framework; a Microsoft lançou a correção em 8 de dezembro, no mesmo dia em que a falha se tornou pública, e confirma exploração ativa. Os dados vieram de um servidor e incluem nomes, nomes de empresas, e-mails, nomes de usuário e senhas de acesso ao portal. A empresa redefiniu todas as senhas afetadas, contatou os clientes individualmente, diz não ter confirmado logins indevidos e afirma que produtos, serviços e contratos não foram afetados. Ela identificou mais de 50 mil ativos no grupo potencialmente expostos aos métodos de ataque publicados e está notificando as autoridades.

## Por que importa
Se até um fornecedor de segurança teve um servidor legado explorado, a pergunta para os demais é quantos servidores com ASP.NET clássico ainda estão expostos. E o aviso deixa em aberto o que define o risco para o cliente: o número de contas e o formato de armazenamento das senhas. Quem reaproveitou a senha do portal em outro sistema precisa trocá-la lá também, e nomes e empresas expostos tornam mais críveis e-mails falsos de redefinição de senha.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| RCE sem login no ASP.NET clássico (CVE-2026-142748) | Aviso da Trend Micro e orientação da Microsoft sobre exploração ativa | Crítica |
| Reuso de senhas do portal (credential stuffing) | Trend Micro pede troca da senha onde ela foi reaproveitada | Alta |
| Phishing com nome e empresa reais | Alerta da Trend Micro sobre e-mails falsos | Média |

## O que fazer nesta semana
1. Confirmar que todos os servidores com ASP.NET clássico têm a atualização do .NET Framework de 8 de dezembro, não só a do IIS de 10 de dezembro, e procurar sinais de invasão anterior ao patch — dono: infraestrutura.
2. Mapear quais portais de parceiros guardam senhas e em que formato, e quais contas de funcionários usam a mesma credencial em outros sistemas — dono: segurança e IAM.
3. Sinal de que funcionou: inventário de servidores IIS/ASP.NET com versão do patch e lista de portais com tipo de armazenamento de senha, sem item em branco.

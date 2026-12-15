---
title: "RadNet soma três incidentes em três meses e ainda não sabe quais dados de pacientes saíram"
description: "Software legado, servidor de terceiro e nuvem foram atingidos em sequência; o 8-K não confirma nem descarta roubo de dados."
pubDate: 2026-12-15T17:01:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/medical-imaging-giant-radnet-discloses-multiple-cybersecurity-incidents/"
cover: "https://covers.duarte.top/covers/20261214-radnet-incidentes-1727.jpg"
tipo: incidente
pais: us
tags: ["incidente", "saude", "sec", "terceiros"]
---

**Em uma linha:** quando o dado de saúde passa por software legado, terceiros e nuvem, cada incidente novo reabre a mesma pergunta sem resposta.

## O que aconteceu
Segundo a SecurityWeek (14/12/2026), a RadNet, rede de diagnóstico por imagem com mais de 400 centros em 11 estados dos EUA, relatou à SEC em um formulário 8-K três incidentes, um em cada um dos últimos três meses. Em outubro, atacantes exploraram uma vulnerabilidade em versões antigas do eRAD e acessaram dados de um cliente da DeepHealth, unidade digital do grupo. Em novembro, um servidor de terceiro usado para transferir dados ao eRAD instalado localmente foi envolvido; os serviços foram migrados e credenciais potencialmente expostas foram desativadas. Em dezembro, o ambiente de nuvem da DeepHealth foi atingido, e a resposta afetou clientes e atendimentos em clínicas da RadNet. Até 11 de dezembro, a empresa ainda restaurava serviços e investigava se informações de clientes ou pacientes foram comprometidas. O registro não identifica os atacantes nem quantifica pacientes afetados.

## Por que importa
Dados de imagem e laudos médicos não podem ser trocados como uma senha. Três vetores distintos em três meses indicam que o mesmo conjunto de dados circula por superfícies muito diferentes, e que a resposta foi feita sistema a sistema, sem uma visão do dado em si.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Falha em software legado (eRAD) | 8-K: acesso a dados de um cliente da DeepHealth | Alta |
| Servidor de terceiro para transferência de dados | 8-K: credenciais desativadas, possível exposição | Alta |
| Ambiente de nuvem da DeepHealth | 8-K: atendimento interrompido, investigação em curso | Alta |

## O que fazer nesta semana
1. Listar todas as versões antigas de software clínico ainda em uso e os dados que elas acessam — dono: TI clínica.
2. Revisar quais servidores de terceiros recebem ou transferem dados de pacientes e com quais credenciais — dono: gestão de fornecedores e segurança.
3. Sinal de que funcionou: para cada sistema comprometido em um simulado, a equipe aponta em horas quais pacientes e tipos de dado estavam expostos.

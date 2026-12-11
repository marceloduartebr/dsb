---
title: "Einstein confirma segundo ataque em dois meses, agora com dados fora do prontuário"
description: "Receitas, pedidos de exame e dados autodeclarados saíram de arquivos de apoio, e o hospital ainda não sabe o volume."
pubDate: 2026-12-11T08:32:00-03:00
sourceName: "ANTI/HYPE"
sourceUrl: "https://antihype.com.br/c/seguranca/einstein-segundo-ataque-hacker-dados-pacientes/"
cover: "https://covers.duarte.top/covers/20261210-einstein-segundo-ataque-0801.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "saude", "extorsao", "lgpd", "brasil"]
---

**Em uma linha:** o prontuário pode estar intacto e, mesmo assim, o dado de saúde ter saído por documentos de apoio que ninguém inventariou.

## O que aconteceu
Em 9 de dezembro de 2026, o Hospital Israelita Albert Einstein, de São Paulo, confirmou em nota que a apuração com peritos independentes constatou acesso e obtenção não autorizados de arquivos de parte da sua base de dados. A equipe de segurança soube do caso em 2 de dezembro, por uma mensagem de extorsão publicada por um grupo criminoso.

Segundo a nota, os arquivos incluem nome, CPF, e-mail, telefone e data de nascimento; documentos de atendimento, pedidos de exame e receitas; e dados de processos seletivos e de inscrições em cursos. Parte dos documentos trazia gênero, etnia e religião autodeclarados. O hospital afirma que não identificou acesso ao prontuário eletrônico nem aos resultados de exames, que o atendimento não foi afetado e que comunicou a ANPD e a Polícia Federal. Os atingidos identificados recebem aviso individual por e-mail.

O grupo WhiteArmor alega ter 164 GB e cerca de 225 mil registros com CPF e pede o equivalente a US$ 12 milhões em bitcoin. O hospital não confirmou volume nem comentou resgate. Em 8 de outubro, o Einstein havia confirmado outro acesso indevido à base de pacientes, ligado a uma operação da PF em Joinville (SC); não se sabe se os dois casos estão relacionados.

## Por que importa
Dado de saúde é dado sensível pela LGPD, e religião e etnia também. Nenhum deles pode ser trocado depois do vazamento. O caso mostra que a proteção do sistema principal não basta quando cópias do mesmo dado vivem em documentos, anexos e sistemas de apoio.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Extração de arquivos de apoio (atendimento, exames, receitas) | Nota do hospital de 9/12 | Alta |
| Dados sensíveis autodeclarados (religião, etnia, gênero) | Nota do hospital | Alta |
| Extorsão e possível publicação | Alegação do WhiteArmor, não confirmada | Alta |
| Golpes em nome do hospital com dados reais | Alerta do próprio hospital | Média |

## O que fazer nesta semana
1. Mapear onde documentos com dado de saúde ou dado sensível existem fora do sistema oficial (pastas, e-mail, digitalização) — dono: DPO com TI.
2. Preparar a notificação por titular com base no que estava em cada arquivo, não por estimativa — dono: jurídico e privacidade.
3. Sinal de que funcionou: conseguir responder, em horas, quais titulares tinham dados em um conjunto de arquivos específico.

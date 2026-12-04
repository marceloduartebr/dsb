---
title: "Phishing por código de dispositivo planta aparelhos falsos em 305 tenants do Entra ID"
description: "Campanha de novembro registrou 468 dispositivos intrusos e obteve tokens que sobrevivem à troca de senha, com foco em OneDrive, SharePoint e Exchange."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/device-code-phishing-campaign-plants-rogue-devices-in-305-entra-tenants/"
cover: "https://covers.duarte.top/covers/20261204-entra-device-code-phishing-0727.jpg"
tipo: noticia
pais: global
tags: ["phishing", "microsoft-365", "identidade", "entra-id"]
---

**Em uma linha:** o MFA funcionou, o atacante entrou mesmo assim, e o acesso continua depois do reset de senha.

## O que aconteceu
A Huntress, empresa de detecção e resposta gerenciadas, identificou uma campanha de phishing por código de dispositivo (device code) ativa durante todo o mês de novembro de 2026, segundo reportagem do BleepingComputer de 3 de dezembro. A vítima é levada a digitar, na página legítima de autenticação da Microsoft, um código gerado pelo atacante. Com os tokens de acesso e de atualização obtidos, o invasor registra um dispositivo próprio no Entra ID e recebe um Primary Refresh Token (PRT), que garante login único persistente.

Os números: 468 registros de dispositivos, 326 identidades e 305 organizações. Nas duas primeiras semanas do mês, foram 276 dispositivos em 168 organizações, em dias úteis. Os aparelhos usam o prefixo "MH-" seguido de 16 caracteres hexadecimais e informam o build 10.0.19041.928 do Windows, padrão do kit ROADtools, o que leva a Huntress a suspeitar do uso dessa ferramenta. Alguns nomes de dispositivo se repetiram em até 24 organizações sem relação entre si e ficaram ativos por até 10 dias. As organizações afetadas não foram nomeadas.

## Por que importa
Segundo a Huntress, o objetivo aparente é o roubo de dados do OneDrive, do SharePoint e do Exchange. O PRT sobrevive à troca de senha: sem apagar o dispositivo intruso do Entra ID, o reset da credencial não encerra o acesso. A técnica é associada a operações de phishing como serviço como Tycoon2FA, Greatness e Kali365, o que indica que não depende de um grupo sofisticado.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Código de dispositivo digitado na página legítima da Microsoft | 326 identidades em 305 organizações (Huntress) | Alta |
| Dispositivo intruso registrado no Entra ID com PRT | 468 registros; aparelhos ativos por até 10 dias | Alta |
| Acesso a arquivos e e-mail do Microsoft 365 | Objetivo aparente: OneDrive, SharePoint e Exchange | Alta |

## O que fazer nesta semana
1. Listar os dispositivos registrados no Entra ID em novembro e dezembro, procurar o prefixo "MH-" e o build 10.0.19041.928, e apagar os intrusos antes de resetar credenciais — dono: time de identidade.
2. Bloquear a autenticação por código de dispositivo via Acesso Condicional onde ela não for necessária e mapear quais pastas e caixas as contas afetadas alcançavam — dono: CISO com o time de dados.
3. Sinal de que funcionou: nenhum novo registro de dispositivo sem dono conhecido e um inventário dos dados acessíveis por cada conta comprometida.

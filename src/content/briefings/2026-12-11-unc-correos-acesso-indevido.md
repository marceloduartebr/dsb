---
title: "UNC: cerca de 1.500 e-mails institucionais invadidos, e quem percebeu foi uma aluna"
description: "Estudante da UTN é imputado por acessar contas de alunas da UNC; os registros mostravam milhares de tentativas, mas ninguém olhava."
pubDate: 2026-12-11T12:35:00-03:00
sourceName: "Perfil Córdoba"
sourceUrl: "https://www.perfil.com/cordoba/estudiante-de-la-utn-es-investigado-por-un-hackeo-masivo-de-correos-electronicos-de-la-unc-aIvXn1Y2SXDp"
cover: "https://covers.duarte.top/covers/20261210-unc-correos-acesso-indevido-1744.jpg"
tipo: incidente
pais: ar
tags: ["acesso-indevido", "identidade", "argentina", "universidade"]
---

**Em uma linha:** os registros de acesso mostravam milhares de tentativas contra contas da UNC, mas o alarme foi uma denúncia individual.

## O que aconteceu
Segundo o Perfil Córdoba (7 e 8/12/2026), a Fiscalía de Cibercrimen de Córdoba (fiscal Franco Pilnik) imputou um estudante de 22 anos de Engenharia de Sistemas da UTN, Faculdade Regional Córdoba, por interceptação de telecomunicações, acesso indevido a sistema informático e dano informático. Foram detectadas cerca de 1.500 intromissões em contas institucionais @mi.unc.edu.ar e tentativas contra outras 12 mil; 98% das pessoas afetadas seriam mulheres. Os acessos alcançaram arquivos pessoais no Google Drive e houve download de imagens. O estudante está detido desde 15 de outubro; a defesa pediu o fim da prisão.

## Por que importa
A UNC afirma que seus sistemas centrais e o sistema Guaraní não foram comprometidos: as senhas dos usuários foram quebradas. O caso só veio à tona porque uma aluna desconfiou de acesso à própria conta e denunciou. Ao revisar os registros dessa conta, a Prosecretaría de Informática encontrou milhares de tentativas contra outras contas a partir da mesma origem.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Senhas fracas ou reutilizadas em e-mail institucional | ~1.500 contas acessadas, 12 mil tentadas | Alta |
| Detecção dependente de denúncia do usuário | Caso começou por uma denúncia individual | Alta |
| Dados pessoais em nuvem ligados à conta | Acesso a arquivos no Google Drive e download de imagens | Alta |

## O que fazer nesta semana
1. Ativar alerta para volume anormal de falhas de login por origem nas contas corporativas — dono: time de identidade.
2. Exigir MFA nas contas que dão acesso a drive e recuperação de senha — dono: TI.
3. Sinal de que funcionou: uma rajada de tentativas gera alerta antes de qualquer reclamação de usuário.

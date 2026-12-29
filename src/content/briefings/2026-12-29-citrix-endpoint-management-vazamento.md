---
title: "Citrix confirma roubo de dados na nuvem do Endpoint Management e pede troca geral de credenciais"
description: "Invasor usou uma falha listada pela CISA 36 dias antes e copiou dados, tokens e certificados de clientes do serviço que administra dispositivos corporativos."
pubDate: 2026-12-29T17:04:32-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html"
cover: "https://covers.duarte.top/covers/20261229-citrix-endpoint-management-vazamento-0802.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "credenciais", "terceiros", "citrix"]
---

**Em uma linha:** a Citrix corrigiu o próprio serviço, mas os segredos que cada cliente guardou nele precisam ser trocados pelo cliente.

## O que aconteceu

A Citrix informou em 28 de dezembro de 2026 que um invasor acessou, no dia 24, o ambiente de produção do Citrix Endpoint Management (CEM) em nuvem e copiou dados de clientes. O CEM, antes chamado XenMobile, administra dispositivos móveis e computadores corporativos.

A entrada foi a CVE-2026-90436, no Apache Axis 1.4, componente fora de suporte. A falha foi divulgada em 6 de novembro e entrou no catálogo KEV da CISA em 18 de novembro, com nota 9,8 atribuída pela agência. A partir de um servidor, o invasor alcançou credenciais de serviço, bancos de dados de clientes e backups.

Conforme o cliente, os dados podem incluir nomes de usuário, e-mails, celulares, detalhes do dispositivo com histórico de localização, configurações de diretório e de gateway, além de credenciais, tokens, certificados e chaves. A empresa diz ter revogado o acesso, reconstruído o ambiente em novos servidores e avisado diretamente os clientes afetados. Não informa quantos são nem quem foi o autor, e afirma não ter evidência de acesso a outros produtos.

O XenMobile Server, instalado no ambiente do cliente, não fez parte do roubo de dados. A mesma falha, porém, já foi explorada em servidores sem correção, e a Citrix publicou atualizações para ele.

## Por que importa

O serviço guarda segredos que abrem outros sistemas: contas do Active Directory e do Microsoft Entra ID, senhas de Wi-Fi e VPN, certificados e tokens de gestão de aparelhos Apple. Por isso a recomendação de troca vale para todos os clientes da nuvem, e a Citrix trata como expostos até os valores cifrados dos clientes afetados.

Há também o lado de privacidade. Celular e histórico de localização de funcionários são dados pessoais, e a empresa orienta cada cliente a verificar se tem dever de notificação.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Componente fora de suporte (CVE-2026-90436) | Confirmado pela Citrix; no KEV desde 18/11 | Crítica |
| Segredos de clientes armazenados no serviço | Citrix trata todos como expostos nos clientes afetados | Alta |
| Dados pessoais e localização de dispositivos | Podem estar incluídos, conforme o cliente | Alta |
| XenMobile Server sem correção | Exploração observada, segundo a Citrix | Crítica |

## O que fazer nesta semana

1. Trocar chaves de API, tokens, certificados e senhas configurados no CEM, começando pela conta de serviço que lê o diretório — identidade.
2. Atualizar o XenMobile Server para as versões com o hotfix (10.15 Rolling Patch 15 Hotfix ou 10.16 Rolling Patch 10 Hotfix, ou posteriores) — infraestrutura.
3. Revisar dispositivos e contas cadastrados pelo serviço desde 24 de dezembro — operações de segurança.
4. Mapear quais dados pessoais estavam no CEM e avaliar o dever de notificar — privacidade.
5. Sinal de que funcionou: lista de segredos com data de troca e nenhum login com a credencial antiga.

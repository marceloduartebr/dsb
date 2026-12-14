---
title: "GitHub: invasão de maio copiou 4.300 repositórios e dados de clientes corporativos"
description: "Sete meses depois, revisão forense amplia o alcance e o GitHub avisa clientes cujos dados estavam em repositórios internos copiados."
pubDate: 2026-12-14T08:35:00-03:00
sourceName: "GitHub Blog"
sourceUrl: "https://blog.github.com/security/update-on-the-may-2026-github-security-incident"
cover: "https://covers.duarte.top/covers/20261211-github-invasao-repositorios-1732.jpg"
tipo: incidente
pais: global
tags: ["cadeia-de-suprimentos", "github", "extensao", "vazamento"]
---

**Em uma linha:** a detecção levou minutos; saber quais dados de clientes estavam nos repositórios copiados levou quase sete meses.

## O que aconteceu
Em 18 de maio de 2026, uma versão maliciosa (v18.95.0) da extensão Nx Console para VS Code foi publicada no Visual Studio Marketplace, dentro de um ataque mais amplo ao ecossistema Nx. Ela se atualizou automaticamente na máquina de um funcionário do GitHub e roubou o token OAuth do GitHub CLI. Com ele, o invasor rodou workflows que imprimiam segredos em 11 repositórios internos e baixou em massa repositórios privados entre 16h48 e 17h47 UTC. A detecção automática disparou às 16h45 UTC e o incidente foi dado como contido em 23 de maio.

Na atualização de 10 de dezembro, assinada pela CISO Alexis Wales, o GitHub elevou o total de repositórios internos copiados de cerca de 3.800 para cerca de 4.300. Uma empresa externa revisou o conteúdo e encontrou informações fornecidas por clientes, em geral operacionais e administrativas, em alguns casos com nomes e contatos comerciais. Os clientes corporativos afetados foram avisados diretamente no mesmo dia. Um repositório copiado continha a chave privada que assina pacotes de atualização do GitHub Enterprise Server, trocada fora do ciclo normal. O GitHub diz não ter evidência de acesso a ambientes, organizações ou repositórios de clientes.

## Por que importa
Repositórios internos acumulam dados que não deveriam estar ali: planilhas de clientes, dumps de suporte, chaves. Quando eles são copiados, a pergunta "quais dados de quem?" só tem resposta se alguém já souber o que cada repositório guarda. A própria empresa lembra que extensões de editor rodam com o mesmo acesso do desenvolvedor.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Extensão de editor maliciosa com autoatualização | Nx Console v18.95.0, segundo o GitHub | Alta |
| Token de CLI com acesso amplo a repositórios internos | Token OAuth roubado usado em workflows e download em massa | Alta |
| Dados de clientes fora de sistemas de dados | Revisão externa achou informações de clientes em repositórios | Média |
| Chave de assinatura em repositório | Chave do GHES trocada fora do ciclo | Alta |

## O que fazer nesta semana
1. Verificar se a Nx Console v18.95.0 foi instalada em alguma máquina e trocar as credenciais dessas máquinas — dono: engenharia e segurança.
2. Varrer repositórios internos atrás de dados pessoais de clientes e segredos, e mover o que achar — dono: segurança de dados.
3. Sinal de que funcionou: responder em horas, não em meses, quais dados de clientes existem em cada repositório.

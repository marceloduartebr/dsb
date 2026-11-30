---
title: "NFS2ROOT: falha de 12 anos no nfsd do Linux dá root remoto"
description: "CVSS 9.8 sem autenticação no servidor NFS do kernel, presente desde o Linux 3.16."
pubDate: 2026-11-30T08:32:00-03:00
sourceName: "DUPIN Noticias"
sourceUrl: "https://noticias.dupin.com.ar/2026/11/nfs2root-falla-critica-en-el-servidor-nfs-de-linux-permite-acceso-root-remoto"
cover: "https://covers.duarte.top/covers/20261129-nfs2root-linux-vulnerabilidade-1909.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "linux", "nfs", "cve", "patch"]
---

**Em uma linha:** um servidor NFS esquecido pode ser a porta de entrada root para os compartilhamentos mais sensíveis.

## O que aconteceu
A CVE-2026-99362 (NFS2ROOT), publicada em 19 de novembro de 2026, é um estouro de heap no nfsd, o servidor NFS do kernel Linux. Antes da autenticação, um cliente pode reduzir a zero o cache de respostas do NFSv4.1/4.2 e forçar o kernel a escrever além do buffer, chegando à execução como root. O NVD registra CVSS 3.1 de 9.8 (fonte secundária). Segundo a DUPIN Noticias, a falha existe desde o Linux 3.16 (2014), foi descoberta por Jérémy Jean, da ANSSI, e a exploração exige nfsd ativo, NFSv4.1 ou 4.2 habilitado e acesso à porta TCP 2049. Não consta no KEV da CISA até 29 de novembro.

## Por que importa
NFS roda em appliances de storage e servidores de arquivos com ciclos de atualização lentos, justamente onde ficam compartilhamentos com dados sensíveis.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
|---|---|---|
| Estouro de heap pré-autenticação no nfsd | NVD, CVSS 9.8 | Crítica |
| Appliances de storage com kernel antigo | Falha presente desde 3.16 | Alta |
| Exploração ativa | Não listada no KEV | Média |

## O que fazer nesta semana
1. Inventariar servidores e appliances com nfsd e NFSv4.1/4.2 ativos — infraestrutura.
2. Aplicar o kernel corrigido ou bloquear a porta 2049 fora das redes confiáveis — operações.
3. Sinal de que funcionou: nenhum nfsd vulnerável alcançável a partir de redes de usuário.

---
title: "Escócia: autoridade de saúde é multada após vazamento de 474 mil pessoas com senhas de cinco caracteres"
description: "Regulador britânico multa a NHS Dumfries and Galloway em £102.900; backup tinha pacientes desde 2004, inclusive 78.913 falecidos."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/nhs-cyberattack-scotland-ransomware"
cover: "https://covers.duarte.top/covers/20261216-nhs-dumfries-galloway-multa-1302.jpg"
tipo: noticia
pais: eu
tags: ["multa", "saude", "ransomware", "reino-unido", "gdpr"]
---

**Em uma linha:** a multa é pequena; o problema é que um backup com duas décadas de pacientes estava a uma senha de cinco caracteres de distância.

## O que aconteceu
O regulador britânico de proteção de dados (Information Commission, antiga ICO) anunciou em 16 de dezembro de 2026 uma multa de £102.900 à NHS Dumfries and Galloway, autoridade de saúde da Escócia, pelo ataque do grupo INC Ransom em 2024. O valor inicial de £490.000 foi reduzido por cooperação, pela proteção ao orçamento público e por acordo antecipado; a multa já foi paga.

Segundo o The Record, o invasor entrou em fevereiro de 2024 pela VPN com credenciais válidas de uma conta que não deveria ter acesso remoto. A National Crime Agency avisou a instituição dois dias depois. Em 14 de março houve uma segunda invasão, com cópia da base do Active Directory. Foram cerca de 4,7 TB e mais de 8,7 milhões de arquivos; 7,1 milhões foram publicados depois da recusa ao resgate.

Ao menos 474.741 pessoas foram afetadas, incluindo um backup com até 459.254 pacientes registrados desde 2004 ou 2005 (78.913 já falecidos), cerca de 12.487 funcionários e candidatos e registros de saúde ocupacional de 24 organizações externas. Entre os dados estão prontuários de saúde mental de crianças, testes genéticos, informações de saúde sexual e cópias de passaportes.

## Por que importa
O regulador listou falhas básicas: senhas de cinco caracteres sem bloqueio das mais comuns, MFA ausente no acesso remoto e nas contas de administrador, contas com acesso excessivo e nenhum monitoramento capaz de detectar exfiltração em grande volume. Auditores tinham alertado duas vezes antes do ataque. A instituição primeiro disse que a maior parte dos pacientes provavelmente não fora afetada; em junho de 2024 passou a orientar todas as residências da região a supor que seus dados foram copiados.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Credencial válida em VPN sem MFA | Conta sem necessidade de acesso remoto usada na entrada | Alta |
| Retenção excessiva | Backup com pacientes desde 2004, inclusive falecidos | Alta |
| Dados sensíveis e imutáveis | Saúde mental de crianças, testes genéticos | Crítica |
| Detecção | Mais de sete dias sem detecção; ferramenta comprada e não instalada | Alta |

## O que fazer nesta semana
1. Listar contas com acesso remoto e remover as que não precisam dele; exigir MFA nas restantes e em todo administrador — dono: IAM.
2. Inventariar backups e cópias antigas com dados pessoais sensíveis, com contagem de titulares e prazo de retenção — dono: DPO com a equipe de dados.
3. Sinal de que funcionou: a empresa consegue dizer, sem investigação forense, quantas pessoas e que categorias de dado estão em cada repositório crítico.

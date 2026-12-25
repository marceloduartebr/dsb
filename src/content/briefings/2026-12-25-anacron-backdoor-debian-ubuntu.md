---
title: "Backdoor no anacron ficou um ano no Debian e chegou ao Ubuntu 26.10"
description: "Google encontrou código oculto que executa como root um arquivo de 4 KB; versões estáveis do Debian e LTS do Ubuntu não são afetadas."
pubDate: 2026-12-25T08:32:25-03:00
sourceName: "Google Security (oss-security)"
sourceUrl: "https://www.openwall.com/lists/oss-security/2026/12/24/12"
cover: "https://covers.duarte.top/covers/20261225-anacron-backdoor-debian-ubuntu-0755.jpg"
tipo: vulnerabilidades
pais: global
tags: ["supply-chain", "linux", "backdoor", "open-source"]
---

**Em uma linha:** uma mudança apresentada como verificação de integridade escondia um caminho para executar código como root.

## O que aconteceu

O time de segurança do Google informou, em mensagem publicada na lista oss-security em 24 de dezembro de 2026, que encontrou um backdoor no anacron durante uma auditoria de pacotes do Debian. O anacron é um agendador que executa tarefas periódicas mesmo quando a máquina ficou desligada no horário previsto.

O código entrou em dezembro de 2025 e afeta as versões 2.3-46 a 2.3-53. Ele procura em `/tmp` um arquivo de exatamente 4 KB e compara seu hash com um valor escondido em uma mensagem de erro. Se coincidir, o conteúdo é executado como root. O conteúdo esperado é desconhecido; o Google presume que seja um estágio inicial para rodar mais código.

A falha recebeu a CVE-2026-159651, com CVSS 7,0 no registro da CVE. Situação por distribuição em 25 de dezembro:

- **Debian:** corrigido na 2.3-53.1. Debian 13 e 12 não são afetados.
- **Ubuntu 26.10:** afetado (2.3-50ubuntu1), com a correção 2.3-50ubuntu1.1 pendente. Ubuntu 26.04 LTS e anteriores não são afetados.
- **Kali:** o registro da CVE referencia o pacote 2.3-53, dentro da faixa afetada.

Não há relato público de exploração nem atribuição.

## Por que importa

A exploração exige, em geral, acesso local, e o conteúdo que aciona o código provavelmente só é conhecido por quem o escreveu. O risco imediato é menor que o de uma falha remota, mas quem já tiver um acesso limitado e o arquivo certo chega a root.

O caso lembra o do XZ Utils, em 2024: a alteração entrou por um canal confiável, com uma justificativa plausível, e ficou pública por cerca de um ano antes de ser notada.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Execução local como root | Demonstrada pelo Google em versão adaptada para teste | Alta |
| Exploração remota direta | Não descrita; exige criar arquivo em `/tmp` | Baixa |
| Uso em ataques reais | Sem relato público | Desconhecida |
| Ubuntu 26.10 sem correção publicada em 25/12 | Situação "pending" na página do Ubuntu | Média |

## O que fazer nesta semana

1. Listar máquinas com anacron entre 2.3-46 e 2.3-53, incluindo estações de desenvolvimento, imagens e Kali — infraestrutura.
2. Atualizar para a 2.3-53.1 no Debian; no Ubuntu 26.10, aplicar a correção quando sair e avaliar remover o pacote onde não é necessário — infraestrutura.
3. Procurar arquivos `/tmp/anacron-*` inesperados e preservar evidências antes de limpar; não encontrar nada não descarta uso anterior — resposta a incidentes.
4. Sinal de que funcionou: o inventário responde em minutos quais máquinas têm uma versão específica de um pacote.

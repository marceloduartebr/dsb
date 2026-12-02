---
title: "WP Rocket: falha CVSS 9,8 explorada sem login e update que não limpa o servidor"
description: "Campanhas automatizadas exploram desde 25 de novembro a CVE-2026-125812 no WP Rocket, e a correção não remove arquivos já plantados."
pubDate: 2026-12-02T08:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-wordpress-wp-rocket-flaw-to-breach-sites/"
cover: "https://covers.duarte.top/covers/20261130-wp-rocket-falha-explorada-1715.jpg"
tipo: vulnerabilidades
pais: global
tags: ["wordpress", "wp-rocket", "rce", "cve-2026-125812", "exploracao-ativa"]
---

**Em uma linha:** quem atualizar o WP Rocket só agora fecha a falha, mas pode continuar com código do invasor rodando no servidor.

## O que aconteceu
A CVE-2026-125812 afeta o WP Rocket, plugin de cache da WP Media usado em mais de 5,6 milhões de sites, em todas as versões anteriores à 3.24.2. Validação insuficiente em um endpoint público permite que um atacante sem autenticação grave e execute código PHP baixado de fonte externa. A exploração exige que a opção "LazyLoad for CSS background images" ou "Host Fonts Locally" esteja ativa; nenhuma das duas vem ligada por padrão. A WP Media publicou a correção em 19 de novembro de 2026. A Patchstack, que é a CNA da falha, atribui CVSS 9,8, nota que consta no registro do NVD, e a marca como explorada.

Segundo a Patchstack, as primeiras tentativas manuais começaram em 25 de novembro, às 15h27 UTC, e as campanhas automatizadas no dia seguinte. A plataforma da empresa bloqueou mais de 25 mil requisições maliciosas de vários atacantes, com cargas hospedadas em IPs diretos, nomes nip.io, túneis trycloudflare.com e, provavelmente, outros sites WordPress comprometidos. O número de sites invadidos não foi divulgado. Até 30 de novembro a falha não constava no catálogo KEV da CISA; o EPSS era de 1,3%.

## Por que importa
Site institucional costuma ficar fora do inventário de dados, mas recebe formulários de contato, inscrições em eventos, currículos e leads, muitas vezes guardados no banco do próprio WordPress ou enviados ao CRM por integração com chave de API. Execução remota de código nesse servidor dá acesso a esses registros e a essas credenciais. E como a atualização não remove arquivos plantados antes, quem só aplicou o patch pode continuar comprometido sem saber.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| RCE sem autenticação via endpoint público do WP Rocket < 3.24.2 | Advisory da Patchstack, CVSS 9,8 no NVD | Crítica |
| Exploração ativa em massa | Mais de 25 mil requisições bloqueadas pela Patchstack desde 26/11 | Alta |
| Persistência após o update | WP Media e Patchstack alertam que atualizar não remove arquivos já gravados | Alta |
| Dados de formulários e chaves de integração no servidor | Inferência a partir da função típica do site; não há vazamento confirmado | Média |

## O que fazer nesta semana
1. Atualizar o WP Rocket para 3.24.2 ou posterior em todos os sites; onde não der, desligar as duas opções afetadas e bloquear os IPs publicados pela Patchstack — dono: time de web/marketing com infraestrutura.
2. Revisar logs desde 25 de novembro em busca de requisições suspeitas ao endpoint e de conexões de saída incomuns, procurar arquivos PHP novos e trocar chaves de API e senhas de banco usadas pelo site — dono: segurança/SOC.
3. Sinal de que funcionou: inventário atualizado de quais dados pessoais cada site coleta, onde ficam guardados e para quais sistemas seguem, com retenção definida — dono: DPO com o time de web.

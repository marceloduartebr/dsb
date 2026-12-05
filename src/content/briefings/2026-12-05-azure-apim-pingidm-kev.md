---
title: "Azure API Management Classic e PingIDM: três falhas exploradas entram no KEV, e a correção da Microsoft não invalida segredos já expostos"
description: "CVE-2026-139934 permite operações administrativas sem login; trocar credenciais é parte da correção."
pubDate: 2026-12-05T08:35:00-03:00
sourceName: "CISA"
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261205-azure-apim-pingidm-kev-0803.jpg"
tipo: vulnerabilidades
pais: global
tags: ["kev", "cve", "apis", "identidade", "segredos"]
---

**Em uma linha:** aplicar a correção não basta quando a falha dava acesso a segredos; é preciso saber quais estavam lá e trocá-los.

## O que aconteceu
Em 4 de dezembro de 2026, a CISA adicionou ao catálogo KEV três vulnerabilidades com exploração ativa:

- **CVE-2026-139934**, Microsoft Azure API Management (autorização incorreta). Segundo a Atlabyte, nota CVSS 9,8: um atacante remoto sem autenticação envia requisições forjadas a instâncias da camada Classic e executa operações administrativas, inclusive gestão de segredos. As camadas v2 e Consumption não são afetadas. A Microsoft corrigiu o serviço em 19 de novembro e alertou que a correção não invalida credenciais expostas antes; recomenda trocar credenciais e segredos guardados no APIM e os segredos do Azure Key Vault referenciados por ele. A NSM, autoridade de segurança da Noruega, relatou uso da falha contra empresas de energia pouco mais de uma semana antes da inclusão no KEV.
- **CVE-2026-80325**, Ping Identity PingIDM (permissão incorreta para recurso crítico): usuário autenticado executa scripts arbitrários no servidor via validação de objetos de política. Nota 9,3 segundo a Atlabyte.
- **CVE-2026-80326**, Ping Identity PingIDM (preservação indevida de permissões): usuário de menor privilégio contorna controles de acesso por campo ao copiar objetos gerenciados. Nota 9,3 segundo a Atlabyte (outras fontes citam 8,8).

O prazo para agências civis federais dos EUA é 7 de dezembro de 2026. CISA e Ping Identity não publicaram indicadores de comprometimento.

## Por que importa
Gateways de API e plataformas de identidade concentram credenciais de sistemas de backend e de parceiros. Quando a falha expõe segredos, a superfície de risco continua aberta depois do patch até que cada credencial seja trocada.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Operações administrativas sem login no APIM Classic | KEV da CISA; relato da NSM sobre setor de energia | Crítica |
| Execução de scripts no PingIDM por usuário autenticado | KEV da CISA | Alta |
| Escalada por contorno de controle por campo no PingIDM | KEV da CISA | Alta |

## O que fazer nesta semana
1. Identificar instâncias APIM na camada Classic e listar todos os segredos, named values e referências ao Key Vault — dono: time de plataforma/cloud.
2. Trocar essas credenciais e revisar logs de operações administrativas desde antes de 19 de novembro; atualizar o PingIDM para a versão corrigida da Ping Identity — dono: segurança e IAM.
3. Sinal de que funcionou: cada segredo listado tem data de rotação posterior à correção e nenhum uso a partir de origem desconhecida.

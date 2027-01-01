---
title: "UI-TARS: servidores MCP do agente de IA da ByteDance aceitam comandos sem senha e já são atacados"
description: "Falha com CVSS 10 foi corrigida no GitHub em julho, mas os pacotes do npm só ganharam nova versão em 30 de dezembro."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "Cloud Security Alliance"
sourceUrl: "https://labs.cloudsecurityalliance.org/research/csa-research-note-ui-tars-mcp-server-cve-2026-81735-npm-unpa/"
cover: "https://covers.duarte.top/covers/20261231-ui-tars-mcp-vulnerabilidade-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["inteligencia-artificial", "mcp", "cve", "supply-chain", "shadow-ai"]
---

**Em uma linha:** a correção existia desde julho, mas não chegava a quem instalava o pacote, e o número da versão não denunciava o problema.

## O que aconteceu

A CVE-2026-81735 (CVSS 10) afeta servidores MCP distribuídos com o UI-TARS-desktop, projeto aberto de agente de IA da ByteDance. Em modo HTTP, a biblioteca `mcp-http-server` escutava em todas as interfaces de rede e não exigia autenticação. Quem alcançasse a porta podia executar comandos com os privilégios do usuário que iniciou o servidor.

Linha do tempo, segundo a Cloud Security Alliance (CSA) e o registro do npm:

- **24/06/2025:** o padrão de escuta muda de local para todas as interfaces; a ajuda do programa continua dizendo que é local.
- **01/07/2026:** a correção entra no GitHub, sem nova versão no npm.
- **27/08/2026:** a CVE é publicada.
- **09/11/2026:** o repositório é arquivado.
- **26/12/2026:** a VulnCheck inclui a falha em sua lista de vulnerabilidades exploradas, após tentativas contra seus servidores-isca.
- **30/12/2026:** o npm passa a listar `mcp-http-server` 1.2.5 e os servidores `@agent-infra` 1.2.30, com escuta padrão em 127.0.0.1.

A nota da CSA, também de 30 de dezembro, ainda descreve a correção como ausente do npm. As novas versões aparecem no registro na mesma data.

São afetadas as versões 1.2.0 a 1.2.4 do `mcp-http-server` e 1.2.0 a 1.2.29 dos servidores de comandos, arquivos e navegador. A CSA observa que a evidência de exploração vem de uma única fonte e que não há vítimas divulgadas. A falha não constava do catálogo KEV da CISA na versão de 29 de dezembro.

Uma segunda fraqueza, de DNS rebinding, foi relatada no código já corrigido: uma página web poderia enviar comandos a um servidor que escuta só na máquina local.

## Por que importa

Servidores MCP dão ao agente acesso a comandos, arquivos e navegador. Em uma máquina de desenvolvimento, isso costuma incluir código-fonte, chaves SSH e credenciais de nuvem.

O código corrigido e o pacote vulnerável tinham o mesmo número de versão, 1.2.4. O inventário baseado apenas em versão não separava um do outro.

A maioria dos clientes MCP usa o modo stdio, que não abre porta de rede e não é afetado por essa falha. O risco se concentra em quem iniciou os servidores em HTTP, e essa parcela não é conhecida.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Execução de comandos sem senha | CVE-2026-81735, CVSS 10; tentativas em servidores-isca | Crítica |
| Correção fora do canal de instalação | Julho no GitHub, 30/12 no npm | Alta |
| DNS rebinding | Relatado no código corrigido; sem CVE pública | Alta |
| Projeto arquivado | Repositório somente leitura desde 09/11 | Alta |

## O que fazer nesta semana

1. Procurar `mcp-http-server` e `@agent-infra/mcp-server-*` em máquinas, contêineres, CI e no cache do npx — Engenharia e Segurança.
2. Passar os servidores para stdio ou removê-los; a nova versão reduz a exposição, mas não acrescenta senha por padrão — Donos das ferramentas.
3. Tratar como comprometida a máquina cujo servidor ficou acessível pela rede e trocar chaves SSH, tokens e credenciais de nuvem — Resposta a incidentes.
4. Criar um inventário de agentes de IA e servidores MCP, com responsável e dados alcançados — Governança de IA.
5. Sinal de que funcionou: nenhuma porta de servidor MCP responde na rede sem autenticação.

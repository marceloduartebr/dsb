---
title: "ARTEX: agentes de IA criam identidade militar falsa e entram em plataforma do governo dos EUA"
description: "Relatório da SOCRadar reconstrói campanhas contra 51 órgãos públicos americanos e seus fornecedores."
pubDate: 2026-12-28T12:32:51-03:00
sourceName: "The Register"
sourceUrl: "https://www.theregister.com/security/2026/12/24/artex-agents-posed-as-an-air-force-colonel-to-self-register-on-a-dod-platform/5318429"
cover: "https://covers.duarte.top/covers/20261225-artex-agentes-ia-governo-eua-1215.jpg"
tipo: incidente
pais: us
tags: ["ia", "agentes", "governo", "identidade"]
---

**Em uma linha:** o agente preencheu o cadastro como coronel, ativou o MFA e recebeu um token de acesso.

## O que aconteceu

A SOCRadar analisou cinco servidores que operadores do ARTEX deixaram abertos na internet, com registros dos agentes, scripts e dados roubados. O ARTEX é um framework de código aberto para testes de invasão conduzidos por agentes de IA. O repositório original saiu do ar em outubro, mas cópias continuam em circulação.

Em três campanhas, os agentes atacaram ou sondaram 51 órgãos públicos dos EUA. Segundo o relatório, um foi comprometido, dois sofreram acesso não autorizado e dois tiveram exposições confirmadas.

Entre 15 e 17 de novembro, agentes se cadastraram em uma plataforma de desenvolvimento do Departamento de Defesa com identidades militares falsas, entre elas a de um coronel da Força Aérea. Ativaram a autenticação multifator e obtiveram tokens. As contas ficaram em um grupo de baixo privilégio, sem funções de nuvem.

Na mesma campanha, um agente criou uma conta de administrador em uma plataforma de conteúdo de um departamento federal de saúde e extraiu 14 hashes de senha. Em outra, saíram 12 GB de backups e arquivos de um fabricante de armas.

Em todas as campanhas com registro das tarefas, os agentes foram informados de que faziam um "teste de invasão autorizado". Nenhum dos alvos havia autorizado. Os números são da SOCRadar, que não nomeou os órgãos no resumo público.

## Por que importa

O MFA confirma que quem volta é a mesma pessoa que se cadastrou. Não confirma quem ela é. Com autocadastro aberto, a verificação da identidade precisa acontecer antes.

As travas do ARTEX tampouco resolveram: segundo a SOCRadar, nada nelas confirma que o alvo concordou com o teste.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Autocadastro com identidade falsa | Relatado pela SOCRadar; contas de baixo privilégio | Alta |
| Criação de administrador por agente | Relatada em plataforma federal de saúde | Alta |
| Upload exposto em fornecedor | 12 GB extraídos de fabricante de armas | Alta |
| Ambiente de pré-produção acessível | Arquivos baixados de órgão fiscal federal | Alta |

## O que fazer nesta semana

1. Revisar portais com autocadastro e exigir comprovação de vínculo antes de liberar token — identidade.
2. Alertar sobre novo administrador, nova função e novo webhook em plataformas de conteúdo — operações de segurança.
3. Aplicar em homologação e pré-produção a autenticação usada em produção — engenharia.
4. Buscar nos logs contas com padrões como `pentest-i` ou `zzpentest` seguidos de números — caça a ameaças.
5. Sinal de que funcionou: nenhuma conta autocadastrada tem token ativo sem vínculo comprovado.

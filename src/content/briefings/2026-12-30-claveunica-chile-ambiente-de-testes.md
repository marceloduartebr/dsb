---
title: "Chile: código da ClaveÚnica é levado de ambiente de testes do governo"
description: "Governo nega exposição de dados pessoais, mas precisou renovar credenciais e certificados de quatro plataformas do Estado."
pubDate: 2026-12-30T17:02:30-03:00
sourceName: "BioBioChile"
sourceUrl: "https://www.biobiochile.cl/noticias/nacional/chile/2026/12/29/gobierno-digital-informa-incidente-de-ciberseguridad-y-descarta-filtracion-de-datos-personales.shtml"
cover: "https://covers.duarte.top/covers/20261230-claveunica-chile-ambiente-de-testes-1417.jpg"
tipo: incidente
pais: cl
tags: ["chile", "governo", "identidade-digital", "codigo-fonte"]
---

**Em uma linha:** um ambiente de testes sem dados de cidadãos, segundo o governo, bastou para expor código de quatro plataformas centrais do Estado chileno.

## O que aconteceu

A Secretaria de Governo Digital do Chile confirmou em 29/12/2026 um acesso não autorizado a um ambiente usado só para testes de aplicações da PISEE, a plataforma de interoperabilidade dos serviços eletrônicos do Estado. O BioBioChile situa o incidente na segunda-feira, 28/12.

Foram levados arquivos de código e componentes de execução da PISEE, da ClaveÚnica (identidade digital), do DocDigital e do FirmaGob.

O órgão afirma que o ambiente não armazena informações de cidadãos, que não houve exposição de dados pessoais e que os serviços não foram afetados. Os acessos foram revisados e revogados, e as credenciais e os certificados das plataformas foram renovados. Os usuários não precisam trocar a senha.

A revisão técnica continua. O comunicado não informa como o invasor entrou, por quanto tempo teve acesso nem quem é o responsável.

## Por que importa

A ClaveÚnica é a porta de entrada dos chilenos para os serviços públicos digitais. Código não é dado pessoal, mas ajuda quem o tem a procurar falhas, e pode trazer segredos e configurações internas.

O caso também mostra o efeito de juntar várias plataformas no mesmo ambiente de testes: um acesso atinge todas. Segundo o T13, ele vem pouco mais de um mês depois de a chancelaria chilena confirmar um ataque a seus sistemas. Não há ligação pública entre os dois casos.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Ambiente de testes | Acesso não autorizado confirmado; método não informado | Alta |
| Código e componentes de execução | Cópia confirmada em quatro plataformas | Alta |
| Credenciais e certificados | Renovados pelo governo; uso indevido não informado | Média |
| Dados pessoais | Governo nega exposição; revisão técnica em curso | Baixa, até novo comunicado |

## O que fazer nesta semana

1. Listar os ambientes de teste e homologação com acesso externo e exigir MFA em todos — Infraestrutura.
2. Procurar segredos, certificados e dados reais em repositórios e ambientes de teste, e trocar o que for encontrado — DevSecOps e Privacidade.
3. Sinal de que funcionou: cada ambiente de teste tem dono, lista de dados e nenhum segredo válido em produção.

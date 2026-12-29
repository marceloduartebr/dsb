---
title: "Samsung: a chave da nuvem estava no código do fornecedor"
description: "Certificado roubado de um fornecedor deu acesso a documentos da divisão de chips por três dias, e a Coreia do Sul abriu investigação."
pubDate: 2026-12-29T17:04:32-03:00
sourceName: "Seoul Economic Daily"
sourceUrl: "https://en.sedaily.com/politics/2026/12/27/samsung-chip-staff-data-leaked-after-supplier-hacking"
cover: "https://covers.duarte.top/covers/20261228-samsung-fornecedor-vazamento-1436.jpg"
tipo: incidente
pais: global
tags: ["terceiros", "supply-chain", "credenciais", "coreia-do-sul"]
---

**Em uma linha:** um certificado válido, guardado no repositório de um fornecedor, bastou para abrir uma plataforma interna da Samsung.

## O que aconteceu

Um fornecedor da divisão Device Solutions, responsável pelos semicondutores da Samsung Electronics, teve o repositório de código invadido. O atacante obteve ali um certificado usado para acessar sistemas de trabalho da Samsung e baixou arquivos de uma plataforma interna de compartilhamento de documentos, entre 6 e 8 de dezembro de 2026.

As informações constam de material que a autoridade sul-coreana de proteção de dados (PIPC) entregou ao deputado Kim Hyung-yeon. O caso também foi noticiado pela [Reuters, no Valor Econômico](https://valor.globo.com/empresas/noticia/2026/12/28/ataque-a-fornecedor-da-samsung-viola-nuvem-da-empresa-e-vaza-dados-de-funcionrios.ghtml).

O vazamento comunicado soma 1.625 registros:

- 975 números de celular, 145 deles acompanhados do nome;
- 642 telefones corporativos;
- sete nomes de atendentes;
- um ID de conta.

Os números contam registros, e pode haver repetição entre eles, [segundo a imprensa coreana](https://www.joongangenews.com/news/articleView.html?idxno=573697). O fornecedor não foi identificado nas reportagens consultadas.

| Data | Fato |
| --- | --- |
| 6 a 8/12 | Download não autorizado de arquivos |
| 9/12 | Samsung detecta o vazamento, troca e revoga certificados |
| 10/12 | Bloqueio de logins de IPs externos |
| 11/12 | Comunicação à autoridade |
| 23/12 | PIPC abre investigação |

A empresa também passou a gerar e guardar as chaves de acesso internamente. À Reuters, disse que aguarda o resultado da apuração.

## Por que importa

O volume de dados é pequeno, mas o caminho se repete em qualquer cadeia de fornecedores. Uma credencial válida em ambiente de terceiro faz o acesso parecer legítimo.

A PIPC vai verificar se as obrigações de proteção foram cumpridas. A lei sul-coreana exige que a empresa supervisione os terceiros que tratam dados pessoais em seu nome.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Credencial em repositório de terceiro | Certificado obtido no código do fornecedor | Alta |
| Acesso externo com certificado válido | Bloqueio de IPs externos só foi aplicado em 10/12 | Alta |
| Golpes contra funcionários | 145 celulares vazados com nome | Média |

## O que fazer nesta semana

1. Listar certificados e chaves entregues a fornecedores, com dono, escopo e validade — Identidade e Compras.
2. Pedir aos fornecedores críticos uma varredura de segredos nos repositórios e a troca do que for encontrado — Gestão de Terceiros.
3. Restringir por origem e dispositivo o uso de certificados em plataformas de documentos — Segurança de Nuvem.
4. Sinal de que funcionou: um certificado de fornecedor usado fora da origem prevista é bloqueado e gera alerta.

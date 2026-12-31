---
title: "Vail Resorts: vazamento expõe 8,9 milhões de e-mails de clientes e funcionários"
description: "A empresa fala em acesso a uma parte limitada dos sistemas; os dados publicados incluem compras de Epic Pass, dados parciais de cartão e remuneração."
pubDate: 2026-12-31T17:03:21-03:00
sourceName: "Have I Been Pwned"
sourceUrl: "https://haveibeenpwned.com/Breach/Vail"
cover: "https://covers.duarte.top/covers/20261230-vail-resorts-vazamento-1726.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "extorsao", "turismo", "estados-unidos"]
---

**Em uma linha:** uma parte limitada dos sistemas pode conter dados de milhões de pessoas, e a empresa ainda não disse quantas.

## O que aconteceu

A Vail Resorts, operadora americana de estações de esqui, confirmou em dezembro de 2026 um acesso não autorizado. Em e-mail aos funcionários, obtido pelo [Vail Daily](https://www.vaildaily.com/news/current-and-former-vail-resorts-employees-should-be-on-high-alert-following-data-breach/) no dia 16, o CIO Chris Smith afirmou que o invasor acessou "uma parte limitada" dos sistemas, como parte de uma campanha contra dezenas de outras grandes empresas. Segundo ele, a atividade foi detectada e contida, e os sistemas críticos não foram afetados. Autoridades federais foram avisadas.

O grupo de extorsão Inception assumiu o ataque e publicou os arquivos. Em 30 de dezembro, o Have I Been Pwned (HIBP) incluiu o caso em sua base, com 8,9 milhões de endereços de e-mail únicos, 78% deles já presentes em vazamentos anteriores.

Os dados variam por pessoa. O HIBP lista nome, contato, data de nascimento, respostas a pesquisas, compras do Epic Pass e dados parciais de cartão. Alguns registros de clientes trazem faixa de renda estimada, e registros de funcionários incluem cargo e remuneração. Senhas não aparecem na lista.

Nas declarações públicas consultadas, a Vail não informa quantas pessoas foram afetadas, se dados de clientes foram levados nem como o invasor entrou.

## Por que importa

A extensão técnica de um incidente e o alcance sobre as pessoas são medidas diferentes. A primeira aparece em dias; a segunda depende de saber que dados havia em cada sistema acessado. Sem esse mapa, o número chega ao público por terceiros.

A combinação também favorece golpes: quem conhece a compra, a data de nascimento e parte do cartão consegue escrever uma cobrança convincente. Para funcionários, cargo e remuneração servem de isca em mensagens sobre folha de pagamento e impostos.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Dados de clientes publicados | 8,9 milhões de e-mails verificados pelo HIBP, com compras e dados parciais de cartão | Alta |
| Dados de funcionários | Cargo e remuneração em parte dos registros, segundo o HIBP | Alta |
| Golpes direcionados | Risco decorrente dos dados expostos; a empresa alertou funcionários sobre pedidos de login | Alta |
| Forma de entrada | Não informada pela empresa | Indefinida |

## O que fazer nesta semana

1. Listar as bases que reúnem clientes e funcionários, com volume de pessoas e tipos de dado em cada uma — governança de dados.
2. Localizar campos derivados, como renda estimada e perfil de consumo, e apagar os que não têm finalidade nem prazo definidos — privacidade e marketing.
3. Preparar um aviso a clientes e funcionários sobre falsas cobranças e falsos contatos do RH — comunicação e segurança.
4. Sinal de que funcionou: para qualquer sistema da lista, a equipe responde em horas quantas pessoas estão nele e quais dados seriam expostos.

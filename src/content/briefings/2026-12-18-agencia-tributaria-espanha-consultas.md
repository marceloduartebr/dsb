---
title: "Agência Tributária da Espanha confirma consultas massivas a nomes de contribuintes com certificados de parceiros"
description: "Entre 4 e 9 de dezembro, certificados de colaboradores sociais foram usados para ligar NIFs a nomes em massa; a AEAT não diz quantos."
pubDate: 2026-12-18T08:31:00-03:00
sourceName: "Agencia Tributaria"
sourceUrl: "https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/diciembre/17/consulta-no-autorizada-nombres-apellidos-electronica.html"
cover: "https://covers.duarte.top/covers/20261218-agencia-tributaria-espanha-consultas-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "espanha", "terceiros", "certificado-digital", "setor-publico"]
---

**Em uma linha:** um certificado válido de parceiro bastou para transformar uma função de ajuda num serviço de consulta em massa de nomes por NIF.

## O que aconteceu
Em 17 de dezembro de 2026, a Agencia Tributaria (AEAT) publicou em sua sede eletrônica que detectou, entre 4 e 9 de dezembro, consultas massivas não autorizadas a um sistema de ajuda ao preenchimento do modelo 289. Ao digitar um NIF, o assistente preenchia o nome e os sobrenomes do contribuinte (ou a razão social), inclusive de pessoas que nunca apresentaram esse modelo.

As consultas foram feitas com certificados eletrônicos válidos de colaboradores sociais, como gestorias e assessorias, que podem ter sido subtraídos pelos autores. Segundo a AEAT, por essa via não era possível acessar declarações, contas bancárias ou senhas. O órgão bloqueou os acessos detectados e fechou o formulário. O aviso não informa o número de contribuintes consultados, como o incidente foi descoberto nem quem está por trás dele.

## Por que importa
O ataque não explorou uma falha técnica: usou uma função legítima, com a identidade de um terceiro autorizado, em volume anormal por seis dias. O par nome + NIF é exatamente o que torna convincente uma mensagem de phishing fiscal, e a própria AEAT alerta que uma mensagem com esses dados não prova que venha do órgão.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Certificados de colaboradores sociais possivelmente roubados | Aviso da AEAT, 17/12/2026 | Alta |
| Assistente que devolvia identidade para qualquer NIF | Aviso da AEAT | Alta |
| Seis dias de consultas até o bloqueio | Datas de 4 a 9/12 no aviso | Média |
| Phishing com nome e NIF reais | Alerta da própria AEAT | Alta |

## O que fazer nesta semana
1. Listar as funções de consulta abertas a parceiros que devolvem dados pessoais e definir limites de volume por certificado ou credencial — arquitetura e segurança de aplicações.
2. Criar alerta para picos de consulta por parceiro e revisar quais terceiros têm certificados ativos e para quê — segurança da informação e gestão de terceiros.
3. Sinal de que funcionou: um teste com volume anormal a partir de uma credencial de parceiro gera alerta no mesmo dia, e cada consulta fica registrada com o titular consultado.

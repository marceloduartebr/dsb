---
title: "Ataque à fornecedora do Contabilis trava a folha de ao menos 18 prefeituras de Sergipe"
description: "Um único fornecedor de contabilidade saiu do ar e levou junto a folha de pagamento de prefeituras que agora não sabem o que foi alterado."
pubDate: 2026-11-30T08:32:00-03:00
sourceName: "Infonet"
sourceUrl: "https://infonet.com.br/noticias/economia/problemas-ciberneticos-afetam-folha-salarial-de-duas-prefeituras-de-se/"
cover: "https://covers.duarte.top/covers/20261129-contabilis-prefeituras-sergipe-0754.jpg"
tipo: incidente
pais: br
tags: ["ataque", "terceiros", "setor-publico", "folha-de-pagamento", "brasil"]
---

**Em uma linha:** quando a folha de 18 municípios depende de um só fornecedor, a pergunta "o que foi alterado?" não tem dono.

## O que aconteceu
Desde 25 de novembro de 2026, o Contabilis, sistema de contabilidade e RH da 3Tecnos usado por prefeituras sergipanas, está indisponível. A fornecedora relatou indícios de uma possível invasão cibernética e tirou a plataforma do ar como medida de segurança. Segundo o Infonet e o AJN1, ao menos 18 municípios foram afetados, entre eles Aracaju, Nossa Senhora do Socorro, Itabaiana, Barra dos Coqueiros, Tomar do Geru e Divina Pastora, além da Fundação de Saúde Parreiras Horta (FSPH), que confirmou falhas na folha.

Tomar do Geru relatou alterações indevidas em dados cadastrais e movimentações financeiras não reconhecidas, suspendeu o processamento da folha de novembro e registrou boletim de ocorrência. Barra dos Coqueiros avisou que o pagamento previsto para 30 de novembro só sai depois que os sistemas voltarem e também registrou ocorrência. Nossa Senhora do Socorro montou plantão de fim de semana para auditar os dados quando o acesso for restabelecido. A Secretaria de Segurança Pública de Sergipe foi acionada. Em nota, a 3Tecnos diz que os bancos de dados foram preservados e que, até agora, não há confirmação de vazamento.

## Por que importa
O sistema concentra dados de servidores públicos (CPF, dados bancários, salários) de vários municípios. A divergência entre o fornecedor ("dados preservados") e uma prefeitura ("cadastro alterado") só se resolve com registro de quem mudou o quê. Sem esse rastro, cada prefeitura depende da palavra do terceiro para responder ao servidor, à ANPD e ao Tribunal de Contas.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Comprometimento de fornecedor compartilhado (SaaS de contabilidade e RH) | 3Tecnos relata indícios de invasão; ao menos 18 municípios afetados | Alta |
| Alteração de dados cadastrais e bancários de servidores | Tomar do Geru relata registros indevidos e movimentações não reconhecidas | Alta |
| Interrupção da folha de pagamento | Pagamentos de 30 de novembro dependem da volta do sistema | Média |
| Exposição de dados pessoais | Fornecedor diz não haver confirmação de vazamento; apuração em curso | A confirmar |

## O que fazer nesta semana
1. Listar quais dados pessoais de funcionários cada fornecedor de folha e contabilidade guarda e onde — DPO com Compras.
2. Exigir em contrato o envio de logs de alteração de cadastro e dados bancários, com prazo de entrega em incidente — Jurídico com TI.
3. Sinal de que funcionou: diante de um incidente no fornecedor, a empresa consegue dizer em 24 horas quais registros mudaram e por qual credencial.

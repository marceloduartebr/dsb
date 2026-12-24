---
title: "Neon: 471.843 chaves Pix expostas em uma janela de 119 dias"
description: "O Banco Central fala em exposição de dados cadastrais; a fintech fala em consultas incomuns e nega vazamento."
pubDate: 2026-12-24T08:32:42-03:00
sourceName: "Agência Brasil"
sourceUrl: "https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/bc-comunica-exposicao-de-dados-de-471-mil-chaves-pix"
cover: "https://covers.duarte.top/covers/20261223-neon-chaves-pix-0802.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "pix", "banco-central", "fintech", "brasil"]
---

**Em uma linha:** quando a consulta é legítima na forma, só o volume e a trilha por registro mostram que ela virou coleta de dados.

## O que aconteceu
O Banco Central informou em 22 de dezembro de 2026 a exposição de dados ligados a 471.843 chaves Pix de clientes da Neon Pagamentos. A exposição ocorreu de 1º de agosto a 27 de novembro, por falhas pontuais em sistemas da instituição. Segundo a imprensa, foram expostos nome, CPF, instituição, agência, número e tipo da conta, chave Pix e estatísticas de fraude. Senhas, saldos e extratos não foram afetados, segundo o BC.

A Neon afirma ter identificado um padrão incomum de consultas a dados cadastrais no Diretório de Identificadores de Contas Transacionais (DICT) e diz que não identificou vazamento. O BC vai apurar o caso e pode aplicar sanções. É o sétimo incidente com o Pix em 2026 e o 27º desde novembro de 2020. Pelo levantamento da Gazeta do Povo, é o segundo maior da série, atrás do caso do Sisbajud, do CNJ.

## Por que importa
Dados cadastrais não movimentam dinheiro, mas dão credibilidade a golpes: quem liga já sabe o nome, o CPF, a agência e a conta. O aviso oficial aos afetados será feito só pelo aplicativo ou pelo internet banking da Neon. O caso também mostra o limite do controle de acesso: uma consulta autorizada, repetida em volume, pode expor uma base sem disparar os alertas tradicionais.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Consultas incomuns a dados cadastrais do Pix | Comunicado do BC e nota da Neon | Alta |
| Janela longa de exposição | 1º de agosto a 27 de novembro | Alta |
| Golpes com dados reais do cliente | Alerta do BC sobre contatos falsos | Média |

## O que fazer nesta semana
1. Definir limite e alerta de volume por credencial nas APIs que devolvem dados pessoais — dono: segurança da informação.
2. Confirmar que os logs guardam qual registro foi consultado, por quem e quando — dono: engenharia de dados e DPO.
3. Sinal de que funcionou: uma simulação de consulta em massa gera alerta no mesmo dia, com a lista de titulares afetados.

---
title: "Cendyn: falha em API de CRM expõe hóspedes de redes hoteleiras"
description: "O hotel não foi invadido; o fornecedor que guarda seus hóspedes foi, e os golpes já começaram."
pubDate: 2026-12-01T08:35:00-03:00
sourceName: "Rosewood Hotel Group"
sourceUrl: "https://www.rosewoodhotels.com/en/cendyn-data-security-incident"
cover: "https://covers.duarte.top/covers/20261129-cendyn-vazamento-hoteis-1909.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "terceiros", "hotelaria", "api", "phishing"]
---

**Em uma linha:** um fornecedor com cópia completa dos hóspedes virou o ponto único de falha de várias redes hoteleiras.

## O que aconteceu
Segundo aviso da Rosewood Hotel Group, a Cendyn, fornecedora de CRM e software para hotelaria, comunicou em 25 de novembro de 2026 que uma vulnerabilidade em uma de suas interfaces de aplicação permitiu acesso não autorizado a dados de hóspedes e reservas entre 20 e 23 de novembro. Em 26 de novembro, a Cendyn confirmou que reservas da Rosewood estavam incluídas. Os dados podem incluir nome, contatos, endereço, número de confirmação, datas, tipo e tarifa do quarto e, para alguns hóspedes, data de nascimento, gênero e nacionalidade. Cartões, senhas e documentos não foram envolvidos. A Rosewood informa que outros hotéis do setor foram afetados e que hóspedes já receberam mensagens fraudulentas.

## Por que importa
Dados de reserva tornam golpes de pagamento extremamente críveis. E o incidente mostra que o perímetro de dados do hotel inclui todos os fornecedores que guardam cópias dos hóspedes.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
|---|---|---|
| Vulnerabilidade em API de fornecedor | Aviso da Rosewood | Alta |
| Dados de reserva usados em fraude de pagamento | Mensagens já recebidas por hóspedes | Alta |
| Concentração de vários clientes em um fornecedor | Outros hotéis afetados | Média |

## O que fazer nesta semana
1. Listar fornecedores que guardam dados de clientes e os campos de cada um — gestão de terceiros.
2. Avisar clientes sobre canais oficiais de cobrança e contato — atendimento e comunicação.
3. Sinal de que funcionou: responder em um dia quais clientes estão em um fornecedor afetado.

---
title: "APCOA UK: ataque a fornecedor expõe dados de titulares do Blue Badge"
description: "Endereços, placas e detalhes de autorizações de estacionamento para pessoas com deficiência vazaram por um fornecedor de tecnologia; a operadora diz que pagamentos ficaram de fora."
pubDate: 2026-12-18T17:05:00-03:00
sourceName: "The Register"
sourceUrl: "https://www.theregister.com/security/2026/12/18/blue-badge-holders-personal-details-exposed-in-parking-supplier-breach/5317266"
cover: "https://covers.duarte.top/covers/20261218-apcoa-blue-badge-vazamento-1400.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "terceiros", "reino-unido", "dados-sensiveis", "gdpr"]
---

**Em uma linha:** o dado que vazou não é financeiro, e por isso mesmo não se troca.

## O que aconteceu
A APCOA UK, operadora de estacionamentos, informou nesta semana a titulares do Blue Badge (autorização de estacionamento para pessoas com deficiência no Reino Unido) que dados do seu portal Blue Badge foram expostos num ataque cibernético suspeito à Mobile Worker Plus Limited, fornecedora de tecnologia para operadores de estacionamento. Segundo o The Register (18 de dezembro de 2026), os dados incluem nomes, títulos, e-mails, endereços residenciais, telefones, nomes de usuário, perfis e status de conta, datas de criação de conta, placas de veículos, detalhes das autorizações Blue Badge e históricos de transações. A APCOA afirma que dados bancários, de pagamento e senhas não foram expostos, que tomou medidas imediatas com especialistas em segurança e que notificou o ICO. O número de afetados e a data do ataque não foram divulgados.

## Por que importa
A autorização Blue Badge indica condição de deficiência; combinada com endereço e placa, permite golpes direcionados a um público vulnerável. É dado que não se troca. E estava com um fornecedor, não com a operadora que responde aos titulares.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Ataque a fornecedor de tecnologia (Mobile Worker Plus) | Aviso da APCOA citado pelo The Register | Alta |
| Dado que revela condição de saúde com endereço e placa | Lista de campos expostos informada pela APCOA | Alta |
| Phishing direcionado aos titulares | Alerta da APCOA sobre e-mails, ligações e SMS | Média |

## O que fazer nesta semana
1. Identificar fornecedores que guardam dados que revelam condição de saúde ou deficiência e reclassificá-los como alto risco — dono: DPO.
2. Exigir desses fornecedores inventário de campos, retenção mínima e prazo contratual de aviso de incidente — dono: compras com jurídico.
3. Sinal de que funcionou: a lista de fornecedores de alto risco inclui quem guarda dado sensível, não só quem toca pagamento.

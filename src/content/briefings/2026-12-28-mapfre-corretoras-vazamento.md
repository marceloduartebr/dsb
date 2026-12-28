---
title: "Mapfre: login de corretoras expõe dados de segurados na Espanha"
description: "Invasor usou credenciais válidas no portal de corretores; em alguns casos, a conta bancária de cobrança também foi exposta."
pubDate: 2026-12-28T08:32:59-03:00
sourceName: "Escudo Digital"
sourceUrl: "https://www.escudodigital.com/ciberseguridad/aseguradoras-mapfre-occident-brechas-datos.html"
cover: "https://covers.duarte.top/covers/20261225-mapfre-corretoras-vazamento-1215.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "seguros", "terceiros", "espanha"]
---

**Em uma linha:** o invasor entrou no portal da Mapfre como se fosse um corretor, com credenciais que funcionavam.

## O que aconteceu

A Mapfre España informou clientes de que detectou acesso não autorizado ao seu portal digital de mediadores, usado por corretores de seguros. O invasor usou credenciais válidas de usuários de diferentes corretoras.

Segundo o Escudo Digital, foram obtidos nome, sobrenome, DNI (documento de identidade espanhol) e detalhes dos recibos das apólices: prêmios, valores, vencimentos e a conta bancária de cobrança. O portal Roams ressalva que o conjunto varia de cliente para cliente e que a conta bancária não foi exposta em todos os casos. Ainda de acordo com o Roams, a Mapfre detectou a atividade no fim de novembro.

A seguradora bloqueou os acessos, preservou evidências e notificou a Agência Espanhola de Proteção de Dados (AEPD), as forças de segurança e as corretoras envolvidas. Disse não ter indício de fraude com os dados. Não informou quantos clientes foram afetados nem quando os acessos começaram.

Em outro caso, a seguradora Occident confirmou em 22 de dezembro um acesso não autorizado que expôs nome, sobrenome e tipo de apólice de alguns clientes. A empresa afirma que dados bancários, contatos e senhas não foram afetados, que corrigiu a vulnerabilidade e que notificou a AEPD. Não há ligação pública entre os dois incidentes.

## Por que importa

Corretor precisa consultar apólice, e o portal existe para isso. Quando a credencial é válida, o que diferencia o invasor do parceiro é o comportamento: quantos registros abre, de quais clientes e em que ritmo.

Os dados de recibo tornam o golpe mais convincente. A própria Mapfre alertou que a combinação pode sustentar pedidos falsos de pagamento ou de troca de conta.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Credenciais válidas de corretoras | Confirmado pela Mapfre | Alta |
| DNI e conta bancária de cobrança | Exposição confirmada; a conta varia por cliente | Alta |
| Fraude com dados reais da apólice | Alerta da Mapfre; sem caso conhecido | Alta |
| Nome e tipo de apólice na Occident | Confirmado pela empresa | Média |

## O que fazer nesta semana

1. Exigir MFA resistente a phishing nos portais de parceiros e revisar contas sem uso — identidade.
2. Limitar cada parceiro à própria carteira e mascarar a conta bancária na tela — dono do portal.
3. Alertar quando um usuário externo consultar clientes fora do seu padrão — operações de segurança.
4. Sinal de que funcionou: dá para listar quais clientes um login de parceiro consultou nos últimos 90 dias.

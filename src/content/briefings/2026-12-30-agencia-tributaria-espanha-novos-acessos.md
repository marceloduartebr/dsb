---
title: "Fisco espanhol tem segundo acesso indevido em dezembro, agora com endereço"
description: "O primeiro formulário foi fechado. Outros ainda aceitavam certificados válidos e mostravam mais dados."
pubDate: 2026-12-30T17:02:28-03:00
sourceName: "Agencia Tributaria"
sourceUrl: "https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/diciembre/29/actualizacion-aviso-17-diciembre-sobre-electronica.html"
cover: "https://covers.duarte.top/covers/20261230-agencia-tributaria-espanha-novos-acessos-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "identidade", "governo", "espanha"]
---

**Em uma linha:** fechar o formulário abusado resolve aquele formulário, e o mesmo tipo de acesso pode funcionar em outro.

## O que aconteceu
A Agencia Tributaria (AEAT), o fisco da Espanha, informou em 29 de dezembro de 2026 que detectou, no dia 26, novos acessos não autorizados a dados pessoais na sua sede eletrônica. Foram usados certificados eletrônicos qualificados válidos. A agência bloqueou o acesso aos formulários afetados e reforçou a vigilância.

É uma atualização do aviso de 17 de dezembro. O primeiro episódio, entre 4 e 9 de dezembro, envolveu consultas em massa no modelo 289 e mostrava nome e sobrenomes associados a um NIF. Agora apareceram também dados do domicílio fiscal e a data de nascimento.

O aviso não informa quantos contribuintes foram afetados, quais formulários foram usados nem quando os novos acessos começaram.

## Por que importa
A própria AEAT alerta para cartas falsas com dados corretos, cobrando dívida inexistente ou pedindo conta bancária para uma suposta devolução. Para conferir, ela indica verificar na sede eletrônica o código seguro (CSV) impresso no documento.

O certificado válido confirma a credencial apresentada. Não diz se quem a usa é o titular, nem se aquela consulta faz sentido.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Certificados válidos usados sem autorização | Confirmado pela AEAT nos dois avisos | Alta |
| Exposição de domicílio fiscal e data de nascimento | Confirmada, sem número de afetados | Alta |
| Cartas falsas em nome do fisco | Risco apontado pela própria AEAT | Alta |

## O que fazer nesta semana
1. Listar todos os formulários e APIs que devolvem dados pessoais a partir de um identificador, inclusive os de preenchimento automático — dono: arquitetura e privacidade.
2. Limitar o volume de consultas por credencial e revisar os certificados de parceiros com acesso — dono: identidade e segurança.
3. Sinal de que funcionou: uma consulta em massa de teste, feita com credencial válida, dispara alerta em minutos.

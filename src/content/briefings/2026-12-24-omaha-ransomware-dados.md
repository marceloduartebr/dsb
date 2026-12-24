---
title: "Omaha confirma ransomware e roubo de dados em rede compartilhada com o condado"
description: "A porta de entrada já é conhecida. O que saiu, nove dias depois, ainda não."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/omaha-cyberattack-ransomware-nebraska"
cover: "https://covers.duarte.top/covers/20261224-post-352-0802.jpg"
tipo: incidente
pais: us
tags: ["ransomware", "setor-publico", "nemesiis", "eua"]
---

**Em uma linha:** a TI compartilhada reduz custo e também soma o alcance de um único ataque.

## O que aconteceu
Em 22 de dezembro de 2026, o prefeito de Omaha, John Ewing Jr., e o presidente do conselho do condado de Douglas, Roger Garcia, confirmaram em nota conjunta que o ataque iniciado em 13 de dezembro foi de ransomware. "Podemos confirmar que dados foram roubados", diz o texto. A análise forense continua, e os dois governos não informaram quais dados saíram.

O alvo foi a DOTComm, que presta serviços de tecnologia à cidade e ao condado. Em 17 de dezembro, o diretor de TI da organização, Derek Kruse, disse que os invasores usaram a falha crítica da Microsoft conhecida como NemesIIS para entrar na rede compartilhada.

Segundo o The Record, o ataque derrubou redes de internet e telefonia do governo e sistemas da polícia. Os prédios públicos reabriram com serviços limitados, e o 911 segue disponível para emergências. O grupo INC assumiu a autoria e ameaça publicar os dados se o resgate não for pago. O FBI participa da investigação.

## Por que importa
Uma cidade com mais de 488 mil habitantes e o condado ao redor dependem da mesma estrutura. Quando ela cai, saúde, tributos e atendimento param juntos. Quando dados saem dela, a pergunta sobre o alcance passa por todas essas áreas ao mesmo tempo.

A causa apareceu em quatro dias. O conteúdo roubado segue sem descrição pública, e é ele que define quem precisa ser avisado.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Exploração do NemesIIS na rede compartilhada | Declaração da DOTComm em 17/12/2026 | Crítica |
| Roubo de dados no ataque de ransomware | Nota conjunta de 22/12/2026 | Alta |
| Publicação dos dados pelo grupo INC | Ameaça do grupo, relatada pelo The Record | Alta |
| Tipos de dado e número de afetados | Não informados | Em apuração |

## O que fazer nesta semana
1. Confirmar que todos os servidores IIS expostos receberam a correção do NemesIIS e procurar sinais de acesso anterior a ela — dono: infraestrutura e resposta a incidentes.
2. Listar as áreas, filiais ou empresas que dividem a mesma rede e os dados pessoais de cada uma — dono: segurança, com privacidade.
3. Sinal de que funcionou: dado um servidor comprometido, a equipe aponta em horas que áreas e que dados ele alcança.

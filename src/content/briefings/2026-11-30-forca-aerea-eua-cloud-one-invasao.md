---
title: "Força Aérea dos EUA não confirma, mas Reuters relata invasão da nuvem Cloud One"
description: "A plataforma que hospeda sistemas de operações militares, pessoal e logística foi invadida, segundo a Reuters, e ninguém sabe ainda o que foi lido."
pubDate: 2026-11-30T17:02:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/"
cover: "https://covers.duarte.top/covers/20261129-forca-aerea-cloud-one-invasao-0754.jpg"
tipo: incidente
pais: us
tags: ["invasao", "nuvem", "governo", "estados-unidos"]
---

**Em uma linha:** a intrusão foi achada numa atualização, não num alerta, e isso já diz muito sobre o que ainda não se sabe.

## O que aconteceu
Em 27 de novembro de 2026, a Reuters relatou, com base em fontes, que hackers invadiram a Cloud One, plataforma de nuvem da Força Aérea dos EUA criada em 2017 para hospedar aplicações de operações militares, gestão de pessoal, logística e manutenção. A notícia foi repercutida pelo BleepingComputer, pela CNBC e pelo Federal News Network. A intrusão teria sido descoberta no último mês, durante uma atualização da plataforma; uma fonte disse que os invasores exploraram uma vulnerabilidade de software não identificada. A migração de aplicações e as atualizações de software foram interrompidas e o US Cyber Command foi acionado para avaliar o impacto.

A Força Aérea afirmou que não comenta a postura de segurança ou o estado operacional de redes e sistemas específicos. Não há confirmação sobre a autoria, o alcance ou se dados foram roubados. O caso se soma a relatos recentes de acessos não autorizados a sistemas federais, como o do FinCEN, sem que se saiba se há ligação entre eles.

## Por que importa
Plataformas compartilhadas reúnem dados de vários sistemas e donos num só lugar. A descoberta durante uma atualização indica que a detecção não veio do monitoramento, o que deixa em aberto há quanto tempo o acesso existia. Sem saber quais dados sensíveis estavam na plataforma e quem podia lê-los, a organização não consegue dimensionar o incidente nem responder com fatos.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Exploração de falha de software no plano de controle da nuvem | Fonte citada pela Reuters; falha não identificada | Alta |
| Exposição de dados de pessoal e logística | Plataforma hospeda esses sistemas; roubo não confirmado | A confirmar |
| Detecção tardia | Intrusão achada durante atualização da plataforma | Alta |
| Interrupção de operações de TI | Migrações e atualizações suspensas | Média |

## O que fazer nesta semana
1. Inventariar quais dados sensíveis cada plataforma compartilhada de nuvem guarda e de quais áreas — Segurança da informação com os donos de dados.
2. Revisar quem tem acesso administrativo ao plano de controle da nuvem e remover permissões sem uso — Engenharia de nuvem.
3. Sinal de que funcionou: diante de uma intrusão, a empresa lista em horas os conjuntos de dados expostos, em vez de "não comentamos".
